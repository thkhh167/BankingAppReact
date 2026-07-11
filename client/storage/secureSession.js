import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'banking_app_token';

export const getStoredToken = () => SecureStore.getItemAsync(TOKEN_KEY);
export const storeToken = (token) => SecureStore.setItemAsync(TOKEN_KEY, token);
export const clearStoredToken = () => SecureStore.deleteItemAsync(TOKEN_KEY);
