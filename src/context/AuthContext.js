import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

// Créer le contexte
const AuthContext = createContext();

// Hook personnalisé pour utiliser le contexte
export const useAuth = () => useContext(AuthContext);

// Fournisseur du contexte
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Vérifier l'authentification au chargement
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');
      
      if (token && storedUser) {
        try {
          // Vérifier que le token est valide avec une requête au backend
          // Vous pouvez commenter cette partie si vous n'avez pas encore d'API
          // const res = await axios.get('/auth/verify');
          // setUser(res.data.user);
          
          // En attendant une API, utiliser les données stockées localement
          setUser(JSON.parse(storedUser));
        } catch (error) {
          console.error('Token invalide:', error);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setUser(null);
        }
      }
      setLoading(false);
    };
    
    checkAuth();
  }, []);
  
  // Fonction de connexion
  const login = async (email, password) => {
    try {
      console.log('Tentative de connexion avec:', { email });
      
      // Utilisation de POST avec paramètres dans l'URL comme exigé par votre backend Spring Boot
      // Remarquez: votre backend attend "username" et non "email"
      const url = '/auth/login';
      const params = new URLSearchParams();
      params.append('username', email); // Le backend attend "username" mais on envoie l'email
      params.append('password', password);
      
      console.log('URL de connexion:', url);
      console.log('Paramètres:', { username: email, password: '***' });
      
      const res = await axios.post(url, params);
      console.log('Réponse du serveur:', res.data);
      
      // Votre backend renvoie { "access-token": "jwt-token" }
      const token = res.data['access-token'];
      
      // Extraire les informations du JWT (vous pouvez ajouter plus de détails plus tard)
      // Pour l'instant, on crée un objet user simple avec l'email
      const user = {
        email: email,
        role: 'user' // Vous pourrez extraire le rôle du JWT plus tard si nécessaire
      };
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      setUser(user);
      
      return { success: true };
    } catch (error) {
      console.error('Erreur de connexion:', error);
      console.error('Détails de la réponse:', error.response?.data);
      console.error('Status code:', error.response?.status);
      
      // Message d'erreur plus détaillé
      let errorMessage = 'Erreur de connexion';
      
      if (error.response) {
        // Le serveur a répondu avec un code d'erreur
        if (error.response.status === 500) {
          errorMessage = 'Erreur interne du serveur. Veuillez réessayer plus tard.';
        } else {
          errorMessage = error.response.data?.message || 
                         error.response.data?.error || 
                         `Erreur ${error.response.status}: ${error.response.statusText}`;
        }
      } else if (error.request) {
        // La requête a été faite mais pas de réponse reçue
        errorMessage = 'Aucune réponse du serveur. Veuillez vérifier votre connexion.';
      } else {
        // Une erreur s'est produite lors de la création de la requête
        errorMessage = error.message || 'Erreur lors de la création de la requête';
      }
      
      return { 
        success: false, 
        message: errorMessage
      };
    }
  };
  
  // Fonction de déconnexion
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };
  
  // Valeurs exposées par le contexte
  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    login,
    logout
  };
  
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
