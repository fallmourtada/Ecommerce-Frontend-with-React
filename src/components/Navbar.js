import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Search, Heart } from 'react-feather';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Implement search functionality here
    console.log('Searching for:', searchQuery);
  };

  return (
    <nav className="bg-white shadow-md">
      {/* Top Bar with contact info and social links */}
      <div className="bg-gray-900 text-white hidden md:block">
        <div className="container mx-auto px-4 py-1 flex justify-between items-center text-sm">
          <div>
            <span className="mr-4">📞 +33 (0)1 23 45 67 89</span>
            <span>✉️ contact@maboutique.com</span>
          </div>
          <div className="flex space-x-3">
            <a href="#" className="hover:text-blue-400 transition-colors">Facebook</a>
            <a href="#" className="hover:text-pink-400 transition-colors">Instagram</a>
            <a href="#" className="hover:text-blue-300 transition-colors">Twitter</a>
          </div>
        </div>
      </div>
      
      {/* Main Navigation */}
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-blue-600">
              MaBoutique
            </Link>
          </div>
          
          {/* Search Bar - visible on desktop */}
          <div className="hidden md:block flex-grow max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Rechercher un produit..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full py-2 px-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button type="submit" className="absolute right-0 top-0 h-full px-4 text-gray-500 hover:text-blue-600">
                <Search size={20} />
              </button>
            </form>
          </div>
          
          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/favorites" className="flex items-center text-gray-700 hover:text-blue-600 transition-colors">
              <Heart size={20} className="mr-1" />
              <span className="hidden lg:inline">Favoris</span>
            </Link>
            <Link to="/account" className="flex items-center text-gray-700 hover:text-blue-600 transition-colors">
              <User size={20} className="mr-1" />
              <span className="hidden lg:inline">Compte</span>
            </Link>
            <Link to="/cart" className="flex items-center text-gray-700 hover:text-blue-600 transition-colors">
              <div className="relative">
                <ShoppingCart size={20} className="mr-1" />
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
              </div>
              <span className="hidden lg:inline">Panier</span>
            </Link>
          </div>
          
          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button onClick={toggleMenu} className="text-gray-700">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        
        {/* Category Navigation */}
        <div className="border-t border-gray-200 hidden md:block">
          <ul className="flex justify-center space-x-8 py-3">
            <li><Link to="/categories/tous" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Tous les produits</Link></li>
            <li><Link to="/categories/nouveautes" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Nouveautés</Link></li>
            <li><Link to="/categories/promotions" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Promotions</Link></li>
            <li><Link to="/categories/vetements" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Vêtements</Link></li>
            <li><Link to="/categories/accessoires" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Accessoires</Link></li>
            <li><Link to="/categories/electronique" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Électronique</Link></li>
          </ul>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="container mx-auto px-4 py-3">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="relative mb-4">
              <input
                type="text"
                placeholder="Rechercher un produit..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full py-2 px-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button type="submit" className="absolute right-0 top-0 h-full px-4 text-gray-500 hover:text-blue-600">
                <Search size={20} />
              </button>
            </form>
            
            {/* Mobile Nav Links */}
            <ul className="space-y-2">
              <li><Link to="/favorites" className="block px-3 py-2 rounded hover:bg-gray-100 flex items-center">
                <Heart size={20} className="mr-2" />
                Favoris
              </Link></li>
              <li><Link to="/account" className="block px-3 py-2 rounded hover:bg-gray-100 flex items-center">
                <User size={20} className="mr-2" />
                Mon compte
              </Link></li>
              <li><Link to="/cart" className="block px-3 py-2 rounded hover:bg-gray-100 flex items-center">
                <div className="relative">
                  <ShoppingCart size={20} className="mr-2" />
                  <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
                </div>
                Panier
              </Link></li>
            </ul>
            
            <div className="border-t border-gray-200 mt-3 pt-3">
              <ul className="space-y-2">
                <li><Link to="/categories/tous" className="block px-3 py-2 rounded hover:bg-gray-100">Tous les produits</Link></li>
                <li><Link to="/categories/nouveautes" className="block px-3 py-2 rounded hover:bg-gray-100">Nouveautés</Link></li>
                <li><Link to="/categories/promotions" className="block px-3 py-2 rounded hover:bg-gray-100">Promotions</Link></li>
                <li><Link to="/categories/vetements" className="block px-3 py-2 rounded hover:bg-gray-100">Vêtements</Link></li>
                <li><Link to="/categories/accessoires" className="block px-3 py-2 rounded hover:bg-gray-100">Accessoires</Link></li>
                <li><Link to="/categories/electronique" className="block px-3 py-2 rounded hover:bg-gray-100">Électronique</Link></li>
              </ul>
            </div>
            
            <div className="border-t border-gray-200 mt-3 pt-3">
              <div className="flex space-x-4 text-sm">
                <a href="#" className="text-gray-600 hover:text-blue-600">À propos</a>
                <a href="#" className="text-gray-600 hover:text-blue-600">Contact</a>
                <a href="#" className="text-gray-600 hover:text-blue-600">FAQ</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
