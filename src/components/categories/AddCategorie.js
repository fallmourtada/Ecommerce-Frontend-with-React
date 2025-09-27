import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';

export default function AddCategorie() {
   const { login } = useAuth();
  const navigate = useNavigate();
  const [categorie, setCategories] = useState({
    nom: ""
  });

  const { nom } = categorie;

  const onInputChange = (e) => {
    setCategories({ ...categorie, [e.target.name]: e.target.value });
  };  

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
        const saveCategorieDTO = {
            nom: categorie.nom
            
        };

        const response = await axios.post(
            "http://localhost:8086/api/v1/categories",
            saveCategorieDTO,
            {
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        if (response.data && response.data.id) {
            toast.success("Catégorie créée avec succès !");
            navigate("/categories/list");
        } else {
            toast.error("Erreur : Réponse inattendue du serveur.");
        }
    } catch (error) {
        toast.error("Une erreur s'est produite. Veuillez réessayer.");
        console.error(
            "Erreur lors de l'ajout du categorie :",
            error.response ? error.response.data : error.message
        );
    }
}
  // const [formData, setFormData] = useState({
  //   name: '',
  //   email: '',
  //   password: '',
  //   role: 'Utilisateur',
  //   status: 'Actif'
  // });
  // const [errors, setErrors] = useState({});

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
                <h2 className='text-center m-4'>Ajouter une Catégorie</h2> 
                <form onSubmit={(e) => onSubmit(e)}>
                <div className='mb-3'>
                    <label htmlFor='Name' className='form-label'>Name</label>
                    <input type={"text"} 
                    className='form-control' 
                    placeholder='Enter votre nom' 
                    name='nom'
                    value={nom}
                    onChange={(e) => onInputChange(e)}
                    />

               
                <button type='submit' className='btn btn-outline-primary'>Submit</button>
                <Link to="/categories/list" className='btn btn-outline-danger mx-2'>Cancel</Link>
                </div>
                </form> 
            </div> 
        </div>
      
    </div>
  )
  }
