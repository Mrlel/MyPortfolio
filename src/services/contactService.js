import api from './api';

export const contactService = {
  sendMessage: (data) => api.post('/contact', data),
  getAllMessages: () => api.get('/messages'),
  markAsRead: (id) => api.put(`/messages/${id}/read`),
  deleteMessage: (id) => api.delete(`/messages/${id}`),
};
