/**
 * Página de Login
 * Cumple con: RF01 - Inicio de sesión
 */

import React, { useState, useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import LoginForm from '../components/auth/LoginForm';
import { toast } from 'react-toastify';

const Login = () => {
  const { user, login } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Si ya está autenticado, redirigir al dashboard
  if (user) {
    return <Navigate to="/dashboard" />;
  }

  const handleLogin = async (credentials) => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      // Simulación de login (reemplazar con API real)
      // En producción, aquí harías: await api.post('/auth/login', credentials)
      
      // Simular delay de red
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Datos de usuario simulados
      const userData = {
        id: 1,
        nombre: 'Michael Steven Ramirez',
        email: credentials.usuario,
        role: 'Administrador',
        permissions: ['all'],
        token: 'fake-jwt-token-123'
      };

      login(userData);
      toast.success('¡Bienvenido al Sistema Eleodora!');
    } catch (error) {
      setErrorMessage('Usuario o contraseña incorrectos');
      toast.error('Error al iniciar sesión');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LoginForm
      onSubmit={handleLogin}
      isLoading={isLoading}
      errorMessage={errorMessage}
      logo="/logo-eleodora.png"
    />
  );
};

export default Login;
