import { apiRequest } from './api';

export const getUsersRequest = (token) => apiRequest('/admin/users', { token });
