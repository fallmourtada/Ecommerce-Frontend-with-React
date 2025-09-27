import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import { useParams } from 'react-router-dom';

export default function EditCategorie() {
   const { login } = useAuth();
  const navigate = useNavigate();
  const {id} = useParams();

  const [categorie, setCategories] = useState({
    nom: ""
  });

  const { nom } = categorie;

  const onInputChange = (e) => {
    setCategories({ ...categorie, [e.target.name]: e.target.value });
  };  

  const loadCategories = async (id) => {
      const result = await axios.get(`http://localhost:8086/api/v1/categories/${id}`);
      setCategories(result.data);
  }

  useEffect(() => {
      loadCategories(id);
  }, []);


  const onSubmit = async (e) => {
    e.preventDefault();
    try {
        const updateCategorieDTO = {
            nom: categorie.nom
            
        };

        const response = await axios.put(
            `http://localhost:8086/api/v1/categories/${id}`,
            updateCategorieDTO,
            {
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        if (response.data && response.data.id) {
            toast.success("Catégorie mise à jour avec succès !");
            navigate("/categories/list");
        } else {
            toast.error("Erreur : Réponse inattendue du serveur.");
        }
    } catch (error) {
        toast.error("Une erreur s'est produite. Veuillez réessayer.");
        console.error(
            "Erreur lors de la mise à jour du categorie :",
            error.response ? error.response.data : error.message
        );
    }
}


  return (
    <div className='container'>
        <div className='row'>
            <div className='col-md-6 offset-md-3 border rounded p-4 mt-2 shadow'>
                <h2 className='text-center m-4'>Editer une Catégorie</h2> 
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
