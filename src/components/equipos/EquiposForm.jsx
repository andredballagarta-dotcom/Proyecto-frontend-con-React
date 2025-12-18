/**
 * Formulario para crear y editar equipos
 * Cumple con: RF02 - Ingresar Equipos
 * RNF02 - Diseño del software, RNF03 - Alertas informativas
 */

import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import './EquiposForm.css';

const EquiposForm = ({ 
  equipoId, 
  onSubmit, 
  onCancel, 
  initialData, 
  isLoading 
}) => {
  const [formData, setFormData] = useState({
    descripcion: '',
    procesador: '',
    ram: '',
    ssd: '',
    tipoPantalla: '',
    pulgadas: '',
    notas: '',
    estado: 'almacen'
  });

  const [errors, setErrors] = useState({});

  // Cargar datos iniciales si es edición
  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  // Validar formulario
  const validateForm = () => {
    const newErrors = {};

    if (!formData.descripcion.trim()) {
      newErrors.descripcion = 'La descripción es requerida';
    }

    if (!formData.procesador.trim()) {
      newErrors.procesador = 'El procesador es requerido';
    }

    if (!formData.ram) {
      newErrors.ram = 'La RAM es requerida';
    } else if (isNaN(formData.ram) || formData.ram <= 0) {
      newErrors.ram = 'La RAM debe ser un número válido';
    }

    if (!formData.ssd) {
      newErrors.ssd = 'El almacenamiento SSD es requerido';
    } else if (isNaN(formData.ssd) || formData.ssd <= 0) {
      newErrors.ssd = 'El SSD debe ser un número válido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Manejar cambios en los campos
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Limpiar error del campo
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Manejar envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Por favor, complete todos los campos requeridos');
      return;
    }

    onSubmit(formData);
  };

  return (
    <div className="equipos-form-container">
      <h3>{equipoId ? 'Editar Equipo' : 'Nuevo Equipo'}</h3>

      <form onSubmit={handleSubmit} className="equipos-form">
        {/* Descripción */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="descripcion">
              Descripción del Equipo <span className="required">*</span>
            </label>
            <input
              type="text"
              id="descripcion"
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              className={errors.descripcion ? 'input-error' : ''}
              placeholder="Ej: Laptop Dell Latitude 5420"
              disabled={isLoading}
            />
            {errors.descripcion && (
              <span className="error-message">{errors.descripcion}</span>
            )}
          </div>
        </div>

        {/* Especificaciones técnicas */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="procesador">
              Procesador <span className="required">*</span>
            </label>
            <input
              type="text"
              id="procesador"
              name="procesador"
              value={formData.procesador}
              onChange={handleChange}
              className={errors.procesador ? 'input-error' : ''}
              placeholder="Ej: Intel Core i5-10210U"
              disabled={isLoading}
            />
            {errors.procesador && (
              <span className="error-message">{errors.procesador}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="ram">
              RAM (GB) <span className="required">*</span>
            </label>
            <input
              type="number"
              id="ram"
              name="ram"
              value={formData.ram}
              onChange={handleChange}
              className={errors.ram ? 'input-error' : ''}
              placeholder="Ej: 16"
              min="1"
              disabled={isLoading}
            />
            {errors.ram && (
              <span className="error-message">{errors.ram}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="ssd">
              SSD (GB) <span className="required">*</span>
            </label>
            <input
              type="number"
              id="ssd"
              name="ssd"
              value={formData.ssd}
              onChange={handleChange}
              className={errors.ssd ? 'input-error' : ''}
              placeholder="Ej: 512"
              min="1"
              disabled={isLoading}
            />
            {errors.ssd && (
              <span className="error-message">{errors.ssd}</span>
            )}
          </div>
        </div>

        {/* Pantalla */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="tipoPantalla">Tipo de Pantalla</label>
            <select
              id="tipoPantalla"
              name="tipoPantalla"
              value={formData.tipoPantalla}
              onChange={handleChange}
              disabled={isLoading}
            >
              <option value="">Seleccione...</option>
              <option value="HD">HD (1366x768)</option>
              <option value="Full HD">Full HD (1920x1080)</option>
              <option value="2K">2K (2560x1440)</option>
              <option value="4K">4K (3840x2160)</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="pulgadas">Pulgadas</label>
            <input
              type="text"
              id="pulgadas"
              name="pulgadas"
              value={formData.pulgadas}
              onChange={handleChange}
              placeholder="Ej: 15.6"
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Notas adicionales */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="notas">Notas Adicionales</label>
            <textarea
              id="notas"
              name="notas"
              value={formData.notas}
              onChange={handleChange}
              rows="4"
              placeholder="Observaciones o detalles adicionales..."
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Botones de acción */}
        <div className="form-actions">
          <button
            type="button"
            onClick={onCancel}
            className="btn-secondary"
            disabled={isLoading}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn-primary"
            disabled={isLoading}
          >
            {isLoading ? 'Guardando...' : 'Guardar Equipo'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EquiposForm;
