import React from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { useState } from 'react';
// COMPOSANT SIMPLIFIÉ AU MAXIMUM POUR TESTER L'AFFICHAGE

// export default function UserList() {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const loadUsers = async () => {
//     try {
//       setLoading(true);
//       setUsers([]); // Réinitialiser l'état pour éviter les problèmes
//       console.log("Tentative de chargement des utilisateurs...");
      
//       // Utiliser des données de test pour voir si le problème vient de l'API
//       if (useHardcodedTestData) {
//         console.log("Utilisation de données de test dans loadUsers");
//         setTimeout(() => {
//           console.log("Données de test:", testUsers);
//           setUsers(testUsers);
//           setError(null);
//           setLoading(false);
//         }, 500);
//         return;
//       }
      
//       // Récupérer le token d'authentification depuis localStorage
//       const token = localStorage.getItem('token');
//       console.log("Token from localStorage:", token ? "Présent" : "Absent", token?.substring(0, 15) + "...");
      
//       if (!token) {
//         console.error("Aucun token d'authentification trouvé");
//         setError("Vous devez être connecté pour voir la liste des utilisateurs");
//         setLoading(false);
//         return;
//       }
      
//       console.log("Token trouvé, configuration des en-têtes");
      
//       // Configuration des en-têtes avec le token d'autorisation
//       const config = {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Accept': '*/*',
//           'Content-Type': 'application/json'
//         }
//       };
      
//       // Tester si on peut faire une requête simple avant
//       try {
//         console.log("Test de connexion simple...");
//         await axios.get('http://localhost:8086/actuator/health', { timeout: 5000 });
//         console.log("Serveur accessible");
//       } catch (e) {
//         console.error("Le serveur semble inaccessible:", e);
//         setError("Impossible de se connecter au serveur. Vérifiez que le backend est en cours d'exécution.");
//         setLoading(false);
//         return;
//       }
      
//       // Essayer l'endpoint principal avec le token d'autorisation
//       let response;
//       try {
//         console.log("Appel API avec config:", config);
//         response = await axios.get('http://localhost:8086/api/v1/users', config);
//         console.log("Endpoint standard OK avec token d'autorisation");
//       } catch (e) {
//         console.error("Endpoint standard a échoué malgré le token", e);
//         if (e.response) {
//           console.error("Status:", e.response.status);
//           console.error("Data:", e.response.data);
//           console.error("Headers:", e.response.headers);
//         } else if (e.request) {
//           console.error("Pas de réponse reçue:", e.request);
//         } else {
//           console.error("Erreur:", e.message);
//         }
//         throw e;
//       }
      
//       console.log("Réponse de l'API:", response.data);
//       console.log("Type de réponse:", typeof response.data, Array.isArray(response.data));
//       console.log("Structure de réponse:", JSON.stringify(response.data).substring(0, 100) + "...");
      
//       if (!response.data) {
//         console.error("La réponse ne contient pas de données");
//         throw new Error("La réponse ne contient pas de données");
//       }
      
//       let usersData = [];
      
//       // Vérification du format de la réponse
//       if (Array.isArray(response.data)) {
//         console.log("La réponse est un tableau d'objets");
//         usersData = response.data;
//       } else if (response.data && Array.isArray(response.data._embedded?.users)) {
//         console.log("Format Spring HATEOAS détecté");
//         usersData = response.data._embedded.users;
//       } else if (response.data && typeof response.data === 'object') {
//         console.log("La réponse est un objet");
//         // Peut-être un objet avec une propriété contenant les utilisateurs
//         const possibleArrays = Object.values(response.data).filter(val => Array.isArray(val));
//         if (possibleArrays.length > 0) {
//           console.log("Trouvé un tableau dans l'objet de réponse");
//           usersData = possibleArrays[0];
//         } else {
//           // Si c'est un seul objet utilisateur, le mettre dans un tableau
//           console.log("Considéré comme un seul objet utilisateur");
//           usersData = [response.data];
//         }
//       } else {
//         console.error("Format de réponse inconnu");
//         throw new Error("Format de réponse non reconnu");
//       }
      
//       console.log("Données utilisateurs extraites:", usersData);
//       console.log("Nombre d'utilisateurs:", usersData.length);
      
//       if (usersData.length > 0) {
//         console.log("Premier utilisateur:", usersData[0]);
//       }
      
