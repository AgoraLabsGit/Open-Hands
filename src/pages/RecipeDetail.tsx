import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { RecipeService, MatchingService } from '../services'
import '../styles/RecipeDetail.css'

export function RecipeDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [recipe, setRecipe] = useState(RecipeService.getById(id || ''))
  const [match, setMatch] = useState(MatchingService.calculateMatch(recipe!))

  useEffect(() => {
    if (id) {
      const recipeData = RecipeService.getById(id)
      if (recipeData) {
        setRecipe(recipeData)
        setMatch(MatchingService.calculateMatch(recipeData))
      }
    }
  }, [id])

  if (!recipe) {
    return (
      <div className="recipe-detail">
        <div className="empty-state">
          <h3>Recipe not found</h3>
          <Link to="/recipes" className="btn btn-primary mt-2">
            Back to Recipes
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="recipe-detail">
      <div className="page-header">
        <button onClick={() => navigate(-1)} className="btn btn-ghost">
          ← Back
        </button>
        <div className="header-actions">
          <Link to={`/recipes/${id}/edit`} className="btn btn-outline">
            Edit
          </Link>
          <button 
            onClick={() => {
              if (confirm('Delete this recipe?')) {
                RecipeService.delete(id!)
                navigate('/recipes')
              }
            }}
            className="btn btn-ghost"
          >
            Delete
          </button>
        </div>
      </div>

      <div className="recipe-detail-card card">
        <div className="recipe-header-section">
          <h1 className="recipe-title">{recipe.title}</h1>
          <div className={`match-indicator ${match.matchPercentage === 100 ? 'perfect' : match.matchPercentage >= 50 ? 'partial' : 'low'}`}>
            {match.matchPercentage}% match
          </div>
        </div>

        {recipe.description && (
          <p className="recipe-description">{recipe.description}</p>
        )}

        <div className="recipe-meta">
          <span>🥄 {recipe.servings} servings</span>
          <span>📅 {new Date(recipe.createdAt).toLocaleDateString()}</span>
        </div>

        <div className="recipe-tags">
          {recipe.cuisineTags.map(tag => (
            <span key={tag} className="tag tag-cuisine">{tag}</span>
          ))}
          {recipe.dietTags.map(tag => (
            <span key={tag} className="tag tag-diet">{tag}</span>
          ))}
        </div>

        <div className="recipe-content">
          <div className="ingredients-section">
            <h2>Ingredients</h2>
            <ul className="ingredients-list">
              {recipe.ingredients.map((ingredient, index) => {
                const pantryNames = MatchingService.getPantryIngredients().map(p => 
                  MatchingService.normalizeIngredientName(p.name)
                )
                const inPantry = pantryNames.includes(MatchingService.normalizeIngredientName(ingredient.name))
                
                return (
                  <li key={index} className={inPantry ? 'in-pantry' : 'missing'}>
                    <span className="ingredient-name">{ingredient.name}</span>
                    <span className="ingredient-qty">
                      {ingredient.quantity} {ingredient.unit}
                    </span>
                    {inPantry && <span className="check">✓</span>}
                  </li>
                )
              })}
            </ul>
            
            {match.missingIngredients.length > 0 && (
              <div className="missing-alert">
                <p>Missing ingredients: {match.missingIngredients.join(', ')}</p>
              </div>
            )}
          </div>

          <div className="instructions-section">
            <h2>Instructions</h2>
            <div className="instructions-text">
              {recipe.instructions || <em>No instructions provided</em>}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}