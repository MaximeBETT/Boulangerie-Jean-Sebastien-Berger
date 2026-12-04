import { useState } from 'react'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [status, setStatus] = useState(null) // 'success' | 'error' | null
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulation d'envoi (en production, connecter à un service d'email)
    setTimeout(() => {
      setStatus('success')
      setIsSubmitting(false)
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })

      // Réinitialiser le statut après 5 secondes
      setTimeout(() => setStatus(null), 5000)
    }, 1500)
  }

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <p className="eyebrow">On est tout près</p>
        <h1>Un mot, une question ?<br /><em>Écrivez-nous.</em></h1>
        <p>Une commande spéciale ou simplement envie de nous dire bonjour ?</p>
      </div>

      <div className="container contact-container">
        <div className="contact-grid">
          {/* Informations de contact */}
          <div className="contact-info">
            <p className="eyebrow">La maison Berger</p>
            <h2>Venez nous<br />rencontrer.</h2>
            
            <div className="info-card">
              <span className="info-icon" aria-hidden="true">01</span>
              <div>
                <h3>Adresse</h3>
                <p>44 Rue Jacques-Louis Hénon</p>
                <p><a href="https://maps.google.com/?q=44+Rue+Jacques-Louis+H%C3%A9non,+69004+Lyon" target="_blank" rel="noreferrer">69004 Lyon · Croix-Rousse ↗</a></p>
              </div>
            </div>

            <div className="info-card">
              <span className="info-icon" aria-hidden="true">02</span>
              <div>
                <h3>Téléphone</h3>
                <p><a href="tel:+33472009455">04 72 00 94 55</a></p>
              </div>
            </div>

            <div className="info-card">
              <span className="info-icon" aria-hidden="true">03</span>
              <div>
                <h3>Horaires</h3>
                <p>Lun : 6h00 - 19h00</p>
                <p>Mar-Ven : 6h00 - 20h00</p>
                <p>Sam : 6h00 - 19h30 · Dim : fermé</p>
                <p className="closed-text">Horaires indicatifs, appelez avant votre visite.</p>
              </div>
            </div>
          </div>

          {/* Formulaire */}
          <div className="contact-form-wrapper">
            <p className="eyebrow">À votre écoute</p>
            <h2>Parlons de votre projet.</h2>

            {status === 'success' && (
              <div className="alert alert-success">
                ✅ Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.
              </div>
            )}

            {status === 'error' && (
              <div className="alert alert-error">
                ❌ Une erreur est survenue. Veuillez réessayer ultérieurement.
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Nom complet *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Votre nom"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Téléphone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="04 72 00 94 55"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Sujet *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Choisir un sujet</option>
                    <option value="information">Demande d'information</option>
                    <option value="commande">Commande spéciale</option>
                    <option value="evenement">Événement / Traiteur</option>
                    <option value="reclamation">Réclamation</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Écrivez votre message ici..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