//       setUsers(usersData);
//       setError(null);
//     } catch (err) {
//       console.error("Erreur lors du chargement des utilisateurs:", err);
//       setError("Impossible de charger les utilisateurs. Veuillez réessayer plus tard.");
      
//       // En cas d'échec, utiliser des données fictives pour tester l'interface
//       console.log("Utilisation de données fictives après erreur");
//       if (useHardcodedTestData) {
//         setUsers(testUsers);
//       }
//     } finally {
//       setLoading(false);
//     }
//   }

//   // Cet useEffect est déjà déplacé plus bas

//   // Activer ce mode pour tester avec des données fictives si les API ne fonctionnent pas
//   const useHardcodedTestData = true;
  
//   // Données de test pour l'affichage
//   const testUsers = [
//     {
//       id: 1,
//       nom: "Dupont",
//       prenom: "Jean",
//       userRole: "ADMIN",
//       email: "jean.dupont@example.com",
//       motDePasse: "****",
//       adresse: "123 Rue de Paris",
//       telephone: "0123456789"
//     },
//     {
//       id: 2,
//       nom: "Martin",
//       prenom: "Sophie",
//       userRole: "CLIENT",
//       email: "sophie.martin@example.com",
//       motDePasse: "****",
//       adresse: "456 Avenue de Lyon",
//       telephone: "0987654321"
//     }
//   ];
  
//   useEffect(() => {
//     console.log("Composant UserList monté");
//     loadUsers();
//   }, []);
  
//   useEffect(() => {
//     if (useHardcodedTestData && users.length === 0 && !loading) {
//       console.log("Utilisation de données de test hardcodées");
//       setUsers(testUsers);
//     }
//   }, [useHardcodedTestData, users.length, loading, testUsers]);
  
//   // Vérification de la structure des données au moment du rendu
//   console.log("État actuel des utilisateurs (au rendu):", users);
//   console.log("Type de users (au rendu):", typeof users, Array.isArray(users));
  
//   // Filtrage sécurisé avec vérifications supplémentaires
//   const filteredUsers = React.useMemo(() => {
//     return Array.isArray(users) ? users.filter(user => {
//       if (!user) return false;
      
//       // Si pas de terme de recherche, afficher tous les utilisateurs
//       if (!searchTerm) return true;
      
//       try {
//         const nomMatch = user.nom ? user.nom.toLowerCase().includes(searchTerm.toLowerCase()) : false;
//         const prenomMatch = user.prenom ? user.prenom.toLowerCase().includes(searchTerm.toLowerCase()) : false;
//         const emailMatch = user.email ? user.email.toLowerCase().includes(searchTerm.toLowerCase()) : false;
//         const roleMatch = user.userRole ? String(user.userRole).toLowerCase().includes(searchTerm.toLowerCase()) : false;
//         const adresseMatch = user.adresse ? user.adresse.toLowerCase().includes(searchTerm.toLowerCase()) : false;
//         const telephoneMatch = user.telephone ? user.telephone.toLowerCase().includes(searchTerm.toLowerCase()) : false;
        
//         return nomMatch || prenomMatch || emailMatch || roleMatch || adresseMatch || telephoneMatch;
//       } catch (err) {
//         console.error("Erreur lors du filtrage d'un utilisateur:", err, user);
//         return false;
//       }
//     }) : [];
//   }, [users, searchTerm]);
  
//   console.log("Utilisateurs filtrés (au rendu):", filteredUsers);
  
//   return (
//     <div className="bg-white rounded-lg shadow-md p-6">
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-bold text-gray-800">Gestion des utilisateurs</h1>
//         <div className="flex space-x-4">
//           {loading && (
//             <div className="flex items-center text-indigo-600">
//               <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-indigo-600 mr-2"></div>
//               Chargement...
//             </div>
//           )}
//           <Link to="/users/add" className="flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors">
//             <Plus size={20} className="mr-2" />
//             Ajouter un utilisateur
//           </Link>
//         </div>
//       </div>
      
