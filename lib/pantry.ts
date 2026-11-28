import { INGREDIENT_BY_ID } from "@/lib/ingredients";
import type { PantryState } from "@/lib/schemas";

/** All selected ingredients for search (soft-matched by findByIngredients). */
export function resolveSearchIds(pantry: PantryState): string[] {
  const selected = new Set(pantry.selectedIds);
  const recent = pantry.recentIds.filter((id) => selected.has(id));
  const rest = pantry.selectedIds.filter((id) => !recent.includes(id));
  return [...recent, ...rest];
}

export function searchNamesForIds(ids: string[]): string[] {
  return ids
    .map((id) => INGREDIENT_BY_ID[id]?.searchName)
    .filter((n): n is string => Boolean(n));
}

export function toggleIngredient(
  pantry: PantryState,
  id: string,
): PantryState {
  const selected = new Set(pantry.selectedIds);
  let recentIds = [...pantry.recentIds];
  if (selected.has(id)) {
    selected.delete(id);
    recentIds = recentIds.filter((x) => x !== id);
  } else {
    selected.add(id);
    recentIds = [id, ...recentIds.filter((x) => x !== id)];
  }
  const selectedIds = [...selected];
  return { selectedIds, recentIds, searchIds: undefined };
}
