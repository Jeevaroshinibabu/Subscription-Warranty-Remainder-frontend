import api from './api';

export const getSubscriptions = (params) => api.get('/subscriptions', { params }).then((res) => res.data);
export const getSubscriptionById = (id) => api.get(`/subscriptions/${id}`).then((res) => res.data);
export const createSubscription = (data) => api.post('/subscriptions', data).then((res) => res.data);
export const updateSubscription = (id, data) => api.put(`/subscriptions/${id}`, data).then((res) => res.data);
export const deleteSubscription = (id) => api.delete(`/subscriptions/${id}`).then((res) => res.data);

export const addChecklistItem = (id, stepText) =>
  api.post(`/subscriptions/${id}/checklist`, { stepText }).then((res) => res.data);
export const toggleChecklistItem = (id, itemId) =>
  api.patch(`/subscriptions/${id}/checklist/${itemId}`).then((res) => res.data);
export const deleteChecklistItem = (id, itemId) =>
  api.delete(`/subscriptions/${id}/checklist/${itemId}`).then((res) => res.data);
