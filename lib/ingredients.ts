import type { Intolerance } from "@/lib/constants";

export const CATEGORIES = [
  { id: "vegetables", name: "Vegetables" },
  { id: "fruits", name: "Fruits" },
  { id: "meat", name: "Meat & Poultry" },
  { id: "seafood", name: "Seafood" },
  { id: "dairy", name: "Dairy & Eggs" },
  { id: "grains", name: "Grains & Bread" },
  { id: "pasta-rice", name: "Pasta & Rice" },
  { id: "beans", name: "Beans & Legumes" },
  { id: "nuts", name: "Nuts & Seeds" },
  { id: "spices", name: "Spices & Herbs" },
  { id: "oils", name: "Oils & Condiments" },
  { id: "baking", name: "Baking" },
  { id: "canned", name: "Canned & Sauces" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export type Ingredient = {
  id: string;
  name: string;
  searchName: string;
  categories: CategoryId[];
  allergens: Intolerance[];
};

export const INGREDIENTS: Ingredient[] = [
  // Vegetables
  { id: "tomato", name: "Tomato", searchName: "tomato", categories: ["vegetables"], allergens: [] },
  { id: "onion", name: "Onion", searchName: "onion", categories: ["vegetables"], allergens: [] },
  { id: "garlic", name: "Garlic", searchName: "garlic", categories: ["vegetables", "spices"], allergens: [] },
  { id: "potato", name: "Potato", searchName: "potato", categories: ["vegetables"], allergens: [] },
  { id: "carrot", name: "Carrot", searchName: "carrot", categories: ["vegetables"], allergens: [] },
  { id: "bell-pepper", name: "Bell pepper", searchName: "bell pepper", categories: ["vegetables"], allergens: [] },
  { id: "broccoli", name: "Broccoli", searchName: "broccoli", categories: ["vegetables"], allergens: [] },
  { id: "spinach", name: "Spinach", searchName: "spinach", categories: ["vegetables"], allergens: [] },
  { id: "lettuce", name: "Lettuce", searchName: "lettuce", categories: ["vegetables"], allergens: [] },
  { id: "cucumber", name: "Cucumber", searchName: "cucumber", categories: ["vegetables"], allergens: [] },
  { id: "zucchini", name: "Zucchini", searchName: "zucchini", categories: ["vegetables"], allergens: [] },
  { id: "mushroom", name: "Mushroom", searchName: "mushroom", categories: ["vegetables"], allergens: [] },
  { id: "celery", name: "Celery", searchName: "celery", categories: ["vegetables"], allergens: [] },
  { id: "corn", name: "Corn", searchName: "corn", categories: ["vegetables"], allergens: [] },
  { id: "cabbage", name: "Cabbage", searchName: "cabbage", categories: ["vegetables"], allergens: [] },
  { id: "cauliflower", name: "Cauliflower", searchName: "cauliflower", categories: ["vegetables"], allergens: [] },
  { id: "sweet-potato", name: "Sweet potato", searchName: "sweet potato", categories: ["vegetables"], allergens: [] },
  { id: "avocado", name: "Avocado", searchName: "avocado", categories: ["vegetables", "fruits"], allergens: [] },
  { id: "green-beans", name: "Green beans", searchName: "green beans", categories: ["vegetables"], allergens: [] },
  { id: "asparagus", name: "Asparagus", searchName: "asparagus", categories: ["vegetables"], allergens: [] },
  { id: "kale", name: "Kale", searchName: "kale", categories: ["vegetables"], allergens: [] },
  { id: "eggplant", name: "Eggplant", searchName: "eggplant", categories: ["vegetables"], allergens: [] },
  { id: "jalapeno", name: "Jalapeño", searchName: "jalapeno", categories: ["vegetables"], allergens: [] },
  { id: "ginger", name: "Ginger", searchName: "ginger", categories: ["vegetables", "spices"], allergens: [] },
  { id: "scallion", name: "Scallion", searchName: "scallion", categories: ["vegetables"], allergens: [] },
  { id: "leek", name: "Leek", searchName: "leek", categories: ["vegetables"], allergens: [] },
  { id: "radish", name: "Radish", searchName: "radish", categories: ["vegetables"], allergens: [] },
  { id: "beet", name: "Beet", searchName: "beet", categories: ["vegetables"], allergens: [] },
  { id: "brussels-sprouts", name: "Brussels sprouts", searchName: "brussels sprouts", categories: ["vegetables"], allergens: [] },
  { id: "peas", name: "Peas", searchName: "peas", categories: ["vegetables", "beans"], allergens: [] },

  // Fruits
  { id: "lemon", name: "Lemon", searchName: "lemon", categories: ["fruits"], allergens: [] },
  { id: "lime", name: "Lime", searchName: "lime", categories: ["fruits"], allergens: [] },
  { id: "apple", name: "Apple", searchName: "apple", categories: ["fruits"], allergens: [] },
  { id: "banana", name: "Banana", searchName: "banana", categories: ["fruits"], allergens: [] },
  { id: "orange", name: "Orange", searchName: "orange", categories: ["fruits"], allergens: [] },
  { id: "strawberry", name: "Strawberry", searchName: "strawberry", categories: ["fruits"], allergens: [] },
  { id: "blueberry", name: "Blueberry", searchName: "blueberry", categories: ["fruits"], allergens: [] },
  { id: "mango", name: "Mango", searchName: "mango", categories: ["fruits"], allergens: [] },
  { id: "pineapple", name: "Pineapple", searchName: "pineapple", categories: ["fruits"], allergens: [] },
  { id: "grape", name: "Grape", searchName: "grape", categories: ["fruits"], allergens: [] },
  { id: "peach", name: "Peach", searchName: "peach", categories: ["fruits"], allergens: [] },
  { id: "pear", name: "Pear", searchName: "pear", categories: ["fruits"], allergens: [] },
  { id: "raspberry", name: "Raspberry", searchName: "raspberry", categories: ["fruits"], allergens: [] },
  { id: "cherry", name: "Cherry", searchName: "cherry", categories: ["fruits"], allergens: [] },
  { id: "coconut", name: "Coconut", searchName: "coconut", categories: ["fruits", "baking"], allergens: ["tree nut"] },
  { id: "raisins", name: "Raisins", searchName: "raisins", categories: ["fruits", "baking"], allergens: ["sulfite"] },

  // Meat & Poultry
  { id: "chicken", name: "Chicken", searchName: "chicken", categories: ["meat"], allergens: [] },
  { id: "ground-beef", name: "Ground beef", searchName: "ground beef", categories: ["meat"], allergens: [] },
  { id: "beef", name: "Beef", searchName: "beef", categories: ["meat"], allergens: [] },
  { id: "pork", name: "Pork", searchName: "pork", categories: ["meat"], allergens: [] },
  { id: "bacon", name: "Bacon", searchName: "bacon", categories: ["meat"], allergens: [] },
  { id: "turkey", name: "Turkey", searchName: "turkey", categories: ["meat"], allergens: [] },
  { id: "sausage", name: "Sausage", searchName: "sausage", categories: ["meat"], allergens: [] },
  { id: "ham", name: "Ham", searchName: "ham", categories: ["meat"], allergens: [] },
  { id: "lamb", name: "Lamb", searchName: "lamb", categories: ["meat"], allergens: [] },
  { id: "chicken-thigh", name: "Chicken thigh", searchName: "chicken thigh", categories: ["meat"], allergens: [] },
  { id: "ground-turkey", name: "Ground turkey", searchName: "ground turkey", categories: ["meat"], allergens: [] },

  // Seafood
  { id: "salmon", name: "Salmon", searchName: "salmon", categories: ["seafood"], allergens: ["seafood"] },
  { id: "tuna", name: "Tuna", searchName: "tuna", categories: ["seafood"], allergens: ["seafood"] },
  { id: "shrimp", name: "Shrimp", searchName: "shrimp", categories: ["seafood"], allergens: ["shellfish"] },
  { id: "cod", name: "Cod", searchName: "cod", categories: ["seafood"], allergens: ["seafood"] },
  { id: "tilapia", name: "Tilapia", searchName: "tilapia", categories: ["seafood"], allergens: ["seafood"] },
  { id: "crab", name: "Crab", searchName: "crab", categories: ["seafood"], allergens: ["shellfish"] },
  { id: "scallops", name: "Scallops", searchName: "scallops", categories: ["seafood"], allergens: ["shellfish"] },
  { id: "anchovy", name: "Anchovy", searchName: "anchovy", categories: ["seafood", "canned"], allergens: ["seafood"] },
  { id: "clams", name: "Clams", searchName: "clams", categories: ["seafood"], allergens: ["shellfish"] },

  // Dairy & Eggs
  { id: "egg", name: "Egg", searchName: "egg", categories: ["dairy", "baking"], allergens: ["egg"] },
  { id: "milk", name: "Milk", searchName: "milk", categories: ["dairy"], allergens: ["dairy"] },
  { id: "butter", name: "Butter", searchName: "butter", categories: ["dairy", "baking"], allergens: ["dairy"] },
  { id: "cheddar", name: "Cheddar", searchName: "cheddar", categories: ["dairy"], allergens: ["dairy"] },
  { id: "parmesan", name: "Parmesan", searchName: "parmesan", categories: ["dairy"], allergens: ["dairy"] },
  { id: "mozzarella", name: "Mozzarella", searchName: "mozzarella", categories: ["dairy"], allergens: ["dairy"] },
  { id: "yogurt", name: "Yogurt", searchName: "yogurt", categories: ["dairy"], allergens: ["dairy"] },
  { id: "cream", name: "Cream", searchName: "cream", categories: ["dairy"], allergens: ["dairy"] },
  { id: "cream-cheese", name: "Cream cheese", searchName: "cream cheese", categories: ["dairy"], allergens: ["dairy"] },
  { id: "sour-cream", name: "Sour cream", searchName: "sour cream", categories: ["dairy"], allergens: ["dairy"] },
  { id: "feta", name: "Feta", searchName: "feta", categories: ["dairy"], allergens: ["dairy"] },
  { id: "goat-cheese", name: "Goat cheese", searchName: "goat cheese", categories: ["dairy"], allergens: ["dairy"] },

  // Grains & Bread
  { id: "bread", name: "Bread", searchName: "bread", categories: ["grains"], allergens: ["gluten", "wheat"] },
  { id: "tortilla", name: "Tortilla", searchName: "tortilla", categories: ["grains"], allergens: ["gluten", "wheat"] },
  { id: "oats", name: "Oats", searchName: "oats", categories: ["grains", "baking"], allergens: ["gluten"] },
  { id: "quinoa", name: "Quinoa", searchName: "quinoa", categories: ["grains", "pasta-rice"], allergens: [] },
  { id: "couscous", name: "Couscous", searchName: "couscous", categories: ["grains", "pasta-rice"], allergens: ["gluten", "wheat"] },
  { id: "breadcrumbs", name: "Breadcrumbs", searchName: "breadcrumbs", categories: ["grains", "baking"], allergens: ["gluten", "wheat"] },
  { id: "pita", name: "Pita", searchName: "pita", categories: ["grains"], allergens: ["gluten", "wheat"] },
  { id: "bagel", name: "Bagel", searchName: "bagel", categories: ["grains"], allergens: ["gluten", "wheat"] },

  // Pasta & Rice
  { id: "pasta", name: "Pasta", searchName: "pasta", categories: ["pasta-rice"], allergens: ["gluten", "wheat"] },
  { id: "spaghetti", name: "Spaghetti", searchName: "spaghetti", categories: ["pasta-rice"], allergens: ["gluten", "wheat"] },
  { id: "rice", name: "Rice", searchName: "rice", categories: ["pasta-rice"], allergens: [] },
  { id: "brown-rice", name: "Brown rice", searchName: "brown rice", categories: ["pasta-rice"], allergens: [] },
  { id: "rice-noodles", name: "Rice noodles", searchName: "rice noodles", categories: ["pasta-rice"], allergens: [] },
  { id: "lasagna-noodles", name: "Lasagna noodles", searchName: "lasagna noodles", categories: ["pasta-rice"], allergens: ["gluten", "wheat"] },
  { id: "macaroni", name: "Macaroni", searchName: "macaroni", categories: ["pasta-rice"], allergens: ["gluten", "wheat"] },
  { id: "orzo", name: "Orzo", searchName: "orzo", categories: ["pasta-rice"], allergens: ["gluten", "wheat"] },

  // Beans & Legumes
  { id: "black-beans", name: "Black beans", searchName: "black beans", categories: ["beans", "canned"], allergens: [] },
  { id: "chickpeas", name: "Chickpeas", searchName: "chickpeas", categories: ["beans", "canned"], allergens: [] },
  { id: "lentils", name: "Lentils", searchName: "lentils", categories: ["beans"], allergens: [] },
  { id: "kidney-beans", name: "Kidney beans", searchName: "kidney beans", categories: ["beans", "canned"], allergens: [] },
  { id: "pinto-beans", name: "Pinto beans", searchName: "pinto beans", categories: ["beans", "canned"], allergens: [] },
  { id: "tofu", name: "Tofu", searchName: "tofu", categories: ["beans"], allergens: ["soy"] },
  { id: "edamame", name: "Edamame", searchName: "edamame", categories: ["beans"], allergens: ["soy"] },
  { id: "hummus", name: "Hummus", searchName: "hummus", categories: ["beans"], allergens: ["sesame"] },
  { id: "white-beans", name: "White beans", searchName: "white beans", categories: ["beans", "canned"], allergens: [] },

  // Nuts & Seeds
  { id: "almonds", name: "Almonds", searchName: "almonds", categories: ["nuts"], allergens: ["tree nut"] },
  { id: "peanuts", name: "Peanuts", searchName: "peanuts", categories: ["nuts"], allergens: ["peanut"] },
  { id: "walnuts", name: "Walnuts", searchName: "walnuts", categories: ["nuts"], allergens: ["tree nut"] },
  { id: "cashews", name: "Cashews", searchName: "cashews", categories: ["nuts"], allergens: ["tree nut"] },
  { id: "peanut-butter", name: "Peanut butter", searchName: "peanut butter", categories: ["nuts"], allergens: ["peanut"] },
  { id: "sesame-seeds", name: "Sesame seeds", searchName: "sesame seeds", categories: ["nuts"], allergens: ["sesame"] },
  { id: "chia-seeds", name: "Chia seeds", searchName: "chia seeds", categories: ["nuts"], allergens: [] },
  { id: "sunflower-seeds", name: "Sunflower seeds", searchName: "sunflower seeds", categories: ["nuts"], allergens: [] },
  { id: "pine-nuts", name: "Pine nuts", searchName: "pine nuts", categories: ["nuts"], allergens: ["tree nut"] },
  { id: "pecans", name: "Pecans", searchName: "pecans", categories: ["nuts"], allergens: ["tree nut"] },

  // Spices & Herbs
  { id: "salt", name: "Salt", searchName: "salt", categories: ["spices"], allergens: [] },
  { id: "black-pepper", name: "Black pepper", searchName: "black pepper", categories: ["spices"], allergens: [] },
  { id: "cumin", name: "Cumin", searchName: "cumin", categories: ["spices"], allergens: [] },
  { id: "paprika", name: "Paprika", searchName: "paprika", categories: ["spices"], allergens: [] },
  { id: "chili-powder", name: "Chili powder", searchName: "chili powder", categories: ["spices"], allergens: [] },
  { id: "cinnamon", name: "Cinnamon", searchName: "cinnamon", categories: ["spices", "baking"], allergens: [] },
  { id: "oregano", name: "Oregano", searchName: "oregano", categories: ["spices"], allergens: [] },
  { id: "basil", name: "Basil", searchName: "basil", categories: ["spices"], allergens: [] },
  { id: "thyme", name: "Thyme", searchName: "thyme", categories: ["spices"], allergens: [] },
  { id: "rosemary", name: "Rosemary", searchName: "rosemary", categories: ["spices"], allergens: [] },
  { id: "cilantro", name: "Cilantro", searchName: "cilantro", categories: ["spices"], allergens: [] },
  { id: "parsley", name: "Parsley", searchName: "parsley", categories: ["spices"], allergens: [] },
  { id: "turmeric", name: "Turmeric", searchName: "turmeric", categories: ["spices"], allergens: [] },
  { id: "curry-powder", name: "Curry powder", searchName: "curry powder", categories: ["spices"], allergens: [] },
  { id: "garlic-powder", name: "Garlic powder", searchName: "garlic powder", categories: ["spices"], allergens: [] },
  { id: "onion-powder", name: "Onion powder", searchName: "onion powder", categories: ["spices"], allergens: [] },
  { id: "red-pepper-flakes", name: "Red pepper flakes", searchName: "red pepper flakes", categories: ["spices"], allergens: [] },
  { id: "bay-leaf", name: "Bay leaf", searchName: "bay leaf", categories: ["spices"], allergens: [] },
  { id: "nutmeg", name: "Nutmeg", searchName: "nutmeg", categories: ["spices", "baking"], allergens: ["tree nut"] },
  { id: "vanilla", name: "Vanilla", searchName: "vanilla", categories: ["spices", "baking"], allergens: [] },

  // Oils & Condiments
  { id: "olive-oil", name: "Olive oil", searchName: "olive oil", categories: ["oils"], allergens: [] },
  { id: "vegetable-oil", name: "Vegetable oil", searchName: "vegetable oil", categories: ["oils", "baking"], allergens: [] },
  { id: "soy-sauce", name: "Soy sauce", searchName: "soy sauce", categories: ["oils"], allergens: ["soy", "wheat", "gluten"] },
  { id: "vinegar", name: "Vinegar", searchName: "vinegar", categories: ["oils"], allergens: [] },
  { id: "mustard", name: "Mustard", searchName: "mustard", categories: ["oils"], allergens: [] },
  { id: "ketchup", name: "Ketchup", searchName: "ketchup", categories: ["oils"], allergens: [] },
  { id: "mayonnaise", name: "Mayonnaise", searchName: "mayonnaise", categories: ["oils"], allergens: ["egg"] },
  { id: "hot-sauce", name: "Hot sauce", searchName: "hot sauce", categories: ["oils"], allergens: [] },
  { id: "honey", name: "Honey", searchName: "honey", categories: ["oils", "baking"], allergens: [] },
  { id: "maple-syrup", name: "Maple syrup", searchName: "maple syrup", categories: ["oils", "baking"], allergens: [] },
  { id: "sesame-oil", name: "Sesame oil", searchName: "sesame oil", categories: ["oils"], allergens: ["sesame"] },
  { id: "balsamic-vinegar", name: "Balsamic vinegar", searchName: "balsamic vinegar", categories: ["oils"], allergens: ["sulfite"] },
  { id: "worcestershire", name: "Worcestershire", searchName: "worcestershire", categories: ["oils"], allergens: ["seafood"] },

  // Baking
  { id: "flour", name: "Flour", searchName: "flour", categories: ["baking"], allergens: ["gluten", "wheat"] },
  { id: "sugar", name: "Sugar", searchName: "sugar", categories: ["baking"], allergens: [] },
  { id: "brown-sugar", name: "Brown sugar", searchName: "brown sugar", categories: ["baking"], allergens: [] },
  { id: "baking-powder", name: "Baking powder", searchName: "baking powder", categories: ["baking"], allergens: [] },
  { id: "baking-soda", name: "Baking soda", searchName: "baking soda", categories: ["baking"], allergens: [] },
  { id: "cocoa-powder", name: "Cocoa powder", searchName: "cocoa powder", categories: ["baking"], allergens: [] },
  { id: "chocolate-chips", name: "Chocolate chips", searchName: "chocolate chips", categories: ["baking"], allergens: ["dairy"] },
  { id: "yeast", name: "Yeast", searchName: "yeast", categories: ["baking"], allergens: [] },
  { id: "cornstarch", name: "Cornstarch", searchName: "cornstarch", categories: ["baking"], allergens: [] },
  { id: "powdered-sugar", name: "Powdered sugar", searchName: "powdered sugar", categories: ["baking"], allergens: [] },

  // Canned & Sauces (processed forms — separate from fresh produce / seafood)
  { id: "tomato-sauce", name: "Tomato sauce", searchName: "tomato sauce", categories: ["canned"], allergens: [] },
  { id: "tomato-paste", name: "Tomato paste", searchName: "tomato paste", categories: ["canned"], allergens: [] },
  { id: "diced-tomatoes", name: "Diced tomatoes", searchName: "diced tomatoes", categories: ["canned"], allergens: [] },
  { id: "canned-corn", name: "Canned corn", searchName: "canned corn", categories: ["canned"], allergens: [] },
  { id: "canned-pineapple", name: "Canned pineapple", searchName: "canned pineapple", categories: ["canned"], allergens: [] },
  { id: "canned-tuna", name: "Canned tuna", searchName: "canned tuna", categories: ["canned"], allergens: ["seafood"] },
  { id: "chicken-broth", name: "Chicken broth", searchName: "chicken broth", categories: ["canned"], allergens: [] },
  { id: "vegetable-broth", name: "Vegetable broth", searchName: "vegetable broth", categories: ["canned"], allergens: [] },
  { id: "coconut-milk", name: "Coconut milk", searchName: "coconut milk", categories: ["canned"], allergens: ["tree nut"] },
  { id: "salsa", name: "Salsa", searchName: "salsa", categories: ["canned"], allergens: [] },
  { id: "pesto", name: "Pesto", searchName: "pesto", categories: ["canned"], allergens: ["dairy", "tree nut"] },
  { id: "marinara", name: "Marinara", searchName: "marinara", categories: ["canned"], allergens: [] },
  { id: "beef-broth", name: "Beef broth", searchName: "beef broth", categories: ["canned"], allergens: [] },
];

export const INGREDIENT_BY_ID: Record<string, Ingredient> = Object.fromEntries(
  INGREDIENTS.map((ing) => [ing.id, ing]),
);

export function getIngredientsByCategory(categoryId: CategoryId): Ingredient[] {
  return INGREDIENTS.filter((ing) => ing.categories.includes(categoryId));
}

export function ingredientConflictsWithProfile(
  ingredient: Ingredient,
  profileAllergens: Intolerance[],
): Intolerance[] {
  if (profileAllergens.length === 0) return [];
  const set = new Set(profileAllergens);
  return ingredient.allergens.filter((a) => set.has(a));
}
