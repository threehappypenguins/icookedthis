import { NextRequest } from "next/server";
import demoRecipes from "@/data/demo-recipes.json";
import { recipeSafeForAllergens } from "@/lib/allergen-filter";
import { CACHE_TTL_MS, INTOLERANCES, type Intolerance } from "@/lib/constants";
import type { RecipeResult, RecipesApiResponse } from "@/lib/recipes";

const INTOLERANCE_SET = new Set<string>(INTOLERANCES);

/**
 * Over-fetch on the cheap endpoint so allergen filtering can still fill the grid.
 * findByIngredients ≈ 1 + 0.01×FIND_COUNT pts;
 * informationBulk ≈ 1 + 0.5×(n−1) pts for at most RESULT_COUNT recipes.
 * Typical uncached search ≈ 4.5 pts.
 */
const FIND_COUNT = 12;
const RESULT_COUNT = 6;

type FindByIngredientsItem = {
  id: number;
  title: string;
  image?: string;
  usedIngredientCount?: number;
  missedIngredientCount?: number;
  usedIngredients?: Array<{ id?: number; name: string; image?: string }>;
  missedIngredients?: Array<{ id?: number; name: string; image?: string }>;
};

type InformationBulkItem = {
  id: number;
  title?: string;
  image?: string;
  readyInMinutes?: number;
  sourceUrl?: string;
  sourceName?: string;
  spoonacularSourceUrl?: string;
  glutenFree?: boolean;
  dairyFree?: boolean;
  extendedIngredients?: Array<{ name?: string; originalName?: string }>;
};

type ServerCacheEntry = {
  savedAt: number;
  body: RecipesApiResponse;
};

/** Process-local cache so repeat searches (e.g. judges) skip Spoonacular. */
const serverCache = new Map<string, ServerCacheEntry>();

function cacheKey(ingredients: string[], intolerances: string[]): string {
  return JSON.stringify({
    ingredients: [...ingredients].map((s) => s.toLowerCase()).sort(),
    intolerances: [...intolerances].map((s) => s.toLowerCase()).sort(),
    find: FIND_COUNT,
    show: RESULT_COUNT,
  });
}

function getServerCached(key: string): RecipesApiResponse | null {
  const entry = serverCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.savedAt > CACHE_TTL_MS) {
    serverCache.delete(key);
    return null;
  }
  return entry.body;
}

function setServerCached(key: string, body: RecipesApiResponse): void {
  serverCache.set(key, { savedAt: Date.now(), body });
  if (serverCache.size > 40) {
    const oldest = [...serverCache.entries()].sort(
      (a, b) => a[1].savedAt - b[1].savedAt,
    )[0];
    if (oldest) serverCache.delete(oldest[0]);
  }
}

function mergeQuota(
  a?: { used?: string; left?: string; request?: string },
  b?: { used?: string; left?: string; request?: string },
) {
  return {
    used: b?.used ?? a?.used,
    left: b?.left ?? a?.left,
    request: [a?.request, b?.request].filter(Boolean).join("+") || undefined,
  };
}

function spoonacularRecipeUrl(id: number, title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `https://spoonacular.com/recipes/${slug || "recipe"}-${id}`;
}

