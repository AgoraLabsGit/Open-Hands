import { Recipe, RecipeMatch, Ingredient } from '../types'
import { PantryService } from './PantryService'
import { RecipeService } from './RecipeService'

export const MatchingService = {
  normalizeIngredientName(name: string): string {
    return name.toLowerCase().trim()
  },

  getPantryIngredients(): Ingredient[] {
    return PantryService.getAll()
  },

  calculateMatch(recipe: Recipe): RecipeMatch {
    const pantry = this.getPantryIngredients()
    const pantryNames = new Set(pantry.map(p => this.normalizeIngredientName(p.name)))
    
    const recipeIngredients = recipe.ingredients.map(i => i.name)
    const matchedIngredients: string[] = []
    const missingIngredients: string[] = []

    for (const ingredient of recipeIngredients) {
      const normalized = this.normalizeIngredientName(ingredient)
      if (pantryNames.has(normalized)) {
        matchedIngredients.push(ingredient)
      } else {
        missingIngredients.push(ingredient)
      }
    }

    const totalIngredients = recipeIngredients.length
    const matchPercentage = totalIngredients > 0 
      ? Math.round((matchedIngredients.length / totalIngredients) * 100) 
      : 0

    return {
      recipe,
      matchPercentage,
      missingIngredients
    }
  },

  findMatchingRecipes(): RecipeMatch[] {
    const recipes = RecipeService.getAll()
    const matches = recipes.map(recipe => this.calculateMatch(recipe))
    
    // Sort by match percentage descending
    return matches.sort((a, b) => b.matchPercentage - a.matchPercentage)
  },

  findPerfectMatches(): RecipeMatch[] {
    return this.findMatchingRecipes().filter(m => m.matchPercentage === 100)
  },

  findPartialMatches(minPercentage: number = 50): RecipeMatch[] {
    return this.findMatchingRecipes().filter(m => m.matchPercentage >= minPercentage && m.matchPercentage < 100)
  }
}