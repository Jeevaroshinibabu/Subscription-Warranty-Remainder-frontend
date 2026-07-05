import api from './api';

export const getWarranties = (params) => api.get('/warranties', { params }).then((res) => res.data);
export const getWarrantyById = (id) => api.get(`/warranties/${id}`).then((res) => res.data);
export const createWarranty = (data) => api.post('/warranties', data).then((res) => res.data);
export const updateWarranty = (id, data) => api.put(`/warranties/${id}`, data).then((res) => res.data);
export const deleteWarranty = (id) => api.delete(`/warranties/${id}`).then((res) => res.data);
