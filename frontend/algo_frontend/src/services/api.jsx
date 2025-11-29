// src/services/api.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

// Instance axios avec configuration par défaut
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Intercepteur pour ajouter le token JWT à chaque requête
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour gérer les erreurs
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expiré ou invalide
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ==================== ADMIN DASHBOARD ====================
export const adminAPI = {
  // Récupérer toutes les stats du dashboard
  getDashboardStats: () => api.get('/admin/dashboard/'),
};

// ==================== MODULES ====================
export const modulesAPI = {
  // Récupérer tous les modules
  getAll: () => api.get('/modules/'),
  
  // Récupérer un module par ID
  getById: (id) => api.get(`/modules/${id}/`),
  
  // Créer un nouveau module
  create: (data) => api.post('/modules/', data),
  
  // Modifier un module
  update: (id, data) => api.put(`/modules/${id}/`, data),
  
  // Supprimer un module
  delete: (id) => api.delete(`/modules/${id}/`),
};

// ==================== LEÇONS ====================
export const lessonsAPI = {
  getAll: () => api.get('/lessons/'),
  getById: (id) => api.get(`/lessons/${id}/`),
  getByModule: (moduleId) => api.get(`/lessons/?module=${moduleId}`),
  create: (data) => api.post('/lessons/', data),
  update: (id, data) => api.put(`/lessons/${id}/`, data),
  delete: (id) => api.delete(`/lessons/${id}/`),
};

// ==================== QUIZ ====================
export const quizzesAPI = {
  getAll: () => api.get('/quizzes/'),
  getById: (id) => api.get(`/quizzes/${id}/`),
  create: (data) => api.post('/quizzes/', data),
  update: (id, data) => api.put(`/quizzes/${id}/`, data),
  delete: (id) => api.delete(`/quizzes/${id}/`),
};

// ==================== UTILISATEURS ====================
export const usersAPI = {
  getAll: () => api.get('/users/'),
  getById: (id) => api.get(`/users/${id}/`),
  getCurrentUser: () => api.get('/users/me/'),
};

export default api;