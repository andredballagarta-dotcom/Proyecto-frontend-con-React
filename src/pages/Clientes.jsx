/**
 * Página de gestión de clientes
 * Cumple con: RF04 - Gestionar Clientes
 */

import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';

const Clientes = () => {
  const { user, logout } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div>
      <Navbar user={user} onLogout={logout} />
      <Sidebar userPermissions={user.permissions} />
      
      <div style={{ marginLeft: '260px', marginTop: '70px', padding: '2rem' }}>
        <h1>Gestión de Clientes</h1>
        <p>Módulo de clientes en construcción...</p>
        <p>Aquí irá el formulario y tabla de clientes</p>
      </div>
    </div>
  );
};

export default Clientes;
