import React from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { useState } from 'react';
import { toast } from 'react-toastify';
export default function Categorielist() {
    const [categories,setCategories] = useState([]);

    const loadCategories = async () => {
    try {
      const result = await axios.get("http://localhost:8086/api/v1/categories");
      setCategories(result.data);
    } catch (error) {
      console.error("Erreur lors du chargement des categories", error);
    }
  }

     useEffect(() => {
        loadCategories();
    }, []);


  const deleteCategorie = async (id) => {
    try {
      console.log("Tentative de suppression de la catégorie avec ID:", id);
      console.log("Token actuel:", localStorage.getItem('token'));
      
      const response = await axios.delete(`http://localhost:8086/api/v1/categories/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      console.log("Réponse de suppression:", response);
      loadCategories();
      toast.success("Catégorie supprimée avec succès !");
    } catch (error) {
      console.error("Erreur détaillée:", error.response ? error.response.data : error.message);
      toast.error("Erreur lors de la suppression de la catégorie");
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
        <th scope="col">Action</th>
      </tr>
    </thead>
    <tbody>
      {categories.map((categorie, index) => (
        <tr key={categorie.id}>
          <th scope="row">{index + 1}</th>
          <td>{categorie.nom}</td>
          <td>
              <Link to={`/categories/view/${categorie.id}`} className='btn btn-primary mx-2'>View</Link>
              <Link to={`/categories/edit/${categorie.id}`} className='btn btn-outline-primary mx-2'>Edit</Link>
                <button className='btn btn-danger mx-2' onClick={() => deleteCategorie(categorie.id)}>Delete</button>
            </td>
        </tr>
      ))}
    </tbody>
  </table>
      
    </div>
    </div>
  )
}



