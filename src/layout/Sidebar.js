import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Users,
  Box,
  Truck,
  CreditCard,
  ShoppingCart,
  List,
  Tag,
  Home,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Search,
  BarChart2
} from 'react-feather';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const toggleMenu = (menuName) => {
    if (activeMenu === menuName) {
      setActiveMenu(null);
    } else {
      setActiveMenu(menuName);
    }
  };

  const menuItems = [
    { 
      name: 'Tableau de bord', 
      icon: Home, 
      link: '/', 
      submenus: [],
      badge: null,
      highlight: true
    },
    {
      name: 'Utilisateurs',
      icon: Users,
      link: '/users',
      badge: { text: '12', color: 'blue' },
      submenus: [
        { name: 'Liste', link: '/users/list' },
        { name: 'Ajouter', link: '/users/add' },
        // { name: 'Editer', link: '/users/edit'}
      ]
    },
    {
      name: 'Catégories',
      icon: Tag,
      link: '/categories',
      submenus: [
        { name: 'Liste', link: '/categories/list' },
        { name: 'Ajouter', link: '/categories/add' }
      ]
    },
    {
      name: 'Produits',
      icon: Box,
      link: '/produits',
      badge: { text: 'Nouveau', color: 'green' },
      submenus: [
        { name: 'Liste', link: '/produits/list' },
        { name: 'Ajouter', link: '/produits/add' },
        { name: 'Inventaire', link: '/produits/inventory' }
      ]
    },
    {
      name: 'Commandes',
      icon: List,
      link: '/orders',
      badge: { text: '5', color: 'yellow' },
      submenus: [
        { name: 'Liste', link: '/orders/list' },
        { name: 'Retours', link: '/orders/returns' }
      ]
    },
    {
      name: 'Livraisons',
      icon: Truck,
      link: '/deliveries',
      badge: { text: '2', color: 'purple' },
      submenus: [
        { name: 'En cours', link: '/deliveries/active' },
        { name: 'Historique', link: '/deliveries/history' }
      ]
    },
    {
      name: 'Transporteurs',
      icon: Truck,
      link: '/carriers',
      submenus: [
        { name: 'Liste', link: '/carriers/list' },
        { name: 'Ajouter', link: '/carriers/add' }
      ]
    },
    {
      name: 'Paiements',
      icon: CreditCard,
      link: '/payments',
      submenus: [
        { name: 'Transactions', link: '/payments/transactions' },
        { name: 'Configuration', link: '/payments/settings' }
      ]
    },
    {
      name: 'Panier',
      icon: ShoppingCart,
      link: '/cart',
      badge: { text: '3', color: 'red' },
      submenus: [
        { name: 'Abandonnés', link: '/cart/abandoned' },
        { name: 'Statistiques', link: '/cart/stats' }
      ]
    },
    {
      name: 'Analytiques',
      icon: BarChart2,
      link: '/analytics',
      highlight: true,
      submenus: [
        { name: 'Ventes', link: '/analytics/sales' },
        { name: 'Trafic', link: '/analytics/traffic' },
        { name: 'Conversion', link: '/analytics/conversion' }
      ]
    }
  ];

  return (
    <div className="h-screen bg-gradient-to-b from-indigo-900 to-purple-900 shadow-xl transition-all duration-300 flex flex-col z-20"
      style={{ width: isOpen ? '18rem' : '5rem' }}
    >
      {/* Logo and toggle */}
      <div className="p-5 flex items-center justify-between border-b border-indigo-800">
        {isOpen ? (
          <div className="flex items-center">
            <div className="h-10 w-10 rounded-lg bg-white flex items-center justify-center">
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">EC</span>
            </div>
            <h1 className="ml-3 text-xl font-bold text-white tracking-wide">E-Commerce</h1>
          </div>
        ) : (
          <div className="mx-auto h-10 w-10 rounded-lg bg-white flex items-center justify-center">
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">EC</span>
          </div>
        )}
        <button 
          onClick={toggleSidebar} 
          className="text-indigo-200 hover:text-white transition-colors p-1 rounded-full hover:bg-indigo-800"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Search bar - only visible when sidebar is open */}
      {isOpen && (
        <div className="px-5 py-4 relative">
          <div className={`flex items-center bg-indigo-800/50 rounded-lg px-3 py-2 ${isSearchFocused ? 'ring-2 ring-indigo-400' : ''}`}>
            <Search size={18} className="text-indigo-300" />
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              className="ml-2 bg-transparent border-none w-full text-sm text-white placeholder-indigo-300 focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* Menu Items */}
      <div className="flex-grow overflow-y-auto px-3 py-2 scrollbar-thin scrollbar-thumb-indigo-700 scrollbar-track-transparent">
        <ul className="space-y-1.5">
          {menuItems.map((item) => (
            <li key={item.name}>
              {item.submenus.length > 0 ? (
                <>
                  <div
                    className={`flex items-center px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 group ${
                      activeMenu === item.name
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-700 text-white shadow-lg'
                        : item.highlight 
                          ? 'text-white hover:bg-indigo-800/60'
                          : 'text-indigo-200 hover:bg-indigo-800/40 hover:text-white'
                    }`}
                    onClick={() => toggleMenu(item.name)}
                  >
                    <div className={`p-1.5 rounded-md ${activeMenu === item.name ? 'bg-white/20' : 'bg-indigo-800/50 group-hover:bg-indigo-700/70'}`}>
                      <item.icon size={18} className={activeMenu === item.name ? 'text-white' : 'text-indigo-300 group-hover:text-white'} />
                    </div>
                    
                    {isOpen && (
                      <>
                        <span className="ml-3 flex-grow font-medium">{item.name}</span>
                        
                        {/* Badge */}
                        {item.badge && (
                          <span 
                            className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                              item.badge.color === 'blue' ? 'bg-blue-500/20 text-blue-300' :
                              item.badge.color === 'green' ? 'bg-green-500/20 text-green-300' :
                              item.badge.color === 'yellow' ? 'bg-yellow-500/20 text-yellow-200' :
                              item.badge.color === 'red' ? 'bg-red-500/20 text-red-300' :
                              item.badge.color === 'purple' ? 'bg-purple-500/20 text-purple-300' :
                              'bg-indigo-500/20 text-indigo-300'
                            }`}
                          >
                            {item.badge.text}
                          </span>
                        )}
                        
                        <div className="ml-2">
                          {activeMenu === item.name ? (
                            <ChevronDown size={16} className="text-indigo-200" />
                          ) : (
                            <ChevronRight size={16} className="text-indigo-400" />
                          )}
                        </div>
                      </>
                    )}
                  </div>
                  
                  {/* Submenu with animation */}
                  {isOpen && activeMenu === item.name && (
                    <ul className="mt-1 ml-8 space-y-1 overflow-hidden transition-all duration-300 max-h-96">
                      {item.submenus.map((submenu) => (
                        <li key={submenu.name} className="transform translate-x-0 opacity-100 transition-all duration-200">
                          <Link
                            to={submenu.link}
                            className={`flex items-center px-3 py-2 text-sm rounded-md transition-colors ${
                              location.pathname === submenu.link 
                                ? 'text-white bg-indigo-800/50' 
                                : 'text-indigo-200 hover:text-white hover:bg-indigo-800/30'
                            }`}
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mr-2.5"></div>
                            {submenu.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <Link
                  to={item.link}
                  className={`flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                    location.pathname === item.link
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-700 text-white shadow-lg'
                      : item.highlight 
                        ? 'text-white hover:bg-indigo-800/60'
                        : 'text-indigo-200 hover:bg-indigo-800/40 hover:text-white'
                  }`}
                >
                  <div className={`p-1.5 rounded-md ${location.pathname === item.link ? 'bg-white/20' : 'bg-indigo-800/50 group-hover:bg-indigo-700/70'}`}>
                    <item.icon size={18} className={location.pathname === item.link ? 'text-white' : 'text-indigo-300 group-hover:text-white'} />
                  </div>
                  
                  {isOpen && (
                    <>
                      <span className="ml-3 flex-grow font-medium">{item.name}</span>
                      
                      {/* Badge */}
                      {item.badge && (
                        <span 
                          className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                            item.badge.color === 'blue' ? 'bg-blue-500/20 text-blue-300' :
                            item.badge.color === 'green' ? 'bg-green-500/20 text-green-300' :
                            item.badge.color === 'yellow' ? 'bg-yellow-500/20 text-yellow-200' :
                            item.badge.color === 'red' ? 'bg-red-500/20 text-red-300' :
                            item.badge.color === 'purple' ? 'bg-purple-500/20 text-purple-300' :
                            'bg-indigo-500/20 text-indigo-300'
                          }`}
                        >
                          {item.badge.text}
                        </span>
                      )}
                    </>
                  )}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-indigo-800">
        <div className={`flex items-center ${isOpen ? '' : 'justify-center'}`}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center relative">
            <span className="text-white font-medium">A</span>
            <span className="absolute right-0 bottom-0 w-3 h-3 bg-green-500 border-2 border-indigo-900 rounded-full"></span>
          </div>
          {isOpen && (
            <div className="ml-3 overflow-hidden">
              <p className="text-sm font-medium text-white truncate">Admin User</p>
              <p className="text-xs text-indigo-300 truncate">admin@example.com</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
