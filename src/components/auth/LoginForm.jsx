/**
 * Componente de formulario de inicio de sesión
 * Cumple con: RF01 - Inicio de sesión, RNF02 - Diseño del software
 * RNF07 - Permisos de usuarios, RNF08 - Seguridad de la información
 */

import React, { useState } from 'react';
import { toast } from 'react-toastify';
import './LoginForm.css';

const LoginForm = ({ onSubmit, isLoading, errorMessage, logo }) => {
  const [credentials, setCredentials] = useState({
    usuario: '',
    password: '',
    recordar: false
  });

  const [errors, setErrors] = useState({});

  // Validar campos del formulario
  const validateForm = () => {
    const newErrors = {};

    if (!credentials.usuario.trim()) {
      newErrors.usuario = 'El usuario es requerido';
    }

    if (!credentials.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (credentials.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Manejar cambios en los campos
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Limpiar error del campo cuando el usuario escribe
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Manejar envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Por favor, complete todos los campos correctamente');
      return;
    }

    onSubmit(credentials);
  };

  return (
    <div className="login-form-container">
      <div className="login-card">
        {/* Logo de Eleodora */}
        {logo && (
          <div className="login-logo">
            <img src={logo} alt="Sistema Eleodora" />
          </div>
        )}

        <h2 className="login-title">Sistema Eleodora</h2>
        <p className="login-subtitle">Gestión de Almacén de Equipos</p>

        <form onSubmit={handleSubmit} className="login-form">
          {/* Campo de usuario */}
          <div className="form-group">
            <label htmlFor="usuario">Usuario o Correo</label>
            <input
              type="text"
              id="usuario"
              name="usuario"
              value={credentials.usuario}
              onChange={handleChange}
              className={errors.usuario ? 'input-error' : ''}
              placeholder="Ingrese su usuario"
              disabled={isLoading}
            />
            {errors.usuario && (
              <span className="error-message">{errors.usuario}</span>
            )}
          </div>

          {/* Campo de contraseña */}
          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              className={errors.password ? 'input-error' : ''}
              placeholder="Ingrese su contraseña"
              disabled={isLoading}
            />
            {errors.password && (
              <span className="error-message">{errors.password}</span>
            )}
          </div>

          {/* Checkbox recordar sesión */}
          <div className="form-group-checkbox">
            <input
              type="checkbox"
              id="recordar"
              name="recordar"
              checked={credentials.recordar}
              onChange={handleChange}
              disabled={isLoading}
            />
            <label htmlFor="recordar">Recordar sesión</label>
          </div>

          {/* Mensaje de error general */}
          {errorMessage && (
            <div className="alert alert-error">
              {errorMessage}
            </div>
          )}

          {/* Botón de envío */}
          <button
            type="submit"
            className="btn-primary"
            disabled={isLoading}
          >
            {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
