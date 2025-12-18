/**
 * Página de gestión de equipos
 */

import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';

const Equipos = () => {
  const { user, logout } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div>
      <Navbar user={user} onLogout={logout} />
      <Sidebar userPermissions={user.permissions} />
      
      <div style={{ marginLeft: '260px', marginTop: '70px', padding: '2rem' }}>
        <h1>Gestión de Equipos</h1>
        <p>Módulo en construcción...</p>
      </div>
    </div>
  );
};

export default Equipos;
