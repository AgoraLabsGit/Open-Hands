import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { RecipeService, TagService } from '../services'
import { RecipeIngredient } from '../types'
import '../styles/RecipeForm.css'

export function RecipeForm() {
  const { id } = useParams<{ id?: string }>()
  const navigate = useNavigate()
  const isEditing = Boolean(id)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [servings, setServings] = useState(4)
  const [instructions, setInstructions] = useState('')
  const [ingredients, setIngredients] = useState<RecipeIngredient[]>([{ name: '', quantity: 1, unit: '' }])
  const [cuisineTags, setCuisineTags] = useState<string[]>([])
  const [dietTags, setDietTags] = useState<string[]>([])
  
  const allCuisineTags = TagService.getCuisineTags()
  const allDietTags = TagService.getDietTags()

  useEffect(() => {
    if (id) {
      const recipe = RecipeService.getById(id)
      if (recipe) {
        setTitle(recipe.title)
        setDescription(recipe.description)
        setServings(recipe.servings)
        setInstructions(recipe.instructions)
        setIngredients(recipe.ingredients.length > 0 ? recipe.ingredients : [{ name: '', quantity: 1, unit: '' }])
        setCuisineTags(recipe.cuisineTags)
        setDietTags(recipe.dietTags)
      }
    }
  }, [id])

  const handleIngredientChange = (index: number, field: keyof RecipeIngredient, value: string | number) => {
    const updated = [...ingredients]
    updated[index] = { ...updated[index], [field]: value }
    setIngredients(updated)
  }

  const handleAddIngredient = () => {
    setIngredients([...ingredients, { name: '', quantity: 1, unit: '' }])
  }

  const handleRemoveIngredient = (index: number) => {
    if (ingredients.length > 1) {
      setIngredients(ingredients.filter((_, i) => i !== index))
    }
  }

  const handleTagToggle = (tag: string, type: 'cuisine' | 'diet') => {
    if (type === 'cuisine') {
      setCuisineTags(prev => 
        prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
      )
    } else {
      setDietTags(prev => 
        prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
      )
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!title.trim()) return
    
    const validIngredients = ingredients.filter(i => i.name.trim())
    
    const recipeData = {
      title: title.trim(),
      description: description.trim(),
      ingredients: validIngredients,
      instructions: instructions.trim(),
      servings,
      cuisineTags,
      dietTags
    }

    if (isEditing && id) {
      RecipeService.update(id, recipeData)
    } else {
      RecipeService.create(recipeData)
    }

    navigate('/recipes')
  }

  return (
    <div className="recipe-form-page">
      <div className="page-header">
        <h1 className="page-title">{isEditing ? 'Edit Recipe' : 'Create Recipe'} ✏️</h1>
      </div>

      <form onSubmit={handleSubmit} className="recipe-form card">
        <div className="form-section">
          <h2>Basic Info</h2>
          <div className="input-group">
            <label htmlFor="title">Recipe Title *</label>
            <input
              id="title"
              type="text"
              className="input"
              placeholder="e.g., Classic Spaghetti Carbonara"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="description">Short Description</label>
            <textarea
              id="description"
              className="input textarea"
              placeholder="A brief description of your recipe"
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={2}
            />
          </div>
          <div className="input-group">
            <label htmlFor="servings">Servings</label>
            <input
              id="servings"
              type="number"
              className="input"
              min="1"
              value={servings}
              onChange={e => setServings(parseInt(e.target.value) || 1)}
            />
          </div>
        </div>

        <div className="form-section">
          <h2>Ingredients</h2>
          <div className="ingredients-form">
            {ingredients.map((ingredient, index) => (
              <div key={index} className="ingredient-row">
                <div className="input-group flex-2">
                  <input
                    type="text"
                    className="input"
                    placeholder="Ingredient name"
                    value={ingredient.name}
                    onChange={e => handleIngredientChange(index, 'name', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <input
                    type="number"
                    className="input"
                    min="0"
                    step="0.5"
                    placeholder="Qty"
                    value={ingredient.quantity}
                    onChange={e => handleIngredientChange(index, 'quantity', parseFloat(e.target.value) || 0)}
                  />
                </div>
                <div className="input-group">
                  <input
                    type="text"
                    className="input"
                    placeholder="Unit"
                    value={ingredient.unit}
                    onChange={e => handleIngredientChange(index, 'unit', e.target.value)}
                  />
                </div>
                <button 
                  type="button"
                  onClick={() => handleRemoveIngredient(index)}
                  className="btn btn-icon btn-ghost"
                  disabled={ingredients.length <= 1}
                >
                  ✕
                </button>
              </div>
            ))}
            <button 
              type="button"
              onClick={handleAddIngredient}
              className="btn btn-outline btn-sm"
            >
              + Add Ingredient
            </button>
          </div>
        </div>

        <div className="form-section">
          <h2>Instructions</h2>
          <div className="input-group">
            <textarea
              className="input textarea"
              placeholder="Step-by-step instructions..."
              value={instructions}
              onChange={e => setInstructions(e.target.value)}
              rows={6}
            />
          </div>
        </div>

        <div className="form-section">
          <h2>Tags</h2>
          <div className="tags-section">
            <div className="tag-group">
              <label>Cuisine Type</label>
              <div className="tag-options">
                {allCuisineTags.map(tag => (
                  <button
                    key={tag}
                    type="button"
                    className={`tag-btn ${cuisineTags.includes(tag) ? 'active' : ''}`}
                    onClick={() => handleTagToggle(tag, 'cuisine')}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
            <div className="tag-group">
              <label>Diet Type</label>
              <div className="tag-options">
                {allDietTags.map(tag => (
                  <button
                    key={tag}
                    type="button"
                    className={`tag-btn ${dietTags.includes(tag) ? 'active' : ''}`}
                    onClick={() => handleTagToggle(tag, 'diet')}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button 
            type="button"
            onClick={() => navigate(-1)}
            className="btn btn-ghost"
          >
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {isEditing ? 'Save Changes' : 'Create Recipe'}
          </button>
        </div>
      </form>
    </div>
  )
}