//       {error && (
//         <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
//           <div className="flex items-center">
//             <div className="flex-shrink-0">
//               <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
//                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//               </svg>
//             </div>
//             <div className="ml-3">
//               <p className="text-sm text-red-700">{error}</p>
//               {error.includes('connecté') && (
//                 <p className="text-sm text-red-700 mt-1">
//                   Veuillez vous <Link to="/login" className="font-bold underline">connecter</Link> pour accéder à cette page.
//                 </p>
//               )}
//             </div>
//             <div className="ml-auto">
//               <button 
//                 onClick={loadUsers} 
//                 className="bg-red-50 text-red-600 hover:bg-red-100 rounded-md px-2 py-1 text-sm font-medium"
//               >
//                 Réessayer
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
      
//       {/* Barre de recherche */}
//       <div className="mb-6">
//         <div className="relative">
//           <input
//             type="text"
//             placeholder="Rechercher un utilisateur..."
//             className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             disabled={loading}
//           />
//           <div className="absolute left-3 top-2.5 text-gray-400">
//             <Search size={20} />
//           </div>
//         </div>
//       </div>
      
//       {/* Debug info */}
//       <div className="p-4 mb-6 bg-gray-100 rounded-lg">
//         <h3 className="text-md font-bold">Informations de débogage:</h3>
//         <p>État de chargement: {loading ? "En cours" : "Terminé"}</p>
//         <p>Nombre d'utilisateurs: {users.length}</p>
//         <p>Nombre d'utilisateurs filtrés: {filteredUsers.length}</p>
//         <p>Terme de recherche: {searchTerm || "(vide)"}</p>
//         <p>Token présent: {localStorage.getItem('token') ? "Oui" : "Non"}</p>
//       </div>
      
//       {/* Cartes des utilisateurs */}
//       <div className="mt-8">
//         {loading ? (
//           <div className="flex justify-center items-center py-12">
//             <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-indigo-600"></div>
//             <span className="ml-4 text-lg text-gray-700">Chargement des utilisateurs...</span>
//           </div>
//         ) : filteredUsers.length > 0 ? (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredUsers.map((user, index) => (
//               <div key={user.id || index} className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
//                 <div className={`h-8 ${
//                   user.userRole === 'ADMIN' 
//                     ? 'bg-gradient-to-r from-purple-500 to-indigo-600' 
//                     : user.userRole === 'CLIENT'
//                     ? 'bg-gradient-to-r from-blue-500 to-cyan-600'
//                     : 'bg-gradient-to-r from-gray-500 to-gray-600'
//                 }`}></div>
//                 <div className="p-5">
//                   <div className="flex justify-between items-start mb-4">
//                     <div>
//                       <h3 className="text-xl font-bold text-gray-800">
//                         {user.nom || 'Nom'} {user.prenom || ''}
//                       </h3>
//                       <p className="text-sm text-gray-500 mt-1">{user.email || 'Email non renseigné'}</p>
//                     </div>
//                     <div className={`px-3 py-1.5 text-xs font-medium rounded-full ${
//                       user.userRole === 'ADMIN' 
//                         ? 'bg-purple-100 text-purple-800' 
//                         : user.userRole === 'CLIENT' 
//                         ? 'bg-blue-100 text-blue-800' 
//                         : 'bg-gray-100 text-gray-800'
//                     }`}>
//                       {user.userRole || 'USER'}
//                     </div>
//                   </div>
                  
//                   <div className="space-y-3 mb-4">
//                     <div className="flex items-center text-sm">
//                       <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
//                       </svg>
//                       <span>{user.telephone || 'Non renseigné'}</span>
//                     </div>
                    
//                     <div className="flex items-center text-sm">
//                       <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
//                       </svg>
//                       <span>{user.adresse || 'Non renseignée'}</span>
//                     </div>
//                   </div>
                  
//                   <div className="flex justify-end pt-4 border-t border-gray-100">
//                     <Link to={`/users/edit/${user.id}`} className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-md mr-2" title="Modifier">
//                       <Edit size={18} />
//                     </Link>
//                     <button 
//                       className="p-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-md" 
//                       title="Supprimer"
//                       onClick={() => {
//                         if (window.confirm(`Voulez-vous vraiment supprimer ${user.nom} ${user.prenom} ?`)) {
//                           // Ajouter votre logique de suppression ici
//                         }
//                       }}
//                     >
//                       <Trash2 size={18} />
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="text-center py-12 bg-gray-50 rounded-lg">
//             <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 13a7 7 0 100-14 7 7 0 000 14z"></path>
//             </svg>
//             <h3 className="mt-2 text-lg font-medium text-gray-900">Aucun utilisateur trouvé</h3>
//             <p className="mt-1 text-gray-500">Essayez de modifier vos critères de recherche.</p>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }


