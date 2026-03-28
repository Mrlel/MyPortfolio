import api from './api';

export const experienceService = {
  getAllExperiences: () => api.get('/experiences'),
  createExperience: (data) => api.post('/experiences', data),
  updateExperience: (id, data) => api.put(`/experiences/${id}`, data),
  deleteExperience: (id) => api.delete(`/experiences/${id}`),
};
