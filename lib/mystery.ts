import type { Intolerance } from "@/lib/constants";
import {
  INGREDIENT_BY_ID,
  ingredientConflictsWithProfile,
  type CategoryId,
  type Ingredient,
} from "@/lib/ingredients";

/** Spices, condiments, oils, baking staples — at most one in a basket. */
const SUPPORTING_CATEGORIES = new Set<CategoryId>(["spices", "oils", "baking"]);

/** Never include these even as the one supporting pick. */
const NEVER_IDS = new Set([
  "salt",
  "black-pepper",
  "water",
  "baking-powder",
  "baking-soda",
  "yeast",
]);

/** True if the ingredient is only a seasoning/condiment/baking staple (not real food). */
export function isSupportingIngredient(ing: Ingredient): boolean {
  return ing.categories.every((c) => SUPPORTING_CATEGORIES.has(c));
}

function shuffle<T>(items: T[]): T[] {
  const pool = [...items];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool;
}

/** Allergen-safe pantry items eligible for a mystery basket. */
export function eligibleMysteryIngredients(
  allergens: Intolerance[],
  pantryIds: string[],
): Ingredient[] {
  const pantrySet = new Set(pantryIds);
  return pantryIds
    .map((id) => INGREDIENT_BY_ID[id])
    .filter((ing): ing is Ingredient => {
      if (!ing) return false;
      if (!pantrySet.has(ing.id)) return false;
      if (NEVER_IDS.has(ing.id)) return false;
      if (ingredientConflictsWithProfile(ing, allergens).length > 0) return false;
      return true;
    });
}

/**
 * Draw a Chopped-style basket from the user's pantry only.
 * Prefers real food; allows at most one spice/condiment/baking item.
 */
export function drawMysteryBasket(
  allergens: Intolerance[],
  pantryIds: string[],
  count = 3,
): Ingredient[] {
  const pool = eligibleMysteryIngredients(allergens, pantryIds);
  const primary = shuffle(pool.filter((ing) => !isSupportingIngredient(ing)));
  const supporting = shuffle(pool.filter((ing) => isSupportingIngredient(ing)));

  const picks: Ingredient[] = [];
  for (const ing of primary) {
    if (picks.length >= count) break;
    picks.push(ing);
  }
  if (picks.length < count && supporting.length > 0) {
    picks.push(supporting[0]);
  }
  return picks.slice(0, count);
}
