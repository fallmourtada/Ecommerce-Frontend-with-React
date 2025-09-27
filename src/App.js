import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import "./App.css";
import Sidebar from "./layout/Sidebar";
import Header from "./layout/Header";
import Dashboard from "./components/dashboard/Dashboard";
import UserRoutes from "./components/users/UserRoutes";
import CategorieRoutes from "./components/categories/CategorieRoutes";
import Login from "./components/users/Login";
import { AuthProvider, useAuth } from "./context/AuthContext";
import TestPage from "./TestPage"; // Import de notre page de test
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'; 
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import ProduitRoutes from "./components/produits/ProduitRoutes";

// Importer le fichier avec les intercepteurs Axios
import "./utils/axios";

// Composant principal qui utilise le contexte d'authentification
function AppContent() {
  const { isAuthenticated, loading } = useAuth();
  
  // Afficher un indicateur de chargement pendant la vérification de l'authentification
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500 mx-auto"></div>
          <p className="mt-3 text-gray-700">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <Routes>
        <Route path="/test" element={<TestPage />} />
        
        {isAuthenticated ? (
          <Route path="*" element={
            <div className="flex h-screen bg-gradient-to-br from-gray-100 to-gray-200">
              <Sidebar />
              <div className="flex-1 flex flex-col overflow-hidden">
                <Header />
                <div className="flex-1 overflow-y-auto">
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/users/*" element={<UserRoutes />} />
                    <Route path="/categories/*" element={<CategorieRoutes />} />
                    <Route path="/produits/*" element={<ProduitRoutes />} />
                    <Route path="/login" element={<Navigate to="/" replace />} />
                  </Routes>
                </div>
              </div>
            </div>
          } />
        ) : (
          <>
            <Route path="/login" element={<Login />} />
            <Route path="/users/add" element={<UserRoutes />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </> 
        )}
      </Routes>
    </div>
  );
}

// Composant App principal qui enveloppe AppContent avec les providers nécessaires
function App() {
  return (
    <AuthProvider>
      <Router>
        <ToastContainer />
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;