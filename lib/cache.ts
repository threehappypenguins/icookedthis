import {
  CACHE_MAX_ENTRIES,
  CACHE_TTL_MS,
  STORAGE_KEYS,
  cacheKey,
} from "@/lib/constants";
import type { RecipeResult } from "@/lib/recipes";

export type CachedSearch = {
  savedAt: number;
  recipes: RecipeResult[];
  demo?: boolean;
  quota?: { used?: string; left?: string };
};

function readIndex(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.cacheIndex);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function writeIndex(hashes: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.cacheIndex, JSON.stringify(hashes));
  } catch {
    // ignore
  }
}

/** Stable hash from sorted search names + intolerances. */
export async function hashSearchKey(
  searchNames: string[],
  intolerances: string[],
): Promise<string> {
  const payload = JSON.stringify({
    ingredients: [...searchNames].map((s) => s.toLowerCase().trim()).sort(),
    intolerances: [...intolerances].map((s) => s.toLowerCase().trim()).sort(),
    find: 12,
    show: 6,
    endpoint: "findByIngredients",
    ranking: 2,
    // informationBulk for at most 6 source URLs (~4.5 pts/search).
  });
  const data = new TextEncoder().encode(payload);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 24);
}

export function getCachedSearch(hash: string): CachedSearch | null {
  try {
    const raw = localStorage.getItem(cacheKey(hash));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedSearch;
    if (!parsed?.savedAt || !Array.isArray(parsed.recipes)) return null;
    if (Date.now() - parsed.savedAt > CACHE_TTL_MS) {
      localStorage.removeItem(cacheKey(hash));
      writeIndex(readIndex().filter((h) => h !== hash));
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function setCachedSearch(hash: string, value: Omit<CachedSearch, "savedAt">): void {
  try {
    const entry: CachedSearch = { ...value, savedAt: Date.now() };
    localStorage.setItem(cacheKey(hash), JSON.stringify(entry));
    const index = readIndex().filter((h) => h !== hash);
    index.unshift(hash);
    while (index.length > CACHE_MAX_ENTRIES) {
      const evicted = index.pop();
      if (evicted) localStorage.removeItem(cacheKey(evicted));
    }
    writeIndex(index);
  } catch {
    // ignore
  }
}

export function clearSearchCache(): void {
  try {
    const index = readIndex();
    for (const hash of index) {
      localStorage.removeItem(cacheKey(hash));
    }
    writeIndex([]);
    // Sweep any leftover cache keys
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const key = localStorage.key(i);
      if (key?.includes(":cache:") && key !== STORAGE_KEYS.cacheIndex) {
        localStorage.removeItem(key);
      }
    }
  } catch {
    // ignore
  }
}
