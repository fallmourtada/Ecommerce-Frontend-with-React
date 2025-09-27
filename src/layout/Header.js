import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Bell,
  Settings,
  HelpCircle,
  Clock,
  LogOut
} from 'react-feather';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const [notifications] = React.useState(3);
  const currentTime = new Date();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  
  // Fallback si le user n'est pas chargé
  const userName = user?.name || 'Admin';

  return (
    <header className="bg-white shadow-sm px-6 py-3 flex justify-between items-center">
      <div className="flex items-center">
        <div className="ml-4 md:ml-0 flex items-center">
          <Clock size={18} className="text-indigo-600 mr-2" />
          <span className="text-sm font-medium text-gray-700">
            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          <span className="mx-2 text-gray-400">•</span>
          <span className="text-sm text-gray-500">
            {currentTime.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <button className="p-1.5 rounded-full hover:bg-gray-100 relative text-gray-500 hover:text-indigo-600">
          <HelpCircle size={20} />
        </button>
        
        <button className="p-1.5 rounded-full hover:bg-gray-100 relative text-gray-500 hover:text-indigo-600">
          <Bell size={20} />
          {notifications > 0 && (
            <span className="absolute top-0 right-0 h-5 w-5 bg-red-500 text-white text-xs font-bold flex items-center justify-center rounded-full transform translate-x-1 -translate-y-1">
              {notifications}
            </span>
          )}
        </button>
        
        <div className="h-8 mx-2 w-px bg-gray-200"></div>
        
        <button className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 hover:text-indigo-600">
          <Settings size={20} />
        </button>
        
        <div className="relative group">
          <button className="flex items-center space-x-2 p-1 rounded-full hover:bg-gray-100">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center">
              <span className="text-white font-medium text-sm">{userName.charAt(0).toUpperCase()}</span>
            </div>
            <span className="text-sm font-medium text-gray-700">{userName}</span>
            <ChevronDown size={16} className="text-gray-500" />
          </button>
          
          <div className="absolute right-0 top-full mt-1 w-48 bg-white shadow-lg rounded-lg py-1 z-50 hidden group-hover:block">
            <a href="/profile" className="block px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600">Mon profil</a>
            <a href="/settings" className="block px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600">Paramètres</a>
            <div className="border-t border-gray-200 my-1"></div>
            <button 
              onClick={() => {
                logout();
                navigate('/login');
              }} 
              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-red-50 hover:text-red-600 flex items-center"
            >
              <LogOut size={16} className="mr-2" />
              Déconnexion
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
