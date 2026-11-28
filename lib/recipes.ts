export type RecipeIngredientRef = {
  id?: number;
  name: string;
  image?: string;
};

export type RecipeResult = {
  id: number;
  title: string;
  image?: string;
  readyInMinutes?: number;
  sourceUrl?: string;
  sourceName?: string;
  spoonacularSourceUrl?: string;
  usedIngredientCount?: number;
  missedIngredientCount?: number;
  usedIngredients?: RecipeIngredientRef[];
  missedIngredients?: RecipeIngredientRef[];
};

export type RecipesApiResponse = {
  recipes: RecipeResult[];
  demo?: boolean;
  error?: string;
  quota?: { used?: string; left?: string; request?: string };
};
