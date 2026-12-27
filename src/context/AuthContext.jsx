import { useCallback, useEffect, useMemo, useState } from 'react';
import { AuthContext } from './authStore';
import { authService } from '@/services/authService';
import { UNAUTHORIZED_EVENT } from '@/services/apiClient';
import { notify } from '@/components/feedback/toast';

/**
 * Centralized customer authentication state provider.
 * Coordinates session hydration, expiration detection, login, registration,
 * profile updates, and logout without storing plaintext passwords or fake JWTs.
 */
export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(null);
  const [sessionExpiresAt, setSessionExpiresAt] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [sessionExpiredNotice, setSessionExpiredNotice] = useState(false);

  // Hydrate active session on initial app load
  useEffect(() => {
    let active = true;
    authService
      .restoreSession()
      .then((result) => {
        if (!active) return;
        setCustomer(result.customer || null);
        setSessionExpiresAt(result.sessionExpiresAt || null);
        if (result.expired) {
          setSessionExpiredNotice(true);
          notify.info('Your previous session expired. Please sign in again.');
        }
        setAuthLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setCustomer(null);
        setAuthLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  // Handle backend 401 Unauthorized responses globally by clearing stale sessions
  useEffect(() => {
    const handleUnauthorized = () => {
      authService.logout();
      setCustomer(null);
      setSessionExpiresAt(null);
      setSessionExpiredNotice(true);
    };
    window.addEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
  }, []);

  // Automatically log out if an active mock session crosses its expiration timestamp
  useEffect(() => {
    if (!customer || !sessionExpiresAt) return undefined;
    const remainingMs = sessionExpiresAt - Date.now();
    if (remainingMs <= 0) {
      authService.logout();
      setCustomer(null);
      setSessionExpiresAt(null);
      setSessionExpiredNotice(true);
      notify.info('Your session has expired. Please sign in again.');
      return undefined;
    }

    const cappedDelay = Math.min(remainingMs, 2147483647);
    const timer = window.setTimeout(() => {
      authService.logout();
      setCustomer(null);
      setSessionExpiresAt(null);
      setSessionExpiredNotice(true);
      notify.info('Your session has expired. Please sign in again.');
    }, cappedDelay);

    return () => window.clearTimeout(timer);
  }, [customer, sessionExpiresAt]);

  const login = useCallback(async ({ email, password, rememberMe = false }) => {
    const result = await authService.login({ email, password, rememberMe });
    setCustomer(result.customer);
    setSessionExpiresAt(result.sessionExpiresAt || null);
    setSessionExpiredNotice(false);
    return result;
  }, []);

  const register = useCallback(async ({ fullName, email, phone, password }) => {
    const result = await authService.register({ fullName, email, phone, password });
    setCustomer(result.customer);
    setSessionExpiresAt(result.sessionExpiresAt || null);
    setSessionExpiredNotice(false);
    return result;
  }, []);

  const logout = useCallback(async ({ silent = false } = {}) => {
    await authService.logout();
    setCustomer(null);
    setSessionExpiresAt(null);
    if (!silent) {
      notify.info('You have been signed out.');
    }
  }, []);

  const updateProfile = useCallback(
    async (updates) => {
      if (!customer?.id) {
        throw { status: 401, message: 'You must be signed in to update your profile.' };
      }
      const result = await authService.updateProfile(customer.id, updates);
      setCustomer(result.customer);
      return result;
    },
    [customer?.id]
  );

  const changePassword = useCallback(
    async ({ currentPassword, newPassword }) => {
      if (!customer?.email) {
        throw { status: 401, message: 'You must be signed in to change your password.' };
      }
      return authService.changePassword({
        email: customer.email,
        currentPassword,
        newPassword,
      });
    },
    [customer?.email]
  );

  const value = useMemo(
    () => ({
      customer,
      isAuthenticated: Boolean(customer),
      authLoading,
      sessionExpiresAt,
      sessionExpiredNotice,
      isMockAuth: authService.isMockMode,
      clearExpiredNotice: () => setSessionExpiredNotice(false),
      login,
      register,
      logout,
      updateProfile,
      changePassword,
    }),
    [
      customer,
      authLoading,
      sessionExpiresAt,
      sessionExpiredNotice,
      login,
      register,
      logout,
      updateProfile,
      changePassword,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
