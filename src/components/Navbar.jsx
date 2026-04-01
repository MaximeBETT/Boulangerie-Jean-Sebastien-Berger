import { useState, useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AuthContext } from '../App'
import './Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { isAuthenticated, logout } = useContext(AuthContext)
  const location = useLocation()

  const toggleMenu = () => setMenuOpen(!menuOpen)
  const closeMenu = () => setMenuOpen(false)

  const isActive = (path) => location.pathname === path ? 'active' : ''

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-icon">🥖</span>
          <span className="logo-text">Boulangerie J-S Berger</span>
        </Link>

        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-label="Menu de navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li>
            <Link to="/" className={isActive('/')} onClick={closeMenu}>
              Accueil
            </Link>
          </li>
          <li>
            <Link to="/produits" className={isActive('/produits')} onClick={closeMenu}>
              Nos Produits
            </Link>
          </li>
          <li>
            <Link to="/contact" className={isActive('/contact')} onClick={closeMenu}>
              Contact
            </Link>
          </li>
          {isAuthenticated ? (
            <>
              <li>
                <Link to="/admin" className={isActive('/admin')} onClick={closeMenu}>
                  Administration
                </Link>
              </li>
              <li>
                <button className="nav-logout" onClick={() => { logout(); closeMenu(); }}>
                  Déconnexion
                </button>
              </li>
            </>
          ) : (
            <li>
              <Link to="/login" className={`nav-admin-link ${isActive('/login')}`} onClick={closeMenu}>
                Espace Admin
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
