import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>🥖 Boulangerie J-S Berger</h3>
          <p>Artisan boulanger depuis des générations. Des produits frais et faits maison chaque jour.</p>
        </div>

        <div className="footer-section">
          <h3>Navigation</h3>
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/produits">Nos Produits</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Horaires</h3>
          <p>Lundi - Samedi : 6h30 - 19h30</p>
          <p>Dimanche : 7h00 - 13h00</p>
          <p className="footer-closed">Fermé le mercredi</p>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>📍 12 Rue de la Paix, 75001 Paris</p>
          <p>📞 01 23 45 67 89</p>
          <p>✉️ contact@boulangerie-berger.fr</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Boulangerie Jean-Sébastien Berger. Tous droits réservés.</p>
      </div>
    </footer>
  )
}

export default Footer
