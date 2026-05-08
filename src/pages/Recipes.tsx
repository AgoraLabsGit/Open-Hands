import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { RecipeService, TagService, MatchingService } from '../services'
import { Recipe, RecipeMatch } from '../types'
import '../styles/Recipes.css'

export function Recipes() {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [filteredRecipes, setFilteredRecipes] = useState<RecipeMatch[]>([])
  const [selectedCuisine, setSelectedCuisine] = useState<string>('')
  const [selectedDiet, setSelectedDiet] = useState<string>('')
  
  const cuisineTags = TagService.getCuisineTags()
  const dietTags = TagService.getDietTags()

  useEffect(() => {
    setRecipes(RecipeService.getAll())
  }, [])

  useEffect(() => {
    const recipeMatches = RecipeService.filterByTags(
      selectedCuisine ? [selectedCuisine] : [],
      selectedDiet ? [selectedDiet] : []
    ).map(recipe => MatchingService.calculateMatch(recipe))
    
    setFilteredRecipes(recipeMatches)
  }, [recipes, selectedCuisine, selectedDiet])

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this recipe?')) {
      RecipeService.delete(id)
      setRecipes(RecipeService.getAll())
    }
  }

  return (
    <div className="recipes">
      <div className="page-header">
        <h1 className="page-title">Recipes 📖</h1>
        <Link to="/recipes/new" className="btn btn-primary">
          + New Recipe
        </Link>
      </div>

      <div className="filters card">
        <div className="filter-group">
          <label>Cuisine</label>
          <select 
            value={selectedCuisine} 
            onChange={e => setSelectedCuisine(e.target.value)}
            className="input"
          >
            <option value="">All Cuisines</option>
            {cuisineTags.map(tag => (
              <option key={tag} value={tag}>{tag}</option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label>Diet</label>
          <select 
            value={selectedDiet} 
            onChange={e => setSelectedDiet(e.target.value)}
            className="input"
          >
            <option value="">All Diets</option>
            {dietTags.map(tag => (
              <option key={tag} value={tag}>{tag}</option>
            ))}
          </select>
        </div>
        {(selectedCuisine || selectedDiet) && (
          <button 
            onClick={() => {
              setSelectedCuisine('')
              setSelectedDiet('')
            }}
            className="btn btn-ghost btn-sm"
          >
            Clear Filters
          </button>
        )}
      </div>

      {filteredRecipes.length === 0 ? (
        <div className="empty-state">
          <h3>No recipes yet</h3>
          <p>Create your first recipe to get started</p>
          <Link to="/recipes/new" className="btn btn-primary mt-2">
            Create Recipe
          </Link>
        </div>
      ) : (
        <div className="recipes-list grid grid-2">
          {filteredRecipes.map(match => (
            <div key={match.recipe.id} className="recipe-card card">
              <Link to={`/recipes/${match.recipe.id}`} className="recipe-link">
                <div className="recipe-header">
                  <h3 className="recipe-title">{match.recipe.title}</h3>
                  <div className={`match-indicator ${match.matchPercentage === 100 ? 'perfect' : match.matchPercentage >= 50 ? 'partial' : 'low'}`}>
                    {match.matchPercentage}%
                  </div>
                </div>
                <p className="recipe-description">{match.recipe.description}</p>
                <div className="recipe-tags">
                  {match.recipe.cuisineTags.slice(0, 2).map(tag => (
                    <span key={tag} className="tag tag-cuisine">{tag}</span>
                  ))}
                  {match.recipe.dietTags.slice(0, 2).map(tag => (
                    <span key={tag} className="tag tag-diet">{tag}</span>
                  ))}
                </div>
                <div className="recipe-meta">
                  <span>🥄 {match.recipe.servings} servings</span>
                  <span>🥕 {match.recipe.ingredients.length} ingredients</span>
                </div>
              </Link>
              <div className="recipe-actions">
                <Link to={`/recipes/${match.recipe.id}/edit`} className="btn btn-ghost btn-sm">
                  Edit
                </Link>
                <button 
                  onClick={() => handleDelete(match.recipe.id)}
                  className="btn btn-ghost btn-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}