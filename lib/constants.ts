/** Full search payload cache TTL — 1 hour (Spoonacular ToS-aligned). */
export const CACHE_TTL_MS = 60 * 60 * 1000;

/** Soft cap on number of cached search entries in localStorage. */
export const CACHE_MAX_ENTRIES = 20;

export const STORAGE_PREFIX = "icookedthis:v1";

export const STORAGE_KEYS = {
  profile: `${STORAGE_PREFIX}:profile`,
  pantry: `${STORAGE_PREFIX}:pantry`,
  progress: `${STORAGE_PREFIX}:progress`,
  mystery: `${STORAGE_PREFIX}:mystery`,
  cacheIndex: `${STORAGE_PREFIX}:cache-index`,
} as const;

export function cacheKey(hash: string) {
  return `${STORAGE_PREFIX}:cache:${hash}`;
}

export const POINTS_PER_COOK = 10;
export const STREAK_DAY_BONUS = 5;
export const MYSTERY_COOK_BONUS = 5;

export const INTOLERANCES = [
  "dairy",
  "egg",
  "gluten",
  "grain",
  "peanut",
  "seafood",
  "sesame",
  "shellfish",
  "soy",
  "sulfite",
  "tree nut",
  "wheat",
] as const;

export type Intolerance = (typeof INTOLERANCES)[number];

export const INTOLERANCE_LABELS: Record<Intolerance, string> = {
  dairy: "Dairy",
  egg: "Egg",
  gluten: "Gluten",
  grain: "Grain",
  peanut: "Peanut",
  seafood: "Seafood",
  sesame: "Sesame",
  shellfish: "Shellfish",
  soy: "Soy",
  sulfite: "Sulfite",
  "tree nut": "Tree nut",
  wheat: "Wheat",
};
