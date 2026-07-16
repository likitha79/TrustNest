import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AuthContext } from './authContextValue.js';
import {
  setAuthTokenGetter,
  setAuthRefreshHandler,
} from '../services/apiClient.js';
import * as authService from '../services/authService.js';
import {
  saveTokens,
  clearTokens,
  getAccessToken,
  getRefreshToken,
  setAccessToken,
} from '../utils/tokenStorage.js';

/**
 * Global authentication state (Context API). Owns the current user, the JWT
 * lifecycle (persist / restore / refresh) and the high-level auth actions used
 * across the app. Sign-in flows go through `authService`, which bridges
 * Firebase identity with the backend token exchange.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // 'loading' until the initial session-restore attempt completes.
  const [status, setStatus] = useState('loading');
  const initialized = useRef(false);

  const clearSession = useCallback(() => {
    clearTokens();
    setUser(null);
    setStatus('unauthenticated');
  }, []);

  // Wire the Axios auth hooks once: token getter + transparent refresh.
  useEffect(() => {
    setAuthTokenGetter(() => getAccessToken());
    setAuthRefreshHandler(async () => {
      const refreshToken = getRefreshToken();
      if (!refreshToken) return null;
      const accessToken = await authService.refreshAccessToken(refreshToken);
      setAccessToken(accessToken);
      return accessToken;
    });
  }, []);

  // Restore a persisted session on first load.
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const restore = async () => {
      if (!getAccessToken()) {
        setStatus('unauthenticated');
        return;
      }
      try {
        const profile = await authService.fetchProfile();
        setUser(profile);
        setStatus('authenticated');
      } catch {
        clearSession();
      }
    };

    restore();
  }, [clearSession]);

  const applySession = useCallback(({ user: nextUser, tokens }, remember = true) => {
    saveTokens(tokens, remember);
    setUser(nextUser);
    setStatus('authenticated');
    return nextUser;
  }, []);

  const signup = useCallback(
    async (form) => applySession(await authService.registerWithEmail(form), true),
    [applySession]
  );

  const login = useCallback(
    async (credentials, remember = true) =>
      applySession(await authService.loginWithEmail(credentials), remember),
    [applySession]
  );

  const loginWithGoogle = useCallback(
    async (remember = true) => applySession(await authService.loginWithGoogle(), remember),
    [applySession]
  );

  const logout = useCallback(async () => {
    await authService.logoutBackend();
    try {
      await authService.firebaseSignOut();
    } catch {
      // ignore — clearing local session below is what matters
    }
    clearSession();
  }, [clearSession]);

  const refreshVerification = useCallback(async () => {
    const result = await authService.refreshVerificationStatus();
    setUser(result.user);
    return result.emailVerified;
  }, []);

  const updateProfile = useCallback(async (updates) => {
    const updated = await authService.saveProfile(updates);
    setUser(updated);
    return updated;
  }, []);

  const deleteAccount = useCallback(async () => {
    await authService.deleteAccount();
    try {
      await authService.firebaseSignOut();
    } catch {
      // ignore
    }
    clearSession();
  }, [clearSession]);

  const value = useMemo(
    () => ({
      user,
      status,
      isLoading: status === 'loading',
      isAuthenticated: status === 'authenticated',
      isEmailVerified: Boolean(user?.emailVerified),
      signup,
      login,
      loginWithGoogle,
      logout,
      refreshVerification,
      resendVerification: authService.resendVerificationEmail,
      requestPasswordReset: authService.requestPasswordReset,
      updateProfile,
      deleteAccount,
      setUser,
    }),
    [
      user,
      status,
      signup,
      login,
      loginWithGoogle,
      logout,
      refreshVerification,
      updateProfile,
      deleteAccount,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
