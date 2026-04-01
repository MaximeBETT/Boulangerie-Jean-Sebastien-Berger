// Données initiales des produits
const defaultProducts = [
  {
    id: 1,
    name: 'Baguette Tradition',
    category: 'Pains',
    image: 'https://images.unsplash.com/photo-1549931319-a545753467c8?w=400',
    description: 'Notre baguette tradition, croustillante à souhait, préparée avec une farine de qualité supérieure.'
  },
  {
    id: 2,
    name: 'Pain de Campagne',
    category: 'Pains',
    image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=400',
    description: 'Un pain rustique au goût authentique, idéal pour accompagner vos repas.'
  },
  {
    id: 3,
    name: 'Pain Complet',
    category: 'Pains',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
    description: 'Pain complet riche en fibres, pour un petit-déjeuner sain et équilibré.'
  },
  {
    id: 4,
    name: 'Croissant au Beurre',
    category: 'Viennoiseries',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400',
    description: 'Croissant pur beurre, feuilleté et doré, un classique irrésistible.'
  },
  {
    id: 5,
    name: 'Pain au Chocolat',
    category: 'Viennoiseries',
    image: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?w=400',
    description: 'Viennoiserie feuilletée garnie de chocolat noir fondant.'
  },
  {
    id: 6,
    name: 'Brioche Tressée',
    category: 'Viennoiseries',
    image: 'https://images.unsplash.com/photo-1509365390695-33aee754301f?w=400',
    description: 'Brioche moelleuse tressée à la main, parfaite pour le goûter.'
  },
  {
    id: 7,
    name: 'Tarte aux Fruits',
    category: 'Pâtisseries',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400',
    description: 'Tarte garnie de fruits frais de saison sur un lit de crème pâtissière.'
  },
  {
    id: 8,
    name: 'Éclair au Chocolat',
    category: 'Pâtisseries',
    image: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=400',
    description: 'Éclair garni de crème au chocolat et nappé de glaçage fondant.'
  },
  {
    id: 9,
    name: 'Flan Pâtissier',
    category: 'Pâtisseries',
    image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=400',
    description: 'Notre flan crémeux et onctueux, une recette traditionnelle revue par le chef.'
  },
  {
    id: 10,
    name: 'Sandwich Jambon-Beurre',
    category: 'Snacking',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400',
    description: 'Le classique jambon-beurre sur baguette tradition, simple et savoureux.'
  },
  {
    id: 11,
    name: 'Quiche Lorraine',
    category: 'Snacking',
    image: 'https://images.unsplash.com/photo-1527515862127-a4fc05baf7a5?w=400',
    description: 'Quiche maison aux lardons et fromage, servie tiède.'
  },
  {
    id: 12,
    name: 'Cookie Chocolat',
    category: 'Snacking',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400',
    description: 'Cookie moelleux aux pépites de chocolat, cuit chaque jour.'
  }
]

export function getProducts() {
  const stored = localStorage.getItem('boulangerie_products')
  if (stored) {
    return JSON.parse(stored)
  }
  localStorage.setItem('boulangerie_products', JSON.stringify(defaultProducts))
  return defaultProducts
}

export function saveProducts(products) {
  localStorage.setItem('boulangerie_products', JSON.stringify(products))
}

export function addProduct(product) {
  const products = getProducts()
  const newProduct = {
    ...product,
    id: Date.now()
  }
  products.push(newProduct)
  saveProducts(products)
  return products
}

export function deleteProduct(id) {
  const products = getProducts().filter(p => p.id !== id)
  saveProducts(products)
  return products
}

export function getCategories() {
  const products = getProducts()
  return [...new Set(products.map(p => p.category))]
}
