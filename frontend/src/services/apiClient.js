import axios from 'axios';
import { clientEnv } from '../config/env.js';

/**
 * Shared Axios instance. A single place to configure the base URL, timeouts
 * and interceptors so every feature service stays consistent.
 *
 * Auth is wired through pluggable hooks (set by the AuthProvider) to avoid a
 * circular dependency between this module and the auth layer:
 *  - `authTokenGetter`   supplies the current access token per request.
 *  - `authRefreshHandler` mints a fresh access token after a 401, enabling a
 *    single transparent retry.
 */
export const apiClient = axios.create({
  baseURL: `${clientEnv.backendUrl}/api/v1`,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

let authTokenGetter = () => null;
let authRefreshHandler = null;

export const setAuthTokenGetter = (getter) => {
  authTokenGetter = getter;
};

export const setAuthRefreshHandler = (handler) => {
  authRefreshHandler = handler;
};

apiClient.interceptors.request.use((config) => {
  const token = authTokenGetter();
  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config ?? {};
    const status = error.response?.status;

    // Attempt a single transparent refresh-and-retry on an expired token.
    // Skip for the refresh call itself to avoid an infinite loop.
    if (
      status === 401 &&
      authRefreshHandler &&
      !originalRequest._retried &&
      !originalRequest._skipAuthRefresh
    ) {
      originalRequest._retried = true;
      try {
        const newToken = await authRefreshHandler();
        if (newToken) {
          originalRequest.headers = {
            ...originalRequest.headers,
            Authorization: `Bearer ${newToken}`,
          };
          return apiClient(originalRequest);
        }
      } catch {
        // Fall through to the normalized rejection below.
      }
    }

    const normalized = new Error(
      error.response?.data?.message ?? error.message ?? 'Unexpected network error.'
    );
    normalized.status = status;
    normalized.details = error.response?.data?.details ?? null;
    return Promise.reject(normalized);
  }
);
