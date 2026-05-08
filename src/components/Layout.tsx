import { NavLink } from 'react-router-dom'
import '../styles/Layout.css'

interface LayoutProps {
  children: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="layout">
      <header className="header">
        <div className="header-content">
          <NavLink to="/" className="logo">
            <span className="logo-icon">🍳</span>
            <span className="logo-text">PantryPal</span>
          </NavLink>
          <nav className="nav">
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/pantry" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              My Pantry
            </NavLink>
            <NavLink to="/recipes" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Recipes
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="main">
        <div className="container">
          {children}
        </div>
      </main>
    </div>
  )
}