import api from './api';

export const getCategories = () => api.get('/categories').then((res) => res.data);
export const createCategory = (data) => api.post('/categories', data).then((res) => res.data);

export const uploadDocument = (formData) =>
  api.post('/documents', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((res) => res.data);
export const getDocumentsByOwner = (ownerType, ownerId) =>
  api.get(`/documents/${ownerType}/${ownerId}`).then((res) => res.data);
export const deleteDocument = (id) => api.delete(`/documents/${id}`).then((res) => res.data);

export const getDashboardSummary = () => api.get('/dashboard/summary').then((res) => res.data);
export const exportReportUrl = () => `${api.defaults.baseURL}/dashboard/export`;

export const getUpcomingReminders = () => api.get('/reminders/upcoming').then((res) => res.data);
