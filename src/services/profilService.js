import api from './api';

export const profilService = {
  getProfil: () => api.get('/profil'),
  updateProfil: (data) => api.put('/profil', data),
};
