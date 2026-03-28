import api from './api';

export const formationService = {
  getAllFormations: () => api.get('/formations'),
  createFormation: (data) => api.post('/formations', data),
  updateFormation: (id, data) => api.put(`/formations/${id}`, data),
  deleteFormation: (id) => api.delete(`/formations/${id}`),
};
