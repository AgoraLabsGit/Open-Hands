import { Recipe } from '../types'

const STORAGE_KEY = 'pantrypal_recipes'

const generateId = () => Math.random().toString(36).substring(2, 11)

export const RecipeService = {
  getAll(): Recipe[] {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  },

  save(recipes: Recipe[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes))
  },

  getById(id: string): Recipe | null {
    const recipes = this.getAll()
    return recipes.find(r => r.id === id) || null
  },

  create(data: Omit<Recipe, 'id' | 'createdAt'>): Recipe {
    const recipes = this.getAll()
    const newRecipe: Recipe = {
      ...data,
      id: generateId(),
      createdAt: new Date().toISOString()
    }
    recipes.push(newRecipe)
    this.save(recipes)
    return newRecipe
  },

  update(id: string, updates: Partial<Omit<Recipe, 'id' | 'createdAt'>>): Recipe | null {
    const recipes = this.getAll()
    const index = recipes.findIndex(r => r.id === id)
    if (index === -1) return null
    
    recipes[index] = { ...recipes[index], ...updates }
    this.save(recipes)
    return recipes[index]
  },

  delete(id: string): void {
    const recipes = this.getAll().filter(r => r.id !== id)
    this.save(recipes)
  },

  filterByTags(cuisineTags: string[], dietTags: string[]): Recipe[] {
    const recipes = this.getAll()
    return recipes.filter(recipe => {
      const matchesCuisine = cuisineTags.length === 0 || 
        cuisineTags.some(tag => recipe.cuisineTags.includes(tag))
      const matchesDiet = dietTags.length === 0 ||
        dietTags.every(tag => recipe.dietTags.includes(tag))
      return matchesCuisine && matchesDiet
    })
  }
}