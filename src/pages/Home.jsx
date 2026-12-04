import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Boulangerie artisanale · Lyon Croix-Rousse</p>
          <h1>Le goût des choses <em>bien faites.</em></h1>
          <p className="hero-subtitle">
            Boulangerie-pâtisserie au cœur de la Croix-Rousse, à Lyon.
          </p>
          <div className="hero-actions">
            <a href="#histoire" className="button button-dark">Découvrir la maison <span aria-hidden="true">↗</span></a>
            <Link to="/contact" className="text-link">Nous contacter <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hero-note">
            <span className="hero-note-mark" aria-hidden="true">“</span>
            <p>Façonné avec passion,<br />partagé avec vous.</p>
          </div>
        </div>
        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1400&auto=format&fit=crop&q=90"
            alt="Photo d’illustration de pains artisanaux"
          />
          <div className="hero-image-label">
            <span>BOULANGERIE · LYON</span>
            <strong>Le bon pain</strong>
          </div>
          <span className="hero-stamp" aria-hidden="true">Quartier<br /><strong>Croix-Rousse</strong></span>
        </div>
      </section>

      <div className="promise-strip" aria-label="Boulangerie-pâtisserie dans le quartier de la Croix-Rousse">
        <span>Boulangerie</span><i aria-hidden="true">✳</i>
        <span>Pâtisserie</span><i aria-hidden="true">✳</i>
        <span>La Croix-Rousse, Lyon</span>
      </div>

      <section id="histoire" className="section story-section">
        <div className="container story-grid">
          <div className="story-heading">
            <p className="eyebrow">Une adresse de quartier</p>
            <h2>Au cœur de la<br /><em>Croix-Rousse.</em></h2>
            <div className="story-photo">
              <img
                src="/images/boulangerie-jean-sebastien-berger.png"
                alt="Devanture de la Boulangerie Jean-Sébastien Berger, rue Jacques-Louis Hénon à Lyon"
                loading="lazy"
              />
              <span>La devanture de la boulangerie, à la Croix-Rousse.</span>
            </div>
          </div>
          <div className="story-copy">
            <p className="story-lead">
              Une boulangerie-pâtisserie de quartier, au cœur de la Croix-Rousse.
            </p>
            <p>
              Retrouvez la Boulangerie Jean-Sébastien Berger au 44 rue Jacques-Louis Hénon, dans le 4ᵉ arrondissement de Lyon.
            </p>
            <p>
              Les meringues sont la spécialité la plus souvent citée par les clients. La brioche à la praline et le sacristain figurent également parmi les gourmandises recommandées.
            </p>
            <Link to="/contact" className="text-link story-link">Passez nous voir <span aria-hidden="true">→</span></Link>
            <div className="story-stats">
              <div><strong>69004</strong><small>Lyon 4ᵉ arrondissement</small></div>
              <div><strong>Croix-Rousse</strong><small>Le quartier</small></div>
              <div><strong>Meringues</strong><small>La spécialité citée</small></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section specialties-section">
        <div className="container specialties-layout">
          <div className="specialties-heading">
            <p className="eyebrow">Les gourmandises de la maison</p>
            <h2>Quelques douceurs<br /><em>à ne pas manquer.</em></h2>
            <p>Les meringues sont la spécialité souvent citée par les habitués. À retrouver, selon les fournées, aux côtés des viennoiseries et pâtisseries maison.</p>
            <img
              className="specialties-photo"
              src="/images/gourmandises-jean-sebastien-berger.png"
              alt="Vitrine de la boulangerie avec des meringues, pâtisseries et viennoiseries"
              loading="lazy"
            />
          </div>
          <div className="specialty-list">
            <article className="specialty-item">
              <span>01</span>
              <div><h3>Meringues</h3><p>La spécialité de la maison, en plusieurs parfums.</p></div>
              <span className="specialty-star" aria-hidden="true">✳</span>
            </article>
            <article className="specialty-item">
              <span>02</span>
              <div><h3>Brioche à la praline</h3><p>Une douceur lyonnaise à savourer au fil des fournées.</p></div>
              <span className="specialty-star" aria-hidden="true">✳</span>
            </article>
            <article className="specialty-item">
              <span>03</span>
              <div><h3>Sacristain & gourmandises</h3><p>Viennoiseries et petits plaisirs préparés sur place.</p></div>
              <span className="specialty-star" aria-hidden="true">✳</span>
            </article>
            <div className="specialty-rating">
              <span className="rating-stars" aria-label="Note de 4,2 sur 5">★★★★☆</span>
              <p><strong>4,2 / 5</strong> · plus de 210 avis recensés en ligne</p>
            </div>
            <a className="text-link specialty-review-link" href="https://www.google.com/maps/search/?api=1&query=Boulangerie+Jean-S%C3%A9bastien+Berger+44+Rue+Jacques-Louis+H%C3%A9non+Lyon" target="_blank" rel="noreferrer">
              Lire les avis et préparer votre visite <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section visit-section">
        <div className="container">
          <div className="visit-heading">
            <div>
              <p className="eyebrow">Au cœur de la Croix-Rousse</p>
              <h2>À bientôt <em>chez nous.</em></h2>
            </div>
            <Link to="/contact" className="button button-outline">Nous trouver <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="visit-grid">
            <div className="visit-card hours-card">
              <p className="eyebrow">Nos horaires</p>
              <h3>Les fournées<br />commencent tôt.</h3>
              <div className="hours-grid">
                <div className="hours-row"><span>Lundi</span><strong>6h00 – 19h00</strong></div>
                <div className="hours-row"><span>Mardi</span><strong>6h00 – 20h00</strong></div>
                <div className="hours-row"><span>Mercredi</span><strong>6h00 – 20h00</strong></div>
                <div className="hours-row"><span>Jeudi</span><strong>6h00 – 20h00</strong></div>
                <div className="hours-row"><span>Vendredi</span><strong>6h00 – 20h00</strong></div>
                <div className="hours-row"><span>Samedi</span><strong>6h00 – 19h30</strong></div>
                <div className="hours-row closed"><span>Dimanche</span><strong>Fermé</strong></div>
              </div>
              <p className="hours-note">Horaires publiés à titre indicatif. Un appel permet de les confirmer.</p>
            </div>
            <div className="visit-map">
              <iframe
                title="Localisation de la boulangerie Jean-Sébastien Berger"
                src="https://maps.google.com/maps?q=44%20Rue%20Jacques-Louis%20H%C3%A9non%2C%2069004%20Lyon&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="map-address">
                <span className="map-pin" aria-hidden="true">↗</span>
                <div><small>VOTRE BOULANGERIE · CROIX-ROUSSE</small><strong>44 Rue Jacques-Louis Hénon, 69004 Lyon</strong></div>
                <a href="https://maps.google.com/?q=44+Rue+Jacques-Louis+H%C3%A9non,+69004+Lyon" target="_blank" rel="noreferrer" aria-label="Ouvrir l'itinéraire dans Google Maps">↗</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
