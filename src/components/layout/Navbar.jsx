/**
 * Barra de navegación superior
 * Cumple con: RF03 - Registros de usuarios, RF08 - Gestionar Usuarios
 * RNF02 - Diseño del software, RNF07 - Permisos de usuarios
 */

import React from 'react';
import { FiLogOut, FiUser } from 'react-icons/fi';
import './Navbar.css';

const Navbar = ({ user, onLogout, logo }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo y nombre */}
        <div className="navbar-brand">
          {logo && <img src={logo} alt="Eleodora" className="navbar-logo" />}
          <span className="navbar-title">Sistema Eleodora</span>
        </div>

        {/* Información del usuario */}
        <div className="navbar-user">
          <div className="user-info">
            <FiUser className="user-icon" />
            <div className="user-details">
              <span className="user-name">{user?.nombre}</span>
              <span className="user-role">{user?.role}</span>
            </div>
          </div>

          {/* Botón de cerrar sesión */}
          <button 
            onClick={onLogout} 
            className="btn-logout"
            title="Cerrar sesión"
          >
            <FiLogOut />
            <span>Salir</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
