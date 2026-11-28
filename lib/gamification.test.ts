import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  computeBadges,
  computeStreak,
  getChefLevel,
  levelProgress,
  pointsForCook,
  totalPoints,
  wouldEarnStreakBonus,
} from "@/lib/gamification";
import type { CookedRecord } from "@/lib/schemas";

function cook(date: string, title = "Meal", extra: Partial<CookedRecord> = {}): CookedRecord {
  return { recipeId: 1, title, image: "", date, ...extra };
}

describe("computeStreak", () => {
  it("returns 0 for empty history", () => {
    assert.equal(computeStreak([], "2026-11-28"), 0);
  });

  it("counts consecutive days ending today", () => {
    const cooked = [
      cook("2026-11-28"),
      cook("2026-11-27"),
      cook("2026-11-26"),
    ];
    assert.equal(computeStreak(cooked, "2026-11-28"), 3);
  });

  it("collapses same-day duplicates", () => {
    const cooked = [
      cook("2026-11-28", "A"),
      cook("2026-11-28", "B"),
      cook("2026-11-27"),
    ];
    assert.equal(computeStreak(cooked, "2026-11-28"), 2);
  });

  it("breaks on gaps", () => {
    const cooked = [
      cook("2026-11-28"),
      cook("2026-11-26"),
      cook("2026-11-25"),
    ];
    assert.equal(computeStreak(cooked, "2026-11-28"), 1);
  });

  it("returns 0 when latest cook is older than yesterday", () => {
    const cooked = [cook("2026-11-25"), cook("2026-11-24")];
    assert.equal(computeStreak(cooked, "2026-11-28"), 0);
  });

  it("keeps streak if last cook was yesterday", () => {
    const cooked = [cook("2026-11-27"), cook("2026-11-26")];
    assert.equal(computeStreak(cooked, "2026-11-28"), 2);
  });

  it("crosses month boundaries", () => {
    const cooked = [
      cook("2026-12-01"),
      cook("2026-11-30"),
      cook("2026-11-29"),
    ];
    assert.equal(computeStreak(cooked, "2026-12-01"), 3);
  });
});

describe("points and streak bonus", () => {
  it("awards streak bonus on first cook", () => {
    assert.equal(pointsForCook([], { date: "2026-11-28" }), 15);
  });

  it("does not double streak bonus same day", () => {
    const cooked = [cook("2026-11-28")];
    assert.equal(wouldEarnStreakBonus(cooked, "2026-11-28"), false);
    assert.equal(pointsForCook(cooked, { date: "2026-11-28" }), 10);
  });

  it("awards streak bonus when extending yesterday", () => {
    const cooked = [cook("2026-11-27")];
    assert.equal(wouldEarnStreakBonus(cooked, "2026-11-28"), true);
    assert.equal(pointsForCook(cooked, { date: "2026-11-28" }), 15);
  });

  it("adds mystery bonus", () => {
    assert.equal(pointsForCook([], { date: "2026-11-28", fromMystery: true }), 20);
  });

  it("sums totalPoints from stored pointsEarned", () => {
    const cooked = [
      cook("2026-11-27", "A", { pointsEarned: 15 }),
      cook("2026-11-28", "B", { pointsEarned: 10 }),
    ];
    assert.equal(totalPoints(cooked), 25);
  });
});

describe("levels", () => {
  it("starts as Kitchen Newbie", () => {
    assert.equal(getChefLevel(0).name, "Kitchen Newbie");
  });

  it("promotes at thresholds", () => {
    assert.equal(getChefLevel(30).name, "Line Cook");
    assert.equal(getChefLevel(80).name, "Sous Chef");
    assert.equal(getChefLevel(150).name, "Head Chef");
  });

  it("reports progress to next level", () => {
    const p = levelProgress(15);
    assert.equal(p.level.name, "Kitchen Newbie");
    assert.equal(p.next?.name, "Line Cook");
    assert.equal(p.pointsNeeded, 15);
  });
});

describe("badges", () => {
  it("earns First Meal after one cook", () => {
    const badges = computeBadges([cook("2026-11-28")]);
    assert.equal(badges.find((b) => b.id === "first-meal")?.earned, true);
  });

  it("earns Mystery Champ from mystery cook", () => {
    const badges = computeBadges([cook("2026-11-28", "Challenge", { fromMystery: true })]);
    assert.equal(badges.find((b) => b.id === "mystery-champ")?.earned, true);
  });

  it("earns 5-Night Streak", () => {
    const cooked = [
      cook("2026-11-24"),
      cook("2026-11-25"),
      cook("2026-11-26"),
      cook("2026-11-27"),
      cook("2026-11-28"),
    ];
    assert.equal(
      computeBadges(cooked).find((b) => b.id === "five-night-streak")?.earned,
      true,
    );
  });
});
