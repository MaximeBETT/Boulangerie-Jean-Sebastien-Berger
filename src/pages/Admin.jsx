import { useState, useEffect } from 'react'
import { getProducts, addProduct, deleteProduct } from '../data/products'
import './Admin.css'

function Admin() {
  const [products, setProducts] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    category: 'Pains',
    image: '',
    description: ''
  })
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    setProducts(getProducts())
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleAdd = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.description.trim()) return

    const updatedProducts = addProduct({
      ...formData,
      image: formData.image || 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400'
    })
    setProducts(updatedProducts)
    setFormData({ name: '', category: 'Pains', image: '', description: '' })
    setShowForm(false)
    showSuccess('✅ Produit ajouté avec succès !')
  }

  const handleDelete = (id) => {
    const updatedProducts = deleteProduct(id)
    setProducts(updatedProducts)
    setDeleteConfirm(null)
    showSuccess('✅ Produit supprimé avec succès !')
  }

  const showSuccess = (message) => {
    setSuccessMessage(message)
    setTimeout(() => setSuccessMessage(''), 4000)
  }

  const categories = ['Pains', 'Viennoiseries', 'Pâtisseries', 'Snacking']

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>🛠️ Gestion des Produits</h1>
        <p>Ajoutez ou supprimez les produits affichés sur le site</p>
      </div>

      <div className="admin-container">
        {successMessage && (
          <div className="admin-success">{successMessage}</div>
        )}

        {/* Bouton Ajouter */}
        <div className="admin-actions">
          <button
            className="add-product-btn"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? '✕ Annuler' : '➕ Ajouter un nouveau produit'}
          </button>
        </div>

        {/* Formulaire d'ajout */}
        {showForm && (
          <div className="admin-form-card">
            <h2>Ajouter un produit</h2>
            <form onSubmit={handleAdd} className="admin-form">
              <div className="admin-field">
                <label htmlFor="name">Nom du produit *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Ex: Pain aux noix"
                />
              </div>

              <div className="admin-field">
                <label htmlFor="category">Catégorie *</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="admin-field">
                <label htmlFor="image">Lien de la photo</label>
                <input
                  type="url"
                  id="image"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://exemple.com/photo.jpg (optionnel)"
                />
                <small className="field-help">
                  Laissez vide pour utiliser une image par défaut
                </small>
              </div>

              <div className="admin-field">
                <label htmlFor="description">Description *</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="3"
                  placeholder="Décrivez le produit en quelques mots..."
                ></textarea>
              </div>

              <button type="submit" className="admin-submit-btn">
                ✅ Enregistrer le produit
              </button>
            </form>
          </div>
        )}

        {/* Liste des produits */}
        <div className="admin-products-list">
          <h2>Produits actuels ({products.length})</h2>

          {products.length === 0 ? (
            <p className="no-products-admin">Aucun produit. Cliquez sur "Ajouter" pour commencer.</p>
          ) : (
            <div className="admin-products-grid">
              {products.map(product => (
                <div key={product.id} className="admin-product-card">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="admin-product-image"
                  />
                  <div className="admin-product-info">
                    <h3>{product.name}</h3>
                    <span className="admin-category">{product.category}</span>
                    <p>{product.description}</p>
                  </div>

                  {deleteConfirm === product.id ? (
                    <div className="delete-confirm">
                      <p className="confirm-text">Êtes-vous sûr ?</p>
                      <div className="confirm-buttons">
                        <button
                          className="confirm-yes"
                          onClick={() => handleDelete(product.id)}
                        >
                          ✅ Oui, supprimer
                        </button>
                        <button
                          className="confirm-no"
                          onClick={() => setDeleteConfirm(null)}
                        >
                          ❌ Non, annuler
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      className="delete-btn"
                      onClick={() => setDeleteConfirm(product.id)}
                    >
                      🗑️ Supprimer
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Admin
