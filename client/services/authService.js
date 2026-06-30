import { apiRequest } from './api';

export const loginRequest = (credentials) =>
  apiRequest('/auth/login', { method: 'POST', body: credentials });

export const registerRequest = (registration) =>
  apiRequest('/auth/register', { method: 'POST', body: registration });

export const getCurrentUserRequest = (token) =>
  apiRequest('/auth/me', { token });
