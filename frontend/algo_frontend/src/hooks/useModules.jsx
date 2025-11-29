// src/hooks/useModules.js
import { useState, useEffect } from 'react';
import { modulesAPI } from '../services/api';

export const useModules = () => {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchModules = async () => {
    try {
      setLoading(true);
      const response = await modulesAPI.getAll();
      setModules(response.data);
      setError(null);
    } catch (err) {
      console.error('Erreur chargement modules:', err);
      setError(err.response?.data?.detail || 'Erreur lors du chargement des modules');
    } finally {
      setLoading(false);
    }
  };

  const createModule = async (data) => {
    try {
      const response = await modulesAPI.create(data);
      setModules([...modules, response.data]);
      return { success: true, data: response.data };
    } catch (err) {
      console.error('Erreur création module:', err);
      return { 
        success: false, 
        error: err.response?.data?.detail || 'Erreur lors de la création' 
      };
    }
  };

  const updateModule = async (id, data) => {
    try {
      const response = await modulesAPI.update(id, data);
      setModules(modules.map(m => m.id === id ? response.data : m));
      return { success: true, data: response.data };
    } catch (err) {
      console.error('Erreur modification module:', err);
      return { 
        success: false, 
        error: err.response?.data?.detail || 'Erreur lors de la modification' 
      };
    }
  };

  const deleteModule = async (id) => {
    try {
      await modulesAPI.delete(id);
      setModules(modules.filter(m => m.id !== id));
      return { success: true };
    } catch (err) {
      console.error('Erreur suppression module:', err);
      return { 
        success: false, 
        error: err.response?.data?.detail || 'Erreur lors de la suppression' 
      };
    }
  };

  useEffect(() => {
    fetchModules();
  }, []);

  return { 
    modules, 
    loading, 
    error, 
    refetch: fetchModules,
    createModule,
    updateModule,
    deleteModule
  };
};