import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

// Route privée - redirige vers /login si non authentifié
export const PrivateRoute = () => {
  const token = localStorage.getItem('token');
  return token ? <Outlet /> : <Navigate to="/login" replace />;
};

// Route publique - redirige vers / si déjà authentifié
export const PublicRoute = () => {
  const token = localStorage.getItem('token');
  return !token ? <Outlet /> : <Navigate to="/" replace />;
};
