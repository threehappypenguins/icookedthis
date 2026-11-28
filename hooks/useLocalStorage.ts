"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Hydration-safe localStorage hook: renders with `initial` on server and first
 * client paint, then reads storage in useEffect.
 */
export function useLocalStorage<T>(
  key: string,
  initial: T,
  options: {
    serialize?: (value: T) => string;
    deserialize?: (raw: string) => T | null;
  } = {},
): [T, (value: T | ((prev: T) => T)) => void, boolean] {
  const [value, setValueState] = useState<T>(initial);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const deserialize =
      options.deserialize ??
      ((raw: string) => {
        try {
          return JSON.parse(raw) as T;
        } catch {
          return null;
        }
      });
    try {
      const raw = localStorage.getItem(key);
      if (raw != null) {
        const parsed = deserialize(raw);
        // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional hydrate
        if (parsed != null) setValueState(parsed);
      }
    } catch {
      // ignore
    }
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- hydrate once per key
  }, [key]);

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const serialize = options.serialize ?? ((v: T) => JSON.stringify(v));
      setValueState((prev) => {
        const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        try {
          localStorage.setItem(key, serialize(resolved));
        } catch {
          // ignore
        }
        return resolved;
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps -- options intentionally unstable
    [key],
  );

  return [value, setValue, hydrated];
}
