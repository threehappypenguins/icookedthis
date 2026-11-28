"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  computeBadges,
  computeStreak,
  levelProgress,
  localDateString,
  pointsForCook,
  totalPoints,
} from "@/lib/gamification";
import { DEFAULT_PROGRESS, type CookedRecord, type Progress } from "@/lib/schemas";
import { readProgress, writeProgress } from "@/lib/storage";

export function useProgress() {
  const [progress, setProgressState] = useState<Progress>(DEFAULT_PROGRESS);
  const [hydrated, setHydrated] = useState(false);
  // Keep a sync snapshot so markCooked can return points without relying on
  // setState updater timing (React 19 may defer updaters).
  const progressRef = useRef(progress);
  progressRef.current = progress;

  useEffect(() => {
    // Hydration-safe localStorage read (neutral SSR → client value).
    const loaded = readProgress();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional hydrate
    setProgressState(loaded);
    progressRef.current = loaded;
    setHydrated(true);
  }, []);

  const setProgress = useCallback((next: Progress | ((prev: Progress) => Progress)) => {
    setProgressState((prev) => {
      const resolved = typeof next === "function" ? next(prev) : next;
      writeProgress(resolved);
      progressRef.current = resolved;
      return resolved;
    });
  }, []);

  const markCooked = useCallback(
    (input: {
      recipeId: number;
      title: string;
      image?: string;
      fromMystery?: boolean;
    }) => {
      const prev = progressRef.current;
      // Drop any prior cooks of this recipe so the button is a clean toggle.
      const without = prev.cooked.filter((c) => c.recipeId !== input.recipeId);
      const date = localDateString();
      const earned = pointsForCook(without, {
        fromMystery: input.fromMystery,
        date,
      });
      const record: CookedRecord = {
        recipeId: input.recipeId,
        title: input.title,
        image: input.image,
        date,
        fromMystery: input.fromMystery,
        pointsEarned: earned,
      };
      const next = { cooked: [record, ...without] };
      progressRef.current = next;
      setProgress(next);
      return earned;
    },
    [setProgress],
  );

  /** Remove every cook of this recipe (accidental-tap undo). */
  const unmarkCooked = useCallback(
    (recipeId: number) => {
      const prev = progressRef.current;
      const removed = prev.cooked.filter((c) => c.recipeId === recipeId);
      if (removed.length === 0) return 0;
      const pts = removed.reduce((sum, c) => sum + (c.pointsEarned ?? 0), 0);
      const next = {
        cooked: prev.cooked.filter((c) => c.recipeId !== recipeId),
      };
      progressRef.current = next;
      setProgress(next);
      return pts;
    },
    [setProgress],
  );

  const stats = useMemo(() => {
    if (!hydrated) {
      return {
        points: 0,
        streak: 0,
        badges: computeBadges([]),
        level: levelProgress(0),
      };
    }
    const points = totalPoints(progress.cooked);
    const streak = computeStreak(progress.cooked);
    const badges = computeBadges(progress.cooked);
    const level = levelProgress(points);
    return { points, streak, badges, level };
  }, [progress.cooked, hydrated]);

  return { progress, setProgress, markCooked, unmarkCooked, hydrated, ...stats };
}
