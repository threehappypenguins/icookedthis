import { INGREDIENT_BY_ID } from "@/lib/ingredients";
import {
  DEFAULT_MYSTERY,
  DEFAULT_PANTRY,
  DEFAULT_PROFILE,
  DEFAULT_PROGRESS,
  mysterySchema,
  pantrySchema,
  profileSchema,
  progressSchema,
  type MysteryState,
  type PantryState,
  type Profile,
  type Progress,
} from "@/lib/schemas";
import { STORAGE_KEYS } from "@/lib/constants";

function readRaw(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeRaw(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Quota or private mode — ignore
  }
}

export function readJson<T>(
  key: string,
  schema: { safeParse: (data: unknown) => { success: boolean; data?: T } },
  fallback: T,
): T {
  const raw = readRaw(key);
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw) as unknown;
    const result = schema.safeParse(parsed);
    if (result.success && result.data !== undefined) return result.data;
  } catch {
    // fall through
  }
  return fallback;
}

export function writeJson(key: string, value: unknown): void {
  writeRaw(key, JSON.stringify(value));
}

export function readProfile(): Profile {
  return readJson(STORAGE_KEYS.profile, profileSchema, DEFAULT_PROFILE);
}

export function writeProfile(profile: Profile): void {
  writeJson(STORAGE_KEYS.profile, profile);
}

/** Validate pantry ids against the ingredient list; drop unknowns. */
export function sanitizePantry(pantry: PantryState): PantryState {
  const selectedIds = pantry.selectedIds.filter((id) => id in INGREDIENT_BY_ID);
  const selectedSet = new Set(selectedIds);
  const recentIds = pantry.recentIds.filter((id) => selectedSet.has(id));
  const searchIds = pantry.searchIds?.filter((id) => selectedSet.has(id));
  return { selectedIds, recentIds, searchIds };
}

export function readPantry(): PantryState {
  const raw = readJson(STORAGE_KEYS.pantry, pantrySchema, DEFAULT_PANTRY);
  return sanitizePantry(raw);
}

export function writePantry(pantry: PantryState): void {
  writeJson(STORAGE_KEYS.pantry, sanitizePantry(pantry));
}

export function readProgress(): Progress {
  return readJson(STORAGE_KEYS.progress, progressSchema, DEFAULT_PROGRESS);
}

export function writeProgress(progress: Progress): void {
  writeJson(STORAGE_KEYS.progress, progress);
}

export function readMystery(): MysteryState {
  return readJson(STORAGE_KEYS.mystery, mysterySchema, DEFAULT_MYSTERY);
}

export function writeMystery(mystery: MysteryState): void {
  writeJson(STORAGE_KEYS.mystery, mystery);
}
