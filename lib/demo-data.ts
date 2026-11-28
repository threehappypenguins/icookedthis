import { localDateString } from "@/lib/gamification";
import type { PantryState, Profile, Progress } from "@/lib/schemas";
import { writePantry, writeProfile, writeProgress } from "@/lib/storage";

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return localDateString(d);
}

/** Seed a demo profile, pantry, and cooked history for judges. */
export function loadDemoData(): void {
  const profile: Profile = {
    allergens: ["peanut", "shellfish"],
  };

  const pantry: PantryState = {
    selectedIds: [
      "tomato",
      "garlic",
      "onion",
      "pasta",
      "chicken",
      "rice",
      "spinach",
      "egg",
      "olive-oil",
      "lemon",
    ],
    recentIds: ["pasta", "tomato", "garlic", "chicken", "spinach"],
    searchIds: ["pasta", "tomato", "garlic", "chicken", "spinach"],
  };

  const progress: Progress = {
    cooked: [
      {
        recipeId: 900001,
        title: "Tomato Garlic Pasta",
        image: "/placeholders/recipe-1.svg",
        date: daysAgo(0),
        pointsEarned: 15,
      },
      {
        recipeId: 900010,
        title: "Creamy Pasta Bake",
        image: "/placeholders/recipe-2.svg",
        date: daysAgo(1),
        pointsEarned: 15,
      },
      {
        recipeId: 900011,
        title: "Pasta Primavera",
        image: "/placeholders/recipe-3.svg",
        date: daysAgo(2),
        pointsEarned: 15,
      },
      {
        recipeId: 900002,
        title: "Chicken Rice Bowl",
        image: "/placeholders/recipe-2.svg",
        date: daysAgo(3),
        fromMystery: true,
        pointsEarned: 20,
      },
      {
        recipeId: 900003,
        title: "Veggie Egg Scramble",
        image: "/placeholders/recipe-3.svg",
        date: daysAgo(4),
        pointsEarned: 15,
      },
    ],
  };

  writeProfile(profile);
  writePantry(pantry);
  writeProgress(progress);
}
