import { z } from "zod";
import { INTOLERANCES } from "@/lib/constants";

export const intoleranceSchema = z.enum(INTOLERANCES);

export const profileSchema = z.object({
  allergens: z.array(intoleranceSchema),
});

export type Profile = z.infer<typeof profileSchema>;

export const pantrySchema = z.object({
  selectedIds: z.array(z.string()),
  /** Most-recently-selected first — used when capping search ingredients. */
  recentIds: z.array(z.string()).default([]),
  /** Which ids (subset of selected) are used for the next search when over the cap. */
  searchIds: z.array(z.string()).optional(),
});

export type PantryState = z.infer<typeof pantrySchema>;

export const cookedRecordSchema = z.object({
  recipeId: z.number(),
  title: z.string(),
  image: z.string().optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  fromMystery: z.boolean().optional(),
  pointsEarned: z.number().optional(),
});

export type CookedRecord = z.infer<typeof cookedRecordSchema>;

export const progressSchema = z.object({
  cooked: z.array(cookedRecordSchema),
});

export type Progress = z.infer<typeof progressSchema>;

export const mysterySchema = z.object({
  ingredientIds: z.array(z.string()).length(3).optional(),
});

export type MysteryState = z.infer<typeof mysterySchema>;

export const DEFAULT_PROFILE: Profile = { allergens: [] };
export const DEFAULT_PANTRY: PantryState = {
  selectedIds: [],
  recentIds: [],
  searchIds: undefined,
};
export const DEFAULT_PROGRESS: Progress = { cooked: [] };
export const DEFAULT_MYSTERY: MysteryState = {};
