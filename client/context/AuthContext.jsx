import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import * as Speech from 'expo-speech';

import LoadingScreen from '../components/LoadingScreen';
import { ApiError, setUnauthorizedHandler } from '../services/api';
import { getCurrentUserRequest, loginRequest, registerRequest } from '../services/authService';
import { clearStoredToken, getStoredToken, storeToken } from '../storage/secureSession';
import { useLanguage } from './LanguageContext';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { t } = useLanguage();
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [sessionError, setSessionError] = useState(null);

  const logout = useCallback(async () => {
    await Speech.stop();
    setToken(null);
    setUser(null);
    setSessionError(null);
    await clearStoredToken();
  }, []);

  const acceptSession = useCallback(async (session) => {
    await storeToken(session.token);
    setToken(session.token);
    setUser(session.user);
    setSessionError(null);
    return session.user;
  }, []);

  const login = useCallback(
    async (credentials) => acceptSession(await loginRequest(credentials)),
    [acceptSession]
  );

  const register = useCallback(
    async (registration) => acceptSession(await registerRequest(registration)),
    [acceptSession]
  );

  const refreshUser = useCallback(async () => {
    if (!token) return null;
    const response = await getCurrentUserRequest(token);
    setUser(response.user);
    setSessionError(null);
    return response.user;
  }, [token]);

  useEffect(() => {
    setUnauthorizedHandler(() => logout());
    return () => setUnauthorizedHandler(undefined);
  }, [logout]);

  useEffect(() => {
    let active = true;
    const restoreSession = async () => {
      try {
        const storedToken = await getStoredToken();
        if (!storedToken) return;
        const response = await getCurrentUserRequest(storedToken);
        if (active) {
          setToken(storedToken);
          setUser(response.user);
        }
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) await clearStoredToken();
        if (active) setSessionError(error.message);
      } finally {
        if (active) setIsInitializing(false);
      }
    };

    restoreSession();
    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(
    () => ({
      isAuthenticated: Boolean(token && user),
      login,
      logout,
      refreshUser,
      register,
      sessionError,
      token,
      user
    }),
    [login, logout, refreshUser, register, sessionError, token, user]
  );

  if (isInitializing) return <LoadingScreen label={t('common.loading')} />;
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
