import React from 'react';
import { Route, Routes } from 'react-router-dom';
import UserList from './Userlist';
import AddUser from './AddUser';
import EditUser from './EditUser';
import ViewUser from './ViewUser';

const UserRoutes = () => {
  console.log("UserRoutes component rendered");
  return (
    <Routes>
      <Route path="/" element={<UserList />} />
      <Route path="/list" element={<UserList />} />
      <Route path="/add" element={<AddUser />} />
      <Route path="/edit/:id" element={<EditUser />} />
      <Route path="/view/:id" element={<ViewUser />} /> 
    </Routes>
  );
};

export default UserRoutes;
