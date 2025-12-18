/**
 * Página de gestión de usuarios
 * Cumple con: RF03 - Registros de usuarios, RF08 - Gestionar Usuarios
 */

import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';

const Usuarios = () => {
  const { user, logout } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div>
      <Navbar user={user} onLogout={logout} />
      <Sidebar userPermissions={user.permissions} />
      
      <div style={{ marginLeft: '260px', marginTop: '70px', padding: '2rem' }}>
        <h1>Gestión de Usuarios</h1>
        <p>Módulo de usuarios administrativos en construcción...</p>
        <p>Aquí irá el formulario de creación de usuarios y tabla de usuarios</p>
      </div>
    </div>
  );
};

export default Usuarios;
