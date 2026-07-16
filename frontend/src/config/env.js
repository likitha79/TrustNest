/**
 * Centralized access to client-side environment configuration. Vite exposes
 * only variables prefixed with VITE_. Keep all reads here so no component
 * touches import.meta.env directly.
 */
export const clientEnv = {
  backendUrl: import.meta.env.VITE_BACKEND_URL ?? 'http://localhost:5000',
  firebase: {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY ?? '',
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? '',
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? '',
  },
};
