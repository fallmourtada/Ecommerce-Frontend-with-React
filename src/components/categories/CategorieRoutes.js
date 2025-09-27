import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Categorielist from './Categorielist';
import AddCategorie from './AddCategorie';
import EditCategorie from './EditCategorie';


const CategorieRoutes = () => {
  console.log("CategorieRoutes component rendered");
  return (
    <Routes>
      <Route path="/" element={<Categorielist />} />
      <Route path="/list" element={<Categorielist />} />
      <Route path="/add" element={<AddCategorie />} />
      <Route path="/edit/:id" element={<EditCategorie/>} />
      {/* <Route path="/view/:id" element={<ViewUser />} />  */}
    </Routes>
  );
};

export default CategorieRoutes;