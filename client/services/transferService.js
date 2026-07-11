import { apiRequest } from './api';

export const getTransfersRequest = (token) => apiRequest('/transfers', { token });

export const createTransferRequest = (token, transfer) =>
  apiRequest('/transfers', { method: 'POST', body: transfer, token });
