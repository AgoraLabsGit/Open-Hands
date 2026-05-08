# Recipe App - MVP Specification

## 1. Project Overview

**Project Name:** PantryPal - Recipe App  
**Type:** Web Application  
**Core Functionality:** A recipe management app where users maintain an ingredient inventory, create/organize recipes, tag them by cuisine/diet, and discover recipes they can make with available ingredients.  
**Target Users:** Home cooks who want to reduce food waste and discover meals from what they already have.

---

## 2. MVP Feature Scope

### 2.1 Ingredient Inventory
- Add ingredients with name and quantity
- Remove ingredients
- View all available ingredients
- Clear all ingredients

### 2.2 Recipe Creation
- Create recipes with title, description, ingredients list, instructions, and servings
- Edit existing recipes
- Delete recipes
- View recipe details

### 2.3 Recipe Tagging
- Tag recipes by cuisine type (e.g., Italian, Mexican, Asian, American, etc.)
- Tag recipes by diet type (e.g., Vegetarian, Vegan, Gluten-Free, Keto, etc.)
- Filter recipes by tags
- Multiple tags per recipe

### 2.4 Recipe Matching
- Find recipes where ALL required ingredients are in user's inventory
- Show match percentage
- Highlight missing ingredients for partial matches

---

## 3. Architecture

### 3.1 Areas (Pages/Routes)

| Area | Route | Description |
|------|-------|-------------|
| Home/Dashboard | `/` | Overview with quick stats and matching recipes |
| My Pantry | `/pantry` | Ingredient inventory management |
| Recipes | `/recipes` | Recipe list with filtering |
| Recipe Detail | `/recipes/:id` | Single recipe view |
| Create Recipe | `/recipes/new` | New recipe form |
| Edit Recipe | `/recipes/:id/edit` | Edit recipe form |

### 3.2 Services

| Service | Responsibility |
|---------|----------------|
| `PantryService` | CRUD operations for ingredient inventory |
| `RecipeService` | CRUD operations for recipes |
| `TagService` | Manage and retrieve tags |
| `MatchingService` | Match recipes to available ingredients |

### 3.3 Data Models

**Ingredient:**
```typescript
{
  id: string
  name: string
  quantity: number
  unit: string
}
```

**Recipe:**
```typescript
{
  id: string
  title: string
  description: string
  ingredients: RecipeIngredient[]
  instructions: string
  servings: number
  cuisineTags: string[]
  dietTags: string[]
  createdAt: Date
}
```

**RecipeIngredient:**
```typescript
{
  name: string
  quantity: number
  unit: string
}
```

---

## 4. UI/UX Guidelines

- Clean, modern interface with recipe-focused aesthetics
- Card-based recipe display
- Simple forms for data entry
- Clear visual feedback for ingredient matching
- Responsive design for mobile/desktop

---

## 5. Build Tasks (Priority Order)

### Phase 1: Foundation
- [ ] Set up React project with routing
- [ ] Create data models and TypeScript interfaces
- [ ] Implement in-memory data storage (localStorage for persistence)

### Phase 2: Ingredient Inventory
- [ ] Build pantry page with ingredient list
- [ ] Add ingredient form
- [ ] Remove ingredient functionality

### Phase 3: Recipe Management
- [ ] Build recipes list page
- [ ] Create recipe form
- [ ] Recipe detail page
- [ ] Edit/Delete recipe functionality

### Phase 4: Tagging & Filtering
- [ ] Implement tag selection in recipe form
- [ ] Filter recipes by tags

### Phase 5: Recipe Matching
- [ ] Implement matching algorithm
- [ ] Show matching recipes on dashboard
- [ ] Display match status on recipe cards

### Phase 6: Polish
- [ ] Add styling and responsive design
- [ ] LocalStorage persistence for all data

---

## 6. Technical Stack

- **Framework:** React with TypeScript
- **Routing:** React Router
- **Styling:** CSS Modules or styled-components
- **Storage:** localStorage for MVP (no backend)
- **Build Tool:** Vite

---

## 7. Out of Scope (Post-MVP)

- User authentication
- Share recipes publicly
- Meal planning
- Shopping list generation
- Recipe images uploads
- Social features
- Server-side storage