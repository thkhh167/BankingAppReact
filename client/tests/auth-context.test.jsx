import * as SecureStore from 'expo-secure-store';
import { Text } from 'react-native';
import { render, waitFor } from '@testing-library/react-native';

import { AuthProvider, useAuth } from '../context/AuthContext';
import { ApiError } from '../services/api';
import { getCurrentUserRequest } from '../services/authService';

jest.mock('../context/LanguageContext', () => ({
  useLanguage: () => ({ t: (key) => key })
}));

jest.mock('../services/authService', () => ({
  getCurrentUserRequest: jest.fn(),
  loginRequest: jest.fn(),
  registerRequest: jest.fn()
}));

function Probe() {
  const { isAuthenticated, user } = useAuth();
  return <Text>{isAuthenticated ? user.firstName : 'signed-out'}</Text>;
}

describe('AuthProvider', () => {
  test('restores a valid stored session', async () => {
    SecureStore.getItemAsync.mockResolvedValue('stored-token');
    getCurrentUserRequest.mockResolvedValue({ user: { id: '1', firstName: 'Dana' } });
    const screen = await render(<AuthProvider><Probe /></AuthProvider>);
    await waitFor(() => expect(screen.getByText('Dana')).toBeTruthy());
    expect(getCurrentUserRequest).toHaveBeenCalledWith('stored-token');
  });

  test('clears an invalid stored token', async () => {
    SecureStore.getItemAsync.mockResolvedValue('expired-token');
    getCurrentUserRequest.mockRejectedValue(new ApiError('Expired', 401));
    const screen = await render(<AuthProvider><Probe /></AuthProvider>);
    await waitFor(() => expect(screen.getByText('signed-out')).toBeTruthy());
    await waitFor(() => expect(SecureStore.deleteItemAsync).toHaveBeenCalled());
  });
});
