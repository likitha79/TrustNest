import axios from 'axios';
import { clientEnv } from '../config/env.js';

/**
 * Shared Axios instance. A single place to configure the base URL, timeouts
 * and interceptors so every feature service stays consistent. An auth-token
 * interceptor is wired here but reads from a pluggable getter so the token
 * source can be swapped when authentication lands in a later phase.
 */
export const apiClient = axios.create({
  baseURL: `${clientEnv.backendUrl}/api/v1`,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

let authTokenGetter = () => null;

export const setAuthTokenGetter = (getter) => {
  authTokenGetter = getter;
};

apiClient.interceptors.request.use((config) => {
  const token = authTokenGetter();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ?? error.message ?? 'Unexpected network error.';
    return Promise.reject(new Error(message));
  }
);
