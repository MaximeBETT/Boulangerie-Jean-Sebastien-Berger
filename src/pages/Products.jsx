import { useState, useEffect } from 'react'
import { getProducts, getCategories } from '../data/products'
import './Products.css'

function Products() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState('Tous')

  useEffect(() => {
    setProducts(getProducts())
    setCategories(getCategories())
  }, [])

  const filteredProducts = activeCategory === 'Tous'
    ? products
    : products.filter(p => p.category === activeCategory)

  return (
    <div className="products-page">
      <div className="products-hero">
        <h1>Nos Produits</h1>
        <p>Découvrez notre sélection de pains, viennoiseries et pâtisseries artisanales</p>
      </div>

      <div className="container products-container">
        {/* Filtres par catégorie */}
        <div className="category-filters">
          <button
            className={`filter-btn ${activeCategory === 'Tous' ? 'active' : ''}`}
            onClick={() => setActiveCategory('Tous')}
          >
            Tous
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grille de produits */}
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image-wrapper">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                  loading="lazy"
                />
                <span className="product-category-badge">{product.category}</span>
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="no-products">Aucun produit dans cette catégorie pour le moment.</p>
        )}
      </div>
    </div>
  )
}

export default Products
