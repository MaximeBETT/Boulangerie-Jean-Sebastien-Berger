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
        <h1>Contactez-nous</h1>
        <p>Une question, une commande spéciale ? N'hésitez pas à nous écrire !</p>
      </div>

      <div className="container contact-container">
        <div className="contact-grid">
          {/* Informations de contact */}
          <div className="contact-info">
            <h2>Nos Coordonnées</h2>
            
            <div className="info-card">
              <span className="info-icon">📍</span>
              <div>
                <h3>Adresse</h3>
                <p>12 Rue de la Paix</p>
                <p>75001 Paris</p>
              </div>
            </div>

            <div className="info-card">
              <span className="info-icon">📞</span>
              <div>
                <h3>Téléphone</h3>
                <p>01 23 45 67 89</p>
              </div>
            </div>

            <div className="info-card">
              <span className="info-icon">✉️</span>
              <div>
                <h3>Email</h3>
                <p>contact@boulangerie-berger.fr</p>
              </div>
            </div>

            <div className="info-card">
              <span className="info-icon">🕐</span>
              <div>
                <h3>Horaires</h3>
                <p>Lun-Sam : 6h30 - 19h30</p>
                <p>Dim : 7h00 - 13h00</p>
                <p className="closed-text">Fermé le mercredi</p>
              </div>
            </div>
          </div>

          {/* Formulaire */}
          <div className="contact-form-wrapper">
            <h2>Envoyez-nous un message</h2>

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
                    placeholder="01 23 45 67 89"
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
