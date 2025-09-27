import axios from 'axios';

// URL de base de l'API
axios.defaults.baseURL = 'http://localhost:8086';

// Configuration pour les requêtes vers Spring Boot
axios.defaults.timeout = 10000; // 10 secondes de timeout
axios.defaults.withCredentials = false; // Pas besoin de cookies CORS
axios.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded'; // Format attendu par Spring pour form login

// Intercepteur pour ajouter automatiquement le token aux requêtes
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour gérer les erreurs d'authentification
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      // Token expiré ou invalide
      console.error("Erreur d'authentification:", error.response.status, error.response.data);
      
      // Nous commentons temporairement la redirection automatique pour déboguer
      // localStorage.removeItem('token');
      // localStorage.removeItem('user');
      // window.location.href = '/login';
      
      // À la place, nous affichons un toast d'erreur
      const { toast } = require('react-toastify');
      toast.error("Votre session a expiré ou vous n'avez pas les autorisations nécessaires.");
    }
    return Promise.reject(error);
  }
);

export default axios;
