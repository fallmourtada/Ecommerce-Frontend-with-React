import React from 'react';
import { Route, Routes } from 'react-router-dom';
import ProduitList from './ProduitList';
import AddProduit from './AddProduit';
import EditProduit from './EditProduit';


const ProduitRoutes = () => {
  console.log("ProduitRoutes component rendered");
  return (
    <Routes>
      <Route path="/" element={<ProduitList />} />
      <Route path="/list" element={<ProduitList />} />
      <Route path="/add" element={<AddProduit />} />
      <Route path="/edit/:id" element={<EditProduit/>} />
      {/* <Route path="/view/:id" element={<ViewUser />} />  */}
    </Routes>
  );
};

export default ProduitRoutes;