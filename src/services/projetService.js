import api from './api';

export const projetService = {
  getAllProjets: () => api.get('/projets'),
  getFeaturedProjets: () => api.get('/projets/featured'),
  getProjet: (id) => api.get(`/projets/${id}`),
  createProjet: (data) => api.post('/projets', data),
  updateProjet: (id, data) => api.put(`/projets/${id}`, data),
  deleteProjet: (id) => api.delete(`/projets/${id}`),
};
