import { useState, useEffect } from 'react'
import { PantryService } from '../services'
import { Ingredient } from '../types'
import '../styles/Pantry.css'

export function Pantry() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([])
  const [name, setName] = useState('')
  const [quantity, setQuantity] = useState('1')
  const [unit, setUnit] = useState('')

  useEffect(() => {
    setIngredients(PantryService.getAll())
  }, [])

  const handleAddIngredient = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    
    PantryService.add(name, parseFloat(quantity) || 1, unit.trim())
    setIngredients(PantryService.getAll())
    setName('')
    setQuantity('1')
    setUnit('')
  }

  const handleRemove = (id: string) => {
    PantryService.remove(id)
    setIngredients(PantryService.getAll())
  }

  const handleClear = () => {
    PantryService.clear()
    setIngredients([])
  }

  return (
    <div className="pantry">
      <div className="page-header">
        <h1 className="page-title">My Pantry 🥕</h1>
        {ingredients.length > 0 && (
          <button onClick={handleClear} className="btn btn-ghost btn-sm">
            Clear All
          </button>
        )}
      </div>

      <div className="add-ingredient-form card">
        <h2>Add Ingredient</h2>
        <form onSubmit={handleAddIngredient} className="add-form">
          <div className="form-row">
            <div className="input-group flex-2">
              <label htmlFor="name">Ingredient Name</label>
              <input
                id="name"
                type="text"
                className="input"
                placeholder="e.g., eggs, flour, tomatoes"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>
            <div className="input-group">
              <label htmlFor="quantity">Qty</label>
              <input
                id="quantity"
                type="number"
                className="input"
                min="0"
                step="0.5"
                value={quantity}
                onChange={e => setQuantity(e.target.value)}
              />
            </div>
            <div className="input-group">
              <label htmlFor="unit">Unit</label>
              <input
                id="unit"
                type="text"
                className="input"
                placeholder="e.g., cups, tbsp"
                value={unit}
                onChange={e => setUnit(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary add-btn">
              Add
            </button>
          </div>
        </form>
      </div>

      {ingredients.length === 0 ? (
        <div className="empty-state">
          <h3>Your pantry is empty</h3>
          <p>Add ingredients above to start building your inventory</p>
        </div>
      ) : (
        <div className="ingredients-list">
          <div className="grid grid-3">
            {ingredients.map(ingredient => (
              <div key={ingredient.id} className="ingredient-card card">
                <div className="ingredient-info">
                  <span className="ingredient-name">{ingredient.name}</span>
                  <span className="ingredient-qty">
                    {ingredient.quantity} {ingredient.unit}
                  </span>
                </div>
                <button 
                  onClick={() => handleRemove(ingredient.id)}
                  className="btn btn-icon btn-ghost"
                  aria-label="Remove ingredient"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}