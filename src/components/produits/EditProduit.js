
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
export default function EditProduit() {
  const { id } = useParams();
  const [produit, setProduit] = useState({
    nom: '',
    prix: '',
    description: '',
  });

  const { nom, prix, description } = produit;

  const onInputChange = (e) => {
    setProduit({ ...produit, [e.target.name]: e.target.value });
  };

  const loadProduit = async (id) => {
    const result = await axios.get(`http://localhost:8086/api/v1/produits/${id}`);
    setProduit(result.data);
  };

  useEffect(() => {
    loadProduit(id);
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const updateProduitDTO = {
        nom: produit.nom,
        prix: produit.prix,
        description: produit.description,
      };

      const response = await axios.put(
        `http://localhost:8086/api/v1/produits/${id}`,
        updateProduitDTO,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.data && response.data.id) {
        toast.success('Produit mis à jour avec succès !');
      } else {
        toast.error("Erreur : Réponse inattendue du serveur.");
      }
    } catch (error) {
      toast.error("Une erreur s'est produite. Veuillez réessayer.");
      console.error(
        "Erreur lors de la mise à jour du produit :",
        error.response ? error.response.data : error.message
      );
    }
  };

  return (
    <div>
      <h2>Editer un Produit</h2>
      <form onSubmit={onSubmit}>
        <div>
          <label>Nom</label>
          <input type="text" name="nom" value={nom} onChange={onInputChange} />
        </div>
        <div>
          <label>Prix</label>
          <input type="number" name="prix" value={prix} onChange={onInputChange} />
        </div>
        <div>
          <label>Description</label>
          <textarea name="description" value={description} onChange={onInputChange} />
        </div>
        <button type="submit">Mettre à jour</button>
      </form>
    </div>
  )
}
