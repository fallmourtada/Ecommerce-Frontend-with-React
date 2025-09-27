import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, X } from 'react-feather';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function EditUser() {
  const {id} = useParams();
  const { login } = useAuth();
  const navigate = useNavigate();

  const [user, setUsers] = useState({
    nom: "",
    prenom: "", 
    email: "",
    adresse: "",
    telephone: "",
    motDePasse: "",
    userRole: "CLIENT"
  });

    useEffect(() => {
        loadUsers(id);
    }, []);


    const loadUsers = async (id) => {
      const result = await axios.get(`http://localhost:8086/api/v1/users/${id}`);
      setUsers(result.data);
    }



  const { nom, prenom, email, adresse, telephone, motDePasse, userRole } = user;

  const onInputChange = (e) => {
    setUsers({ ...user, [e.target.name]: e.target.value });
  };  
  const onSubmit = async (e) => {
    e.preventDefault();
    try {
        const updateUserDTO = {
            nom: user.nom,
            prenom: user.prenom,
            email: user.email,
            adresse: user.adresse,
            telephone: user.telephone,
            motDePasse: user.motDePasse,
            userRole: "CLIENT",
        };

        const response = await axios.put(
            `http://localhost:8086/api/v1/users/${id}`,
            updateUserDTO,
            {
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        if (response.data && response.data.id) {
            toast.success("Utilisateur mis à jour avec succès !");
            navigate("/users/list");
        } else {
            toast.error("Erreur : Réponse inattendue du serveur.");
        }
    } catch (error) {
        toast.error("Une erreur s'est produite. Veuillez réessayer.");
        console.error(
            "Erreur lors de la mise à jour de l'utilisateur :",
            error.response ? error.response.data : error.message
        );
    }
};





   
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
                <h2 className='text-center m-4'>Edit User</h2> 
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

                </div>
                <div className='mb-3'>
                    <label htmlFor='Prenom' className='form-label'>Prénom</label>
                    <input type={"text"}
                     className='form-control' 
                     placeholder='Enter votre prénom' 
                     name='prenom'
                     value={prenom}
                     onChange={(e) => onInputChange(e)}/>

                </div>
                <div className='mb-3'>
                    <label htmlFor='Email' className='form-label'>Email</label>
                    <input type={"text"} 
                    className='form-control' 
                    placeholder='Enter votre email' 
                    name='email'
                    value={email}
                    onChange={(e) => onInputChange(e)}/>

                </div>
                <div className='mb-3'>
                    <label htmlFor='Adresse' className='form-label'>Adresse</label>
                    <input type={"text"} 
                    className='form-control' 
                    placeholder='Enter votre adresse' 
                    name='adresse'
                    value={adresse}
                    onChange={(e) => onInputChange(e)}/>

                </div>
                <div className='mb-3'>
                    <label htmlFor='Telephone' className='form-label'>Téléphone</label>
                    <input type={"text"} 
                    className='form-control' 
                    placeholder='Enter votre téléphone' 
                    name='telephone'
                    value={telephone}
                    onChange={(e) => onInputChange(e)}/>

                </div>
                 <div className='mb-3'>
                    <label htmlFor='MotDePasse' className='form-label'>Mot de Passe</label>
                    <input type={"password"} 
                    className='form-control' 
                    placeholder='Enter votre mot de passe' 
                    name='motDePasse'
                    value={motDePasse}
                    onChange={(e) => onInputChange(e)}/>

                </div>
                <div className='mb-3'>
                    <label htmlFor='userRole' className='form-label'>Rôle</label>
                    <select
                        className='form-control'
                        name='userRole'
                        value={userRole}
                        onChange={(e) => onInputChange(e)}
                    >
                        <option value="CLIENT">Client</option>
                        <option value="ADMIN">Admin</option>
                    </select>
                </div>
                <button type='submit' className='btn btn-outline-primary'>Submit</button>
                <Link to="/users/list" className='btn btn-outline-danger mx-2'>Cancel</Link>
                </form> 
            </div> 
        </div>
      
    </div>
  )
}
