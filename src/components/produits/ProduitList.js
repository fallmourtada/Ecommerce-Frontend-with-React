import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

export default function ProduitList() {
  const [produits,setProduits] = useState(['']);

  const loadProduits = async () => {
      try {
        const result = await axios.get("http://localhost:8086/api/v1/produits");
        setProduits(result.data);
      } catch (error) {
        console.error("Erreur lors du chargement des produits", error);
      }
    }

  
       useEffect(() => {
          loadProduits();
      }, []);





  const deleteProduit = async (id) => {
    try {
      console.log("Tentative de suppression de la catégorie avec ID:", id);
      console.log("Token actuel:", localStorage.getItem('token'));
      
      const response = await axios.delete(`http://localhost:8086/api/v1/produits/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      console.log("Réponse de suppression:", response);
      loadProduits();
      toast.success("Produit supprimé avec succès !");
    } catch (error) {
      console.error("Erreur détaillée:", error.response ? error.response.data : error.message);
      toast.error("Erreur lors de la suppression du produit");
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
        {/* <th scope="col">Description</th> */}
        <th scope="col">Categorie</th>
        <th scope="col">Prix</th>
        <th scope="col">Stock</th>
        <th scope="col">Action</th>
      </tr>
    </thead>
    <tbody>
      {produits.map((produit, index) => (
        <tr key={produit.id}>
          <th scope="row">{index + 1}</th>
          <td>{produit.nom}</td>
          {/* <td>{produit.categorieDTO && produit.categorieDTO.nom ? produit.categorieDTO.nom : 'Non catégorisé'}</td> */}
              <td>{produit.categorieDTO && produit.categorieDTO.nom ? produit.categorieDTO.nom : 'Non catégorisé'}</td>
          <td>{produit.prix}</td>
          <td>{produit.stock}</td>

          <td>
              <Link to={`/produits/view/${produit.id}`} className='btn btn-primary mx-2'>View</Link>
              <Link to={`/produits/edit/${produit.id}`} className='btn btn-outline-primary mx-2'>Edit</Link>
                <button className='btn btn-danger mx-2' onClick={() => deleteProduit(produit.id)}>Delete</button>
            </td>
        </tr>
      ))}
    </tbody>
  </table>
      
    </div>
    </div>
  )
}



