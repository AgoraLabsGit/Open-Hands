export interface Ingredient {
  id: string
  name: string
  quantity: number
  unit: string
}

export interface RecipeIngredient {
  name: string
  quantity: number
  unit: string
}

export interface Recipe {
  id: string
  title: string
  description: string
  ingredients: RecipeIngredient[]
  instructions: string
  servings: number
  cuisineTags: string[]
  dietTags: string[]
  createdAt: string
}

export interface RecipeMatch {
  recipe: Recipe
  matchPercentage: number
  missingIngredients: string[]
}