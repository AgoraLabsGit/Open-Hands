import { Link } from 'react-router-dom'
import { MatchingService, PantryService, RecipeService } from '../services'
import '../styles/Home.css'

export function Home() {
  const pantryCount = PantryService.getAll().length
  const recipeCount = RecipeService.getAll().length
  const perfectMatches = MatchingService.findPerfectMatches()
  const partialMatches = MatchingService.findPartialMatches()

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            What's cooking <span className="highlight">today</span>? 🍳
          </h1>
          <p className="hero-subtitle">
            Find delicious recipes with ingredients you already have at home
          </p>
        </div>
      </section>

      <section className="stats">
        <div className="stat-card">
          <div className="stat-icon">🥕</div>
          <div className="stat-info">
            <span className="stat-value">{pantryCount}</span>
            <span className="stat-label">Ingredients in Pantry</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📖</div>
          <div className="stat-info">
            <span className="stat-value">{recipeCount}</span>
            <span className="stat-label">Recipes Created</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✨</div>
          <div className="stat-info">
            <span className="stat-value">{perfectMatches.length}</span>
            <span className="stat-label">Perfect Matches</span>
          </div>
        </div>
      </section>

      <section className="quick-actions">
        <div className="action-card">
          <Link to="/pantry" className="action-link">
            <div className="action-icon">🥕</div>
            <h3>Add to Pantry</h3>
            <p>Add ingredients you have at home</p>
          </Link>
        </div>
        <div className="action-card">
          <Link to="/recipes/new" className="action-link">
            <div className="action-icon">✏️</div>
            <h3>Create Recipe</h3>
            <p>Add a new recipe to your collection</p>
          </Link>
        </div>
      </section>

      {perfectMatches.length > 0 && (
        <section className="matches-section">
          <h2 className="section-title">✨ Recipes You Can Make Now!</h2>
          <div className="matches-list">
            {perfectMatches.slice(0, 3).map(match => (
              <Link to={`/recipes/${match.recipe.id}`} key={match.recipe.id} className="match-card perfect">
                <div className="match-info">
                  <h3>{match.recipe.title}</h3>
                  <div className="match-tags">
                    {match.recipe.cuisineTags.slice(0, 2).map(tag => (
                      <span key={tag} className="tag tag-cuisine">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="match-badge">
                  <span className="badge perfect-badge">Ready!</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {partialMatches.length > 0 && (
        <section className="matches-section">
          <h2 className="section-title">🔍 Almost There!</h2>
          <p className="section-subtitle">You have most ingredients for these recipes</p>
          <div className="matches-list">
            {partialMatches.slice(0, 3).map(match => (
              <Link to={`/recipes/${match.recipe.id}`} key={match.recipe.id} className="match-card partial">
                <div className="match-info">
                  <h3>{match.recipe.title}</h3>
                  <p className="missing-label">
                    Missing: {match.missingIngredients.join(', ')}
                  </p>
                </div>
                <div className="match-badge">
                  <span className="badge partial-badge">{match.matchPercentage}%</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {pantryCount === 0 && recipeCount === 0 && (
        <section className="get-started">
          <div className="get-started-card">
            <h2>🚀 Let's Get Started!</h2>
            <p>Start by adding ingredients to your pantry, then create or browse recipes</p>
            <div className="get-started-actions">
              <Link to="/pantry" className="btn btn-primary">
                Add Pantry Items
              </Link>
              <Link to="/recipes/new" className="btn btn-outline">
                Create a Recipe
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}