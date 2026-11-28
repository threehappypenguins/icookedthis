"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AllergenBadges } from "@/components/allergen-badges";
import { PageContainer } from "@/components/page-container";
import { RecipeCard } from "@/components/recipe-card";
import { Button } from "@/components/ui/button";
import { usePantry } from "@/hooks/use-pantry";
import { useProfile } from "@/hooks/use-profile";
import { useProgress } from "@/hooks/use-progress";
import { getCachedSearch, hashSearchKey, setCachedSearch } from "@/lib/cache";
import { searchNamesForIds } from "@/lib/pantry";
import type { RecipeResult, RecipesApiResponse } from "@/lib/recipes";
import { readMystery } from "@/lib/storage";

export default function RecipesPage() {
  const { profile, hydrated: profileReady } = useProfile();
  const { searchIds, hydrated: pantryReady } = usePantry();
  const { markCooked, unmarkCooked, progress } = useProgress();
  const cookedIds = useMemo(
    () => new Set(progress.cooked.map((c) => c.recipeId)),
    [progress.cooked],
  );
  const [recipes, setRecipes] = useState<RecipeResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [demo, setDemo] = useState(false);
  const [quota, setQuota] = useState<{ used?: string; left?: string } | null>(null);
  const [fromMystery, setFromMystery] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);
  const requestId = useRef(0);

  // Stable primitive keys — array identity must not retrigger search every render.
  const searchKey = useMemo(() => searchIds.join("\0"), [searchIds]);
  const allergenKey = useMemo(() => profile.allergens.join("\0"), [profile.allergens]);

  useEffect(() => {
    if (!profileReady || !pantryReady) return;

    const names = searchNamesForIds(searchKey ? searchKey.split("\0") : []);
    if (names.length === 0) {
      setRecipes([]);
      setError(null);
      setSearched(false);
      setLoading(false);
      setDemo(false);
      return;
    }

    const ids = searchKey ? searchKey.split("\0") : [];
    const allergens = allergenKey ? allergenKey.split("\0") : [];
    const mystery = readMystery();
    const mysterySet = new Set(mystery.ingredientIds ?? []);
    setFromMystery(
      Boolean(
        mystery.ingredientIds?.length === 3 &&
          ids.length === 3 &&
          ids.every((id) => mysterySet.has(id)),
      ),
    );

    const myRequest = ++requestId.current;
    setLoading(true);
    setError(null);
    setSearched(true);

    void (async () => {
      try {
        const hash = await hashSearchKey(names, allergens);
        if (myRequest !== requestId.current) return;

        const cached = getCachedSearch(hash);
        if (cached) {
          setRecipes(cached.recipes);
          setDemo(Boolean(cached.demo));
          setQuota(cached.quota ?? null);
          setLoading(false);
          return;
        }

        const params = new URLSearchParams({
          ingredients: names.join(","),
        });
        if (allergens.length > 0) {
          params.set("intolerances", allergens.join(","));
        }

        const res = await fetch(`/api/recipes?${params.toString()}`);
        if (myRequest !== requestId.current) return;

        const data = (await res.json()) as RecipesApiResponse;

        if (!res.ok && !data.recipes?.length) {
          setError(data.error || "Something went wrong");
          setRecipes([]);
          setDemo(false);
        } else {
          setRecipes(data.recipes ?? []);
          setDemo(Boolean(data.demo));
          setQuota(data.quota ?? null);
          if (data.error && data.demo) {
            setError(data.error);
          }
          setCachedSearch(hash, {
            recipes: data.recipes ?? [],
            demo: data.demo,
            quota: data.quota,
          });
        }

        if (process.env.NODE_ENV === "development" && data.quota) {
          console.info("[client quota]", data.quota);
        }
      } catch {
        if (myRequest !== requestId.current) return;
        setError("Network error — try again");
        setRecipes([]);
      } finally {
        if (myRequest === requestId.current) {
          setLoading(false);
        }
      }
    })();
  }, [profileReady, pantryReady, searchKey, allergenKey]);

  return (
    <PageContainer wide>
      <header className="mb-6 md:mb-8">
        <h1 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
          Recipes
        </h1>
        <p className="mt-1 text-muted-foreground md:text-lg">
          Rescue options from this pantry — filtered for household allergens.
        </p>
      </header>

      <div className="mb-6 space-y-2">
        <AllergenBadges allergens={profile.allergens} />
        {searchIds.length === 0 ? (
          <p className="text-sm text-muted-foreground md:text-base">
            No ingredients selected.{" "}
            <Link href="/pantry" className="underline underline-offset-2">
              Fill your pantry
            </Link>
          </p>
        ) : null}
      </div>

      {demo ? (
        <div
          role="status"
          className="mb-4 rounded-xl border border-amber-500/40 bg-amber-50 px-3 py-2 text-sm text-amber-950"
        >
          Showing demo data
          {error ? ` (${error})` : ""}. Live results need Spoonacular quota.
        </div>
      ) : null}

      {quota && process.env.NODE_ENV === "development" ? (
        <p className="mb-3 text-xs text-muted-foreground">
          Quota used {quota.used ?? "?"} · left {quota.left ?? "?"}
        </p>
      ) : null}

      {loading ? (
        <p className="py-10 text-center text-muted-foreground" role="status">
          Finding recipes…
        </p>
      ) : null}

      {!loading && searched && recipes.length === 0 ? (
        <div className="mx-auto max-w-md space-y-3 rounded-2xl border border-border bg-card p-6 text-center">
          <p className="font-heading text-lg font-semibold">No recipes found</p>
          <p className="text-sm text-muted-foreground">
            Try different pantry staples, or clear allergens if they&apos;re filtering everything
            out.
          </p>
          <Button asChild className="min-h-11">
            <Link href="/pantry">Adjust pantry</Link>
          </Button>
        </div>
      ) : null}

      {!loading && error && !demo && recipes.length === 0 ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      <ul className="grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {recipes.map((recipe) => (
          <li key={recipe.id} className="min-w-0 h-full">
            <RecipeCard
              recipe={recipe}
              cooked={cookedIds.has(recipe.id)}
              onCooked={() => {
                if (cookedIds.has(recipe.id)) {
                  const pts = unmarkCooked(recipe.id);
                  setToast(
                    pts > 0 ? `Undone (−${pts} points)` : "Undone",
                  );
                } else {
                  const pts = markCooked({
                    recipeId: recipe.id,
                    title: recipe.title,
                    image: recipe.image,
                    fromMystery,
                  });
                  setToast(`Nice! +${pts} points`);
                }
                window.setTimeout(() => setToast(null), 2500);
              }}
            />
          </li>
        ))}
      </ul>

      {toast ? (
        <div
          role="status"
          className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))] left-1/2 z-50 -translate-x-1/2 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background shadow-lg md:bottom-8"
        >
          {toast}
        </div>
      ) : null}
    </PageContainer>
  );
}
