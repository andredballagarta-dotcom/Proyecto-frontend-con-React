/**
 * Configuración base para peticiones HTTP
 * Cumple con: RNF06 - Almacenamiento por servidor
 * RNF08 - Seguridad de la información, RNF09 - Tiempo de respuesta
 */

import axios from 'axios';
import { toast } from 'react-toastify';

// URL base del servidor (ajustar según configuración)
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Crear instancia de axios
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 segundos
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor para agregar token de autenticación
api.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('eleodora_user') || '{}');
    if (user.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para manejar errores de respuesta
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expirado o inválido
      localStorage.removeItem('eleodora_user');
      window.location.href = '/login';
      toast.error('Sesión expirada. Por favor, inicie sesión nuevamente');
    } else if (error.response?.status === 403) {
      toast.error('No tiene permisos para realizar esta acción');
    } else if (error.response?.status >= 500) {
      toast.error('Error del servidor. Intente nuevamente más tarde');
    }
    return Promise.reject(error);
  }
);

export default api;
