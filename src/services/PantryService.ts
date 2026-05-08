import { Ingredient } from '../types'

const STORAGE_KEY = 'pantrypal_pantry'

const generateId = () => Math.random().toString(36).substring(2, 11)

export const PantryService = {
  getAll(): Ingredient[] {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  },

  save(ingredients: Ingredient[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ingredients))
  },

  add(name: string, quantity: number, unit: string): Ingredient {
    const ingredients = this.getAll()
    const newIngredient: Ingredient = {
      id: generateId(),
      name: name.toLowerCase().trim(),
      quantity,
      unit
    }
    ingredients.push(newIngredient)
    this.save(ingredients)
    return newIngredient
  },

  remove(id: string): void {
    const ingredients = this.getAll().filter(i => i.id !== id)
    this.save(ingredients)
  },

  update(id: string, updates: Partial<Omit<Ingredient, 'id'>>): Ingredient | null {
    const ingredients = this.getAll()
    const index = ingredients.findIndex(i => i.id === id)
    if (index === -1) return null
    
    ingredients[index] = { ...ingredients[index], ...updates }
    this.save(ingredients)
    return ingredients[index]
  },

  clear(): void {
    localStorage.removeItem(STORAGE_KEY)
  },

  exists(name: string): boolean {
    const ingredients = this.getAll()
    return ingredients.some(i => i.name.toLowerCase() === name.toLowerCase())
  }
}