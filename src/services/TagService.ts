export const CUISINE_TAGS = [
  'Italian',
  'Mexican',
  'Chinese',
  'Japanese',
  'Indian',
  'Thai',
  'American',
  'French',
  'Mediterranean',
  'Korean',
  'Vietnamese',
  'Greek',
  'Spanish',
  'Middle Eastern',
  'Caribbean'
] as const

export const DIET_TAGS = [
  'Vegetarian',
  'Vegan',
  'Gluten-Free',
  'Dairy-Free',
  'Keto',
  'Low-Carb',
  'Paleo',
  'Nut-Free',
  'Halal',
  'Kosher'
] as const

export type CuisineTag = typeof CUISINE_TAGS[number]
export type DietTag = typeof DIET_TAGS[number]

export const TagService = {
  getCuisineTags(): string[] {
    return [...CUISINE_TAGS]
  },

  getDietTags(): string[] {
    return [...DIET_TAGS]
  },

  getAllTags(): { cuisine: string[], diet: string[] } {
    return {
      cuisine: this.getCuisineTags(),
      diet: this.getDietTags()
    }
  },

  validateCuisineTags(tags: string[]): string[] {
    return tags.filter(tag => CUISINE_TAGS.includes(tag as any))
  },

  validateDietTags(tags: string[]): string[] {
    return tags.filter(tag => DIET_TAGS.includes(tag as any))
  }
}