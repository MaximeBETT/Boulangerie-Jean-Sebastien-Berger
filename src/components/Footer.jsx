import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <Link to="/" className="footer-brand">
            <span className="footer-brand-mark" aria-hidden="true">B</span>
            <span>Jean-Sébastien Berger<small>BOULANGER · ARTISAN</small></span>
          </Link>
          <p>Boulangerie-pâtisserie au cœur du quartier de la Croix-Rousse, à Lyon.</p>
        </div>

        <div className="footer-section">
          <h3>Navigation</h3>
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Horaires</h3>
          <p>Lun. : 6h00 - 19h00</p>
          <p>Mar. - ven. : 6h00 - 20h00</p>
          <p>Sam. : 6h00 - 19h30 · dim. fermé</p>
          <p className="footer-closed">Horaires à confirmer par téléphone</p>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>44 Rue Jacques-Louis Hénon</p>
          <p>69004 Lyon · Croix-Rousse</p>
          <p><a href="tel:+33472009455">04 72 00 94 55</a></p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Boulangerie Jean-Sébastien Berger. Tous droits réservés.</p>
      </div>
    </footer>
  )
}

export default Footer
