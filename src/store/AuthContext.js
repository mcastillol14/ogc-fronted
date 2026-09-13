import { createContext, useEffect, useMemo, useState } from 'react';
import { APP_CONFIG } from '../constants/appConfig';
import { authApi } from '../services/api/authApi';
import { customerApi } from '../services/api/customerApi';
import { decodeToken, isTokenExpired } from '../utils/token';

export const AuthContext = createContext(null);

function readStoredToken() {
  return window.localStorage.getItem(APP_CONFIG.authStorageKey);
}

function persistToken(token) {
  if (!token) {
    window.localStorage.removeItem(APP_CONFIG.authStorageKey);
    return;
  }

  window.localStorage.setItem(APP_CONFIG.authStorageKey, token);
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [isBootstrapping, setIsBootstrapping] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  useEffect(() => {
    const storedToken = readStoredToken();
    const decodedToken = decodeToken(storedToken);

    if (!storedToken || !decodedToken || isTokenExpired(decodedToken)) {
      persistToken(null);
      setIsBootstrapping(false);
      return;
    }

    setToken(storedToken);
    setSession(decodedToken);
    setIsBootstrapping(false);
  }, []);

  useEffect(() => {
    async function loadProfile() {
      if (!token || !session?.userId) {
        setProfile(null);
        return;
      }

      try {
        const nextProfile = await customerApi.getById(session.userId, token);
        setProfile(nextProfile);
      } catch (error) {
        setProfile(null);
      }
    }

    loadProfile();
  }, [session, token]);

  async function login(credentials) {
    const response = await authApi.login(credentials);
    const nextToken = response?.token;
    const nextSession = decodeToken(nextToken);

    persistToken(nextToken);
    setToken(nextToken);
    setSession(nextSession);
    setIsAuthModalOpen(false);
    setAuthMode('login');

    return response;
  }

  /** Registro con auto-login: Shopify no requiere verificación por código. */
  async function register(payload) {
    const response = await authApi.register(payload);
    const nextToken = response?.token;
    const nextSession = decodeToken(nextToken);

    persistToken(nextToken);
    setToken(nextToken);
    setSession(nextSession);
    setIsAuthModalOpen(false);
    setAuthMode('login');

    return response;
  }

  /** Usado por /auth/staff-callback: el token ya lo emitió el backend tras el OAuth de Shopify. */
  function applyToken(nextToken) {
    const nextSession = decodeToken(nextToken);

    persistToken(nextToken);
    setToken(nextToken);
    setSession(nextSession);
    setIsAuthModalOpen(false);
    setAuthMode('login');

    return nextSession;
  }

  async function requestPasswordReset(email) {
    return authApi.requestPasswordReset(email);
  }

  async function confirmPasswordReset(payload) {
    return authApi.confirmPasswordReset(payload);
  }

  function logout() {
    persistToken(null);
    setToken(null);
    setSession(null);
    setProfile(null);
  }

  function openAuthModal(mode = 'login') {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  }

  function closeAuthModal() {
    setIsAuthModalOpen(false);
  }

  const value = useMemo(
    () => ({
      token,
      session,
      profile,
      isBootstrapping,
      isAuthenticated: Boolean(token && session),
      isAuthModalOpen,
      authMode,
      login,
      register,
      applyToken,
      requestPasswordReset,
      confirmPasswordReset,
      logout,
      openAuthModal,
      closeAuthModal,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [token, session, profile, isBootstrapping, isAuthModalOpen, authMode],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}