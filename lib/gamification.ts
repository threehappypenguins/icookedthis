import {
  MYSTERY_COOK_BONUS,
  POINTS_PER_COOK,
  STREAK_DAY_BONUS,
} from "@/lib/constants";
import type { CookedRecord } from "@/lib/schemas";

/** Local calendar date YYYY-MM-DD (not UTC). */
export function localDateString(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseLocalDate(ymd: string): Date {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function addDays(ymd: string, delta: number): string {
  const dt = parseLocalDate(ymd);
  dt.setDate(dt.getDate() + delta);
  return localDateString(dt);
}

/** Unique cook dates descending (newest first). Same-day duplicates collapse. */
export function uniqueCookDatesDesc(cooked: CookedRecord[]): string[] {
  const set = new Set(cooked.map((c) => c.date));
  return [...set].sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));
}

/**
 * Streak = consecutive local calendar days ending at the most recent cook day
 * (or today if they cooked today). Gaps break the streak.
 */
export function computeStreak(cooked: CookedRecord[], today?: string): number {
  if (cooked.length === 0) return 0;
  const todayDate = today ?? localDateString();
  const dates = uniqueCookDatesDesc(cooked);
  const latest = dates[0];
  // Streak only counts if the latest cook is today or yesterday
  if (latest !== todayDate && latest !== addDays(todayDate, -1)) return 0;

  let streak = 1;
  let expected = addDays(latest, -1);
  for (let i = 1; i < dates.length; i++) {
    if (dates[i] === expected) {
      streak += 1;
      expected = addDays(expected, -1);
    } else if (dates[i] === latest) {
      continue;
    } else {
      break;
    }
  }
  return streak;
}

/** True if cooking on `date` would earn the streak-day bonus. */
export function wouldEarnStreakBonus(
  cooked: CookedRecord[],
  date?: string,
): boolean {
  const day = date ?? localDateString();
  const alreadyCookedToday = cooked.some((c) => c.date === day);
  if (alreadyCookedToday) return false;
  if (cooked.length === 0) return true; // first-ever cook starts a streak
  const dates = uniqueCookDatesDesc(cooked);
  const latest = dates[0];
  return latest === addDays(day, -1);
}

export function pointsForCook(
  cookedBefore: CookedRecord[],
  opts: { fromMystery?: boolean; date?: string } = {},
): number {
  const date = opts.date ?? localDateString();
  let points = POINTS_PER_COOK;
  if (wouldEarnStreakBonus(cookedBefore, date)) {
    points += STREAK_DAY_BONUS;
  }
  if (opts.fromMystery) {
    points += MYSTERY_COOK_BONUS;
  }
  return points;
}

export function totalPoints(cooked: CookedRecord[]): number {
  // Prefer stored pointsEarned when present; otherwise reconstruct chronologically
  const sorted = [...cooked].sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? -1 : 1;
    return 0;
  });
  let total = 0;
  const soFar: CookedRecord[] = [];
  for (const record of sorted) {
    if (typeof record.pointsEarned === "number") {
      total += record.pointsEarned;
    } else {
      total += pointsForCook(soFar, {
        fromMystery: record.fromMystery,
        date: record.date,
      });
    }
    soFar.push(record);
  }
  return total;
}

export type ChefLevel = {
  id: string;
  name: string;
  minPoints: number;
};

export const CHEF_LEVELS: ChefLevel[] = [
  { id: "newbie", name: "Rookie Rescuer", minPoints: 0 },
  { id: "line-cook", name: "Pantry Scout", minPoints: 30 },
  { id: "sous-chef", name: "Rescue Chef", minPoints: 80 },
  { id: "head-chef", name: "Lead Rescuer", minPoints: 150 },
];

export function getChefLevel(points: number): ChefLevel {
  let current = CHEF_LEVELS[0];
  for (const level of CHEF_LEVELS) {
    if (points >= level.minPoints) current = level;
  }
  return current;
}

export function levelProgress(points: number): {
  level: ChefLevel;
  next: ChefLevel | null;
  progress: number;
  pointsIntoLevel: number;
  pointsNeeded: number;
} {
  const level = getChefLevel(points);
  const idx = CHEF_LEVELS.findIndex((l) => l.id === level.id);
  const next = CHEF_LEVELS[idx + 1] ?? null;
  if (!next) {
    return {
      level,
      next: null,
      progress: 100,
      pointsIntoLevel: points - level.minPoints,
      pointsNeeded: 0,
    };
  }
  const span = next.minPoints - level.minPoints;
  const into = points - level.minPoints;
  return {
    level,
    next,
    progress: Math.min(100, Math.round((into / span) * 100)),
    pointsIntoLevel: into,
    pointsNeeded: next.minPoints - points,
  };
}

export type BadgeId = "first-meal" | "five-night-streak" | "mystery-champ";

export type Badge = {
  id: BadgeId;
  name: string;
  description: string;
  earned: boolean;
};

export function computeBadges(cooked: CookedRecord[]): Badge[] {
  const streak = computeStreak(cooked);
  const mysteryCount = cooked.filter((c) => c.fromMystery).length;

  return [
    {
      id: "first-meal",
      name: "First Rescue",
      description: "Complete your first pantry rescue meal",
      earned: cooked.length >= 1,
    },
    {
      id: "five-night-streak",
      name: "5-Day Streak",
      description: "Rescue meals on 5 consecutive days",
      earned: streak >= 5,
    },
    {
      id: "mystery-champ",
      name: "Mission Ace",
      description: "Complete a cupboard mission",
      earned: mysteryCount >= 1,
    },
  ];
}
