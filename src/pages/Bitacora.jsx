/**
 * Página de visualización de bitácoras
 * Cumple con: RF07 - Gestionar Bitácoras
 */

import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';

const Bitacora = () => {
  const { user, logout } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div>
      <Navbar user={user} onLogout={logout} />
      <Sidebar userPermissions={user.permissions} />
      
      <div style={{ marginLeft: '260px', marginTop: '70px', padding: '2rem' }}>
        <h1>Bitácora del Sistema</h1>
        <p>Historial de cambios y auditoría en construcción...</p>
        <p>Aquí irá la tabla de bitácoras con filtros por fecha y usuario</p>
      </div>
    </div>
  );
};

export default Bitacora;