function demoResponse(error?: string): Response {
  const body: RecipesApiResponse = {
    recipes: demoRecipes as RecipeResult[],
    demo: true,
    error,
  };
  return Response.json(body);
}

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const ingredientsRaw = sp.get("ingredients") ?? "";
  const intolerancesRaw = sp.get("intolerances") ?? "";

  const ingredients = ingredientsRaw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const intolerances = intolerancesRaw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter((s): s is Intolerance => INTOLERANCE_SET.has(s));

  if (ingredients.length === 0) {
    return Response.json(
      { recipes: [], error: "Pick at least one ingredient." } satisfies RecipesApiResponse,
      { status: 400 },
    );
  }

  const key = cacheKey(ingredients, intolerances);
  const cached = getServerCached(key);
  if (cached) {
    return Response.json(cached);
  }

  const apiKey = process.env.SPOONACULAR_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV === "development") {
      console.warn("[recipes] SPOONACULAR_API_KEY missing — returning demo data");
    }
    return demoResponse("API key not configured");
  }

  const findUrl = new URL("https://api.spoonacular.com/recipes/findByIngredients");
  findUrl.searchParams.set("apiKey", apiKey);
  findUrl.searchParams.set("ingredients", ingredients.join(","));
  findUrl.searchParams.set("number", String(FIND_COUNT));
  findUrl.searchParams.set("ranking", "2"); // minimize missing ingredients first
  findUrl.searchParams.set("ignorePantry", "true");

  try {
    const findRes = await fetch(findUrl.toString(), {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    let quota = {
      used: findRes.headers.get("x-api-quota-used") ?? undefined,
      left: findRes.headers.get("x-api-quota-left") ?? undefined,
      request: findRes.headers.get("x-api-quota-request") ?? undefined,
    };

    if (process.env.NODE_ENV === "development") {
      console.info("[spoonacular findByIngredients quota]", quota);
    }

    if (findRes.status === 402) {
      return demoResponse("Daily API quota exhausted");
    }
    if (findRes.status === 429) {
      return demoResponse("Too many requests — please wait a moment");
    }
    if (!findRes.ok) {
      return demoResponse(`Spoonacular error (${findRes.status})`);
    }

    const found = (await findRes.json()) as FindByIngredientsItem[];
    if (!Array.isArray(found) || found.length === 0) {
      const empty: RecipesApiResponse = { recipes: [], quota };
      setServerCached(key, empty);
      return Response.json(empty);
    }

    // Filter allergens on findByIngredients names first, then bulk-fetch only
    // enough survivors to fill the grid (caps the expensive informationBulk cost).
    const candidates = found
      .filter((item) => {
        const names = [
          ...(item.usedIngredients ?? []).map((i) => i.name),
          ...(item.missedIngredients ?? []).map((i) => i.name),
        ].filter(Boolean);
        return recipeSafeForAllergens(names, intolerances);
      })
      .slice(0, RESULT_COUNT);

    if (candidates.length === 0) {
      const empty: RecipesApiResponse = { recipes: [], quota };
      setServerCached(key, empty);
      return Response.json(empty);
    }

    const ids = candidates.map((r) => r.id).join(",");
    const infoUrl = new URL("https://api.spoonacular.com/recipes/informationBulk");
    infoUrl.searchParams.set("apiKey", apiKey);
    infoUrl.searchParams.set("ids", ids);
    infoUrl.searchParams.set("includeNutrition", "false");

    const infoRes = await fetch(infoUrl.toString(), {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    quota = mergeQuota(quota, {
      used: infoRes.headers.get("x-api-quota-used") ?? undefined,
      left: infoRes.headers.get("x-api-quota-left") ?? undefined,
      request: infoRes.headers.get("x-api-quota-request") ?? undefined,
    });

    if (process.env.NODE_ENV === "development") {
      console.info("[spoonacular informationBulk quota]", {
        used: infoRes.headers.get("x-api-quota-used"),
        left: infoRes.headers.get("x-api-quota-left"),
        request: infoRes.headers.get("x-api-quota-request"),
      });
    }

    const infoById = new Map<number, InformationBulkItem>();
    if (infoRes.ok) {
      const infoList = (await infoRes.json()) as InformationBulkItem[];
      if (Array.isArray(infoList)) {
        for (const item of infoList) {
          infoById.set(item.id, item);
        }
      }
    }

    const recipes: RecipeResult[] = [];
    for (const item of candidates) {
      const info = infoById.get(item.id);
      const ingredientNames = [
        ...(item.usedIngredients ?? []).map((i) => i.name),
        ...(item.missedIngredients ?? []).map((i) => i.name),
        ...(info?.extendedIngredients ?? []).map(
          (i) => i.name || i.originalName || "",
        ),
      ].filter(Boolean);

      // Second pass with full ingredients + diet flags from bulk info
      if (
        !recipeSafeForAllergens(ingredientNames, intolerances, {
          glutenFree: info?.glutenFree,
          dairyFree: info?.dairyFree,
        })
      ) {
        continue;
      }

      const fallbackUrl = spoonacularRecipeUrl(item.id, info?.title || item.title);
      recipes.push({
        id: item.id,
        title: info?.title || item.title,
        image: info?.image || item.image,
        readyInMinutes: info?.readyInMinutes,
        sourceUrl: info?.sourceUrl || fallbackUrl,
        sourceName: info?.sourceName || "Spoonacular",
        spoonacularSourceUrl: info?.spoonacularSourceUrl || fallbackUrl,
        usedIngredientCount: item.usedIngredientCount,
        missedIngredientCount: item.missedIngredientCount,
        usedIngredients: item.usedIngredients,
        missedIngredients: item.missedIngredients,
      });
    }

    const body: RecipesApiResponse = {
      recipes: recipes.slice(0, RESULT_COUNT),
      quota,
    };
    setServerCached(key, body);
    return Response.json(body);
  } catch (err) {
    if (process.env.NODE_ENV === "development") {
      console.error("[recipes] fetch failed", err);
    }
    return demoResponse("Could not reach Spoonacular");
  }
}
