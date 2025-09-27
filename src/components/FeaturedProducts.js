import React from 'react';
import { Star, ShoppingCart, Heart } from 'react-feather';

// Données de produits de démonstration
const featuredProducts = [
  {
    id: 1,
    name: "T-shirt Premium",
    category: "Vêtements",
    price: 29.99,
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    badge: "Nouveau"
  },
  {
    id: 2,
    name: "Écouteurs sans fil",
    category: "Électronique",
    price: 149.99,
    oldPrice: 199.99,
    rating: 4.6,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1605464315513-ea7a1f9c91cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    badge: "Promo"
  },
  {
    id: 3,
    name: "Sac à dos urbain",
    category: "Accessoires",
    price: 79.99,
    rating: 4.9,
    reviews: 56,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 4,
    name: "Montre intelligente",
    category: "Électronique",
    price: 199.99,
    rating: 4.7,
    reviews: 42,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    badge: "Best-seller"
  }
];

const ProductCard = ({ product }) => {
  return (
    <div className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative">
        {/* Image du produit */}
        <div className="h-64 overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        {/* Badge (si présent) */}
        {product.badge && (
          <div className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-medium px-2 py-1 rounded-full">
            {product.badge}
          </div>
        )}
        
        {/* Actions rapides */}
        <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="flex gap-2">
            <button className="bg-white p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors">
              <ShoppingCart size={18} className="text-gray-700" />
            </button>
            <button className="bg-white p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors">
              <Heart size={18} className="text-gray-700" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Informations du produit */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <span className="text-xs text-gray-500">{product.category}</span>
          <div className="flex items-center">
            <Star size={14} className="text-yellow-400 fill-current" />
            <span className="text-xs text-gray-600 ml-1">{product.rating} ({product.reviews})</span>
          </div>
        </div>
        
        <h3 className="font-medium text-gray-800 mb-1">{product.name}</h3>
        
        <div className="flex items-center">
          <span className="font-bold text-blue-600">{product.price.toFixed(2)} €</span>
          {product.oldPrice && (
            <span className="text-gray-400 text-sm line-through ml-2">{product.oldPrice.toFixed(2)} €</span>
          )}
        </div>
      </div>
    </div>
  );
};

const FeaturedProducts = () => {
  return (
    <div className="py-10">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Produits en vedette</h2>
        <p className="text-gray-600">Découvrez notre sélection de produits populaires</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {featuredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default FeaturedProducts;
