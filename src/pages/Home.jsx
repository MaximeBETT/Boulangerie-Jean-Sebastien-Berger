import { useState } from 'react'
import './Home.css'

function Home() {
  const [currentImage, setCurrentImage] = useState(0)

  const bakeryImages = [
    {
      url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800',
      alt: 'Intérieur de la boulangerie'
    },
    {
      url: 'https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=800',
      alt: 'Nos pains artisanaux'
    }
  ]

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % bakeryImages.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + bakeryImages.length) % bakeryImages.length)
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay">
          <h1>Boulangerie Jean-Sébastien Berger</h1>
          <p className="hero-subtitle">Artisan boulanger - Le goût de la tradition</p>
          <a href="#presentation" className="hero-cta">Découvrir notre histoire</a>
        </div>
      </section>

      {/* Présentation */}
      <section id="presentation" className="section presentation">
        <div className="container">
          <h2 className="section-title">Notre Histoire</h2>
          <div className="presentation-content">
            <div className="presentation-text">
              <p>
                Bienvenue à la <strong>Boulangerie Jean-Sébastien Berger</strong>, un lieu où la passion 
                du pain se transmet de génération en génération. Fondée il y a plus de 30 ans, 
                notre boulangerie est devenue un incontournable du quartier.
              </p>
              <p>
                Jean-Sébastien Berger, artisan boulanger passionné, perpétue les traditions 
                de la boulangerie française tout en y apportant sa touche personnelle. Chaque matin, 
                dès 4 heures, il façonne avec amour des pains, viennoiseries et pâtisseries 
                à partir d'ingrédients soigneusement sélectionnés.
              </p>
              <p>
                Notre engagement : vous offrir chaque jour des produits frais, faits maison, 
                avec des farines de qualité et un savoir-faire authentique. Chez nous, 
                le respect de la tradition et la qualité des ingrédients sont au cœur de 
                chaque création.
              </p>
            </div>
            <div className="presentation-values">
              <div className="value-card">
                <span className="value-icon">🌾</span>
                <h3>Ingrédients de qualité</h3>
                <p>Farines sélectionnées et produits frais du terroir</p>
              </div>
              <div className="value-card">
                <span className="value-icon">👨‍🍳</span>
                <h3>Savoir-faire artisanal</h3>
                <p>Plus de 30 ans d'expérience et de passion</p>
              </div>
              <div className="value-card">
                <span className="value-icon">❤️</span>
                <h3>Fait avec amour</h3>
                <p>Chaque produit est préparé à la main chaque jour</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galerie Photos */}
      <section className="section gallery-section">
        <div className="container">
          <h2 className="section-title">Notre Boulangerie</h2>
          <div className="gallery">
            <button className="gallery-btn prev" onClick={prevImage} aria-label="Photo précédente">
              ‹
            </button>
            <div className="gallery-image-container">
              <img
                src={bakeryImages[currentImage].url}
                alt={bakeryImages[currentImage].alt}
                className="gallery-image"
              />
              <p className="gallery-caption">{bakeryImages[currentImage].alt}</p>
            </div>
            <button className="gallery-btn next" onClick={nextImage} aria-label="Photo suivante">
              ›
            </button>
          </div>
          <div className="gallery-dots">
            {bakeryImages.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentImage ? 'active' : ''}`}
                onClick={() => setCurrentImage(index)}
                aria-label={`Photo ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Horaires */}
      <section className="section hours-section">
        <div className="container">
          <h2 className="section-title">Horaires d'ouverture</h2>
          <div className="hours-card">
            <div className="hours-grid">
              <div className="hours-row">
                <span className="day">Lundi</span>
                <span className="time">6h30 - 19h30</span>
              </div>
              <div className="hours-row">
                <span className="day">Mardi</span>
                <span className="time">6h30 - 19h30</span>
              </div>
              <div className="hours-row closed">
                <span className="day">Mercredi</span>
                <span className="time">Fermé</span>
              </div>
              <div className="hours-row">
                <span className="day">Jeudi</span>
                <span className="time">6h30 - 19h30</span>
              </div>
              <div className="hours-row">
                <span className="day">Vendredi</span>
                <span className="time">6h30 - 19h30</span>
              </div>
              <div className="hours-row">
                <span className="day">Samedi</span>
                <span className="time">6h30 - 19h30</span>
              </div>
              <div className="hours-row">
                <span className="day">Dimanche</span>
                <span className="time">7h00 - 13h00</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Localisation */}
      <section className="section location-section">
        <div className="container">
          <h2 className="section-title">Nous trouver</h2>
          <div className="location-content">
            <div className="location-info">
              <div className="location-detail">
                <span className="location-icon">📍</span>
                <div>
                  <h3>Adresse</h3>
                  <p>12 Rue de la Paix</p>
                  <p>75001 Paris</p>
                </div>
              </div>
              <div className="location-detail">
                <span className="location-icon">📞</span>
                <div>
                  <h3>Téléphone</h3>
                  <p>01 23 45 67 89</p>
                </div>
              </div>
              <div className="location-detail">
                <span className="location-icon">🚇</span>
                <div>
                  <h3>Accès</h3>
                  <p>Métro Opéra (lignes 3, 7, 8)</p>
                  <p>Bus 21, 27, 95</p>
                </div>
              </div>
            </div>
            <div className="map-container">
              <iframe
                title="Localisation Boulangerie Jean-Sébastien Berger"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.8!2d2.3308!3d48.8698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e3a5a5a5a5a%3A0x5a5a5a5a5a5a5a5a!2sRue%20de%20la%20Paix%2C%2075002%20Paris!5e0!3m2!1sfr!2sfr!4v1234567890"
                width="100%"
                height="350"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
