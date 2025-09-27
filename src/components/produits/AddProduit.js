import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function AddProduit() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [produit, setProduit] = useState({
    nom: "",
    description: "",
    imageUrl: "",
    prix: "",
    stock: "",
    seuilRupture: "",
    categorieId: ""
  });

  const { nom, description, imageUrl, prix, stock, seuilRupture, categorieId } = produit;

  // Chargement des catégories pour le menu déroulant
  const loadCategories = async () => {
    try {
      const result = await axios.get("http://localhost:8086/api/v1/categories");
      setCategories(result.data);
    } catch (error) {
      console.error("Erreur lors du chargement des catégories", error);
      toast.error("Impossible de charger les catégories");
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const onInputChange = (e) => {
    setProduit({ ...produit, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      // Conversion des types pour correspondre au modèle backend
      const saveProduitDTO = {
        nom: produit.nom,
        description: produit.description,
        imageUrl: produit.imageUrl,
        prix: parseFloat(produit.prix),
        stock: parseInt(produit.stock),
        seuilRupture: parseInt(produit.seuilRupture),
        categorieId: parseInt(produit.categorieId)
      };

      const response = await axios.post(
        "http://localhost:8086/api/v1/produits",
        saveProduitDTO,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data && response.data.id) {
        toast.success("Produit ajouté avec succès !");
        navigate("/produits/list");
      } else {
        toast.error("Erreur : Réponse inattendue du serveur.");
      }
    } catch (error) {
      toast.error("Une erreur s'est produite. Veuillez réessayer.");
      console.error(
        "Erreur lors de l'ajout du produit :",
        error.response ? error.response.data : error.message
      );
    }
  };

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setFormData(prev => ({
  //     ...prev,
  //     [name]: value
  //   }));
    
  //   // Effacer l'erreur lorsque l'utilisateur commence à corriger
  //   if (errors[name]) {
  //     setErrors(prev => ({
  //       ...prev,
  //       [name]: null
  //     }));
  //   }
  // };

  // const validateForm = () => {
  //   const newErrors = {};
    
  //   if (!formData.name.trim()) {
  //     newErrors.name = 'Le nom est requis';
  //   }
    
  //   if (!formData.email.trim()) {
  //     newErrors.email = 'L\'email est requis';
  //   } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
  //     newErrors.email = 'Format d\'email invalide';
  //   }
    
  //   if (!formData.password) {
  //     newErrors.password = 'Le mot de passe est requis';
  //   } else if (formData.password.length < 6) {
  //     newErrors.password = 'Le mot de passe doit contenir au moins 6 caractères';
  //   }
    
  //   setErrors(newErrors);
  //   return Object.keys(newErrors).length === 0;
  // };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
    
  //   if (validateForm()) {
  //     // Ici, vous enverriez les données à votre API
  //     console.log('Données du formulaire à envoyer:', formData);
      
  //     // Redirection vers la liste des utilisateurs après succès
  //     // navigate('/users');
      
  //     // Pour l'instant, simulons juste un succès après 1 seconde
  //     setTimeout(() => {
  //       navigate('/users');
  //     }, 1000);
  //   }
  // };

  return (
    <div className='container'>
        <div className='row'>
            <div className='col-md-6 offset-md-3 border rounded p-4 mt-2 shadow'>
                <h2 className='text-center m-4'>Ajouter un produit</h2> 
                <form onSubmit={(e) => onSubmit(e)}>
                    <div className='mb-3'>
                        <label htmlFor='nom' className='form-label'>Nom</label>
                        <input 
                            type="text" 
                            className='form-control' 
                            placeholder='Entrez le nom du produit' 
                            name='nom'
                            value={nom}
                            onChange={(e) => onInputChange(e)}
                            required
                        />
                    </div>
                    
                    <div className='mb-3'>
                        <label htmlFor='description' className='form-label'>Description</label>
                        <textarea 
                            className='form-control' 
                            placeholder='Entrez la description du produit' 
                            name='description'
                            value={description}
                            onChange={(e) => onInputChange(e)}
                            rows="3"
                        />
                    </div>
                    
                    <div className='mb-3'>
                        <label htmlFor='imageUrl' className='form-label'>URL de l&apos;image</label>
                        <input 
                            type="text" 
                            className='form-control' 
                            placeholder="Entrez l'URL de l'image" 
                            name='imageUrl'
                            value={imageUrl}
                            onChange={(e) => onInputChange(e)}
                        />
                    </div>
                    
                    <div className='mb-3'>
                        <label htmlFor='prix' className='form-label'>Prix</label>
                        <input 
                            type="number" 
                            step="0.01"
                            min="0"
                            className='form-control' 
                            placeholder='Entrez le prix' 
                            name='prix'
                            value={prix}
                            onChange={(e) => onInputChange(e)}
                            required
                        />
                    </div>
                    
                    <div className='mb-3'>
                        <label htmlFor='stock' className='form-label'>Stock</label>
                        <input 
                            type="number" 
                            min="0"
                            className='form-control' 
                            placeholder='Entrez le stock disponible' 
                            name='stock'
                            value={stock}
                            onChange={(e) => onInputChange(e)}
                            required
                        />
                    </div>
                    
                    <div className='mb-3'>
                        <label htmlFor='seuilRupture' className='form-label'>Seuil de rupture</label>
                        <input 
                            type="number" 
                            min="0"
                            className='form-control' 
                            placeholder='Entrez le seuil de rupture' 
                            name='seuilRupture'
                            value={seuilRupture}
                            onChange={(e) => onInputChange(e)}
                        />
                        <small className="form-text text-muted">
                            Le stock minimum avant alerte de rupture
                        </small>
                    </div>
                    
                    <div className='mb-3'>
                        <label htmlFor='categorieId' className='form-label'>Catégorie</label>
                        <select
                            className='form-control'
                            name='categorieId'
                            value={categorieId}
                            onChange={(e) => onInputChange(e)}
                            required
                        >
                            <option value="">Sélectionnez une catégorie</option>
                            {categories.map(categorie => (
                                <option key={categorie.id} value={categorie.id}>
                                    {categorie.nom}
                                </option>
                            ))}
                        </select>
                    </div>
                    
                    <div className="d-flex justify-content-between">
                        <button type='submit' className='btn btn-outline-primary'>
                            Enregistrer
                        </button>
                        <Link to="/produits/list" className='btn btn-outline-danger'>
                            Annuler
                        </Link>
                    </div>
                </form> 
            </div> 
        </div>
    </div>
  )
}
