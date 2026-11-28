"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { resolveSearchIds, toggleIngredient } from "@/lib/pantry";
import { DEFAULT_PANTRY, type PantryState } from "@/lib/schemas";
import { readPantry, writePantry } from "@/lib/storage";

export function usePantry() {
  const [pantry, setPantryState] = useState<PantryState>(DEFAULT_PANTRY);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Hydration-safe localStorage read (neutral SSR → client value).
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional hydrate
    setPantryState(readPantry());
    setHydrated(true);
  }, []);

  const setPantry = useCallback((next: PantryState | ((prev: PantryState) => PantryState)) => {
    setPantryState((prev) => {
      const resolved = typeof next === "function" ? next(prev) : next;
      writePantry(resolved);
      return resolved;
    });
  }, []);

  const toggle = useCallback(
    (id: string) => {
      setPantry((prev) => toggleIngredient(prev, id));
    },
    [setPantry],
  );

  const clearAll = useCallback(() => {
    setPantry(DEFAULT_PANTRY);
  }, [setPantry]);

  const remove = useCallback(
    (id: string) => {
      setPantry((prev) => toggleIngredient(prev, id));
    },
    [setPantry],
  );

  const searchIds = useMemo(
    () => resolveSearchIds(pantry),
    [pantry],
  );

  return {
    pantry,
    setPantry,
    toggle,
    clearAll,
    remove,
    searchIds,
    hydrated,
  };
}
