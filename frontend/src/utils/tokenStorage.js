/**
 * Persists auth tokens in the browser. "Remember me" selects localStorage
 * (survives browser restarts) vs sessionStorage (cleared when the tab closes).
 * A pointer key records which storage holds the active session so it can be
 * restored on reload.
 */
const ACCESS_KEY = 'trustnest-access-token';
const REFRESH_KEY = 'trustnest-refresh-token';
const PERSIST_KEY = 'trustnest-persist';

const stores = () => [window.localStorage, window.sessionStorage];

export const saveTokens = ({ accessToken, refreshToken }, remember = true) => {
  if (typeof window === 'undefined') return;
  const target = remember ? window.localStorage : window.sessionStorage;
  const other = remember ? window.sessionStorage : window.localStorage;
  other.removeItem(ACCESS_KEY);
  other.removeItem(REFRESH_KEY);
  target.setItem(ACCESS_KEY, accessToken);
  if (refreshToken) target.setItem(REFRESH_KEY, refreshToken);
  window.localStorage.setItem(PERSIST_KEY, remember ? 'local' : 'session');
};

const activeStore = () => {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(PERSIST_KEY) === 'session'
    ? window.sessionStorage
    : window.localStorage;
};

export const getAccessToken = () => activeStore()?.getItem(ACCESS_KEY) ?? null;

export const getRefreshToken = () => activeStore()?.getItem(REFRESH_KEY) ?? null;

export const setAccessToken = (accessToken) => {
  activeStore()?.setItem(ACCESS_KEY, accessToken);
};

export const clearTokens = () => {
  if (typeof window === 'undefined') return;
  stores().forEach((store) => {
    store.removeItem(ACCESS_KEY);
    store.removeItem(REFRESH_KEY);
  });
  window.localStorage.removeItem(PERSIST_KEY);
};
