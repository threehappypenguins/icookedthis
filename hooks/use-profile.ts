"use client";

import { useCallback, useEffect, useState } from "react";
import type { Intolerance } from "@/lib/constants";
import {
  DEFAULT_PROFILE,
  type Profile,
} from "@/lib/schemas";
import { readProfile, writeProfile } from "@/lib/storage";

export function useProfile() {
  const [profile, setProfileState] = useState<Profile>(DEFAULT_PROFILE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Hydration-safe localStorage read (neutral SSR → client value).
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional hydrate
    setProfileState(readProfile());
    setHydrated(true);
  }, []);

  const setProfile = useCallback((next: Profile | ((prev: Profile) => Profile)) => {
    setProfileState((prev) => {
      const resolved = typeof next === "function" ? next(prev) : next;
      writeProfile(resolved);
      return resolved;
    });
  }, []);

  const toggleAllergen = useCallback((allergen: Intolerance) => {
    setProfile((prev) => {
      const has = prev.allergens.includes(allergen);
      return {
        allergens: has
          ? prev.allergens.filter((a) => a !== allergen)
          : [...prev.allergens, allergen],
      };
    });
  }, [setProfile]);

  return { profile, setProfile, toggleAllergen, hydrated };
}
