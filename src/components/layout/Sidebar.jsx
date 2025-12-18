/**
 * Menú lateral de navegación
 * Cumple con: RF02, RF04, RF05, RF08 - Gestión de módulos
 * RNF02 - Diseño del software, RNF07 - Permisos de usuarios
 */

import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiHome, 
  FiBox, 
  FiUsers, 
  FiSettings, 
  FiFileText,
  FiTool 
} from 'react-icons/fi';
import './Sidebar.css';

const Sidebar = ({ menuItems, activeItem, onItemClick, userPermissions }) => {
  // Menú predefinido con permisos requeridos
  const defaultMenu = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <FiHome />,
      path: '/dashboard',
      permission: null // Acceso para todos
    },
    {
      id: 'equipos',
      label: 'Equipos',
      icon: <FiBox />,
      path: '/equipos',
      permission: 'gestionar_equipos'
    },
    {
      id: 'estados',
      label: 'Estados',
      icon: <FiTool />,
      path: '/estados',
      permission: 'gestionar_estados'
    },
    {
      id: 'clientes',
      label: 'Clientes',
      icon: <FiUsers />,
      path: '/clientes',
      permission: 'gestionar_clientes'
    },
    {
      id: 'usuarios',
      label: 'Usuarios',
      icon: <FiSettings />,
      path: '/usuarios',
      permission: 'gestionar_usuarios'
    },
    {
      id: 'bitacora',
      label: 'Bitácora',
      icon: <FiFileText />,
      path: '/bitacora',
      permission: 'ver_bitacora'
    }
  ];

  const menu = menuItems || defaultMenu;

  // Verificar si el usuario tiene permiso para ver un ítem
  const hasPermission = (permission) => {
    if (!permission) return true;
    return userPermissions?.includes(permission) || userPermissions?.includes('all');
  };

  // Filtrar menú según permisos
  const filteredMenu = menu.filter(item => hasPermission(item.permission));

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <ul className="sidebar-menu">
          {filteredMenu.map(item => (
            <li key={item.id} className="sidebar-item">
              <NavLink
                to={item.path}
                className={({ isActive }) => 
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
                onClick={() => onItemClick?.(item.id)}
              >
                <span className="sidebar-icon">{item.icon}</span>
                <span className="sidebar-label">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