// export default function Userlist() {
//   // Tout le code de gestion d'état est commenté pour simplifier le test
//   // const [users, setUsers] = useState([]);
//   // const [loading, setLoading] = useState(true);
//   // const [error, setError] = useState(null);

// // Toutes les fonctions sont commentées pour simplifier
// /*
// const loadUsers = async () => {
//   // Code commenté pour simplifier
// };
// */

// // Utiliser useEffect pour charger les utilisateurs au chargement du composant
// // useEffect(() => {
// //     loadUsers();
// // }, []);

// // const deleteUser = (id) => {
// //   if (window.confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur ?")) {
// //     console.log(`Suppression de l'utilisateur avec l'ID: ${id}`);
    
// //     // Pour l'instant, simule une suppression sans appel API réel
// //     alert(`Fonction de suppression à implémenter pour l'ID: ${id}`);
    
// //     // Si vous voulez implémenter l'appel API :
// //     /*
// //     axios.delete(`http://localhost:8086/api/v1/users/${id}`, {
// //       headers: {
// //         'Authorization': `Bearer ${localStorage.getItem('token')}`
// //       }
// //     })
// //     .then(response => {
// //       loadUsers();
// //     })
// //       .catch(error => {
// //         console.error("Erreur lors de la suppression:", error);
// //         alert("Erreur lors de la suppression de l'utilisateur");
// //       });
// //       */
// //     }
// //   };

//   // Commentaire: Cette section a été vidée intentionnellement


  


//   // Retourne simplement "Bonjour" pour tester l'affichage
//   return (
//     <div className="container">
//       <div className="py-4">
//         <h1 style={{ fontSize: '30px', color: 'blue', textAlign: 'center', marginTop: '50px' }}>
//           Bonjour
//         </h1>
//         <p style={{ fontSize: '20px', textAlign: 'center' }}>
//           Ceci est un test d'affichage simple.
//         </p>
//         <div style={{ 
//           border: '3px solid red', 
//           padding: '20px', 
//           backgroundColor: 'yellow',
//           textAlign: 'center',
//           margin: '50px auto',
//           maxWidth: '500px'
//         }}>
//           Si vous voyez ce texte, l'affichage fonctionne correctement.
//         </div>
//       </div>
//     </div>
//   );
// }


export default function Userlist() {
 const [users, setUsers] = useState([]);

    useEffect(() => {
        loadUsers();
    }, []);



  const loadUsers = async () => {
    try {
      const result = await axios.get("http://localhost:8086/api/v1/users");
      setUsers(result.data);
    } catch (error) {
      console.error("Erreur lors du chargement des utilisateurs", error);
    }
  }


  const deleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:8086/api/v1/users/${id}`);
      loadUsers();
    } catch (error) {
      console.error("Erreur lors de la suppression de l'utilisateur", error);
    }
  };



  return (
    <div className='container'>
    <div className='py-4'>
  <table className="table bordered shadow">
    <thead>
      <tr>
        <th scope="col">S.N</th>
        <th scope="col">Nom</th>
        <th scope="col">Prénom</th>
        <th scope="col">Email</th>
        <th scope="col">Téléphone</th>
        <th scope="col">Adresse</th>
        <th scope="col">Action</th>
      </tr>
    </thead>
    <tbody>
      {users.map((user, index) => (
        <tr key={user.id}>
          <th scope="row">{index + 1}</th>
          <td>{user.nom}</td>
          <td>{user.prenom}</td>
          <td>{user.email}</td>
          <td>{user.telephone}</td>
          <td>{user.adresse}</td>
          <td>
              <Link to={`/users/view/${user.id}`} className='btn btn-primary mx-2'>View</Link>
              <Link to={`/users/edit/${user.id}`} className='btn btn-outline-primary mx-2'>Edit</Link>
                <button className='btn btn-danger mx-2' onClick={() => deleteUser(user.id)}>Delete</button>
            </td>
        </tr>
      ))}
    </tbody>
  </table>
      
    </div>
    </div>
  )
}


