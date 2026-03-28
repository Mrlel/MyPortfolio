import api from './api';

export const competenceService = {
  getAllCompetences: () => api.get('/competences'),
  getCompetencesByCategory: () => api.get('/competences/by-category'),
  createCompetence: (data) => api.post('/competences', data),
  updateCompetence: (id, data) => api.put(`/competences/${id}`, data),
  deleteCompetence: (id) => api.delete(`/competences/${id}`),
};
