import type { Intolerance } from "@/lib/constants";

/** Keyword hints used to drop recipes that clearly contain an allergen. */
const ALLERGEN_KEYWORDS: Record<Intolerance, string[]> = {
  dairy: [
    "milk",
    "cheese",
    "butter",
    "cream",
    "yogurt",
    "yoghurt",
    "whey",
    "casein",
    "ghee",
    "parmesan",
    "mozzarella",
    "cheddar",
    "feta",
  ],
  egg: ["egg", "eggs", "mayonnaise", "mayo"],
  gluten: ["wheat", "flour", "bread", "pasta", "noodle", "barley", "rye", "couscous", "seitan"],
  grain: ["wheat", "barley", "rye", "oat", "corn", "rice", "quinoa", "grain"],
  peanut: ["peanut"],
  seafood: ["fish", "salmon", "tuna", "cod", "tilapia", "anchovy", "sardine", "trout"],
  sesame: ["sesame", "tahini"],
  shellfish: ["shrimp", "prawn", "crab", "lobster", "clam", "mussel", "oyster", "scallop", "shellfish"],
  soy: ["soy", "soya", "tofu", "edamame", "tempeh", "miso"],
  sulfite: ["sulfite", "sulphite", "wine", "dried apricot"],
  "tree nut": [
    "almond",
    "walnut",
    "cashew",
    "pecan",
    "pistachio",
    "hazelnut",
    "macadamia",
    "pine nut",
    "brazil nut",
    "coconut",
  ],
  wheat: ["wheat", "flour", "bread", "pasta", "couscous", "seitan", "bulgur"],
};

function nameLooksLikeAllergen(name: string, intolerance: Intolerance): boolean {
  const lower = name.toLowerCase();
  return ALLERGEN_KEYWORDS[intolerance].some((kw) => lower.includes(kw));
}

/** Returns true if the recipe should be kept for this allergen profile. */
export function recipeSafeForAllergens(
  ingredientNames: string[],
  intolerances: Intolerance[],
  flags?: { glutenFree?: boolean; dairyFree?: boolean },
): boolean {
  if (intolerances.length === 0) return true;

  for (const intolerance of intolerances) {
    if (intolerance === "gluten" || intolerance === "wheat") {
      if (flags?.glutenFree === true) continue;
    }
    if (intolerance === "dairy") {
      if (flags?.dairyFree === true) continue;
    }
    if (ingredientNames.some((n) => nameLooksLikeAllergen(n, intolerance))) {
      return false;
    }
  }
  return true;
}
