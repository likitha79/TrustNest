import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  setPersistence,
  browserLocalPersistence,
} from 'firebase/auth';
import { clientEnv, isFirebaseConfigured } from './env.js';

/**
 * Firebase Web SDK bootstrap. Initialized lazily and guarded by
 * `isFirebaseConfigured` so the app still builds and the landing page renders
 * when Firebase env vars are absent (e.g. before credentials are provisioned).
 */
let app = null;
let authInstance = null;

if (isFirebaseConfigured) {
  app = getApps().length ? getApp() : initializeApp(clientEnv.firebase);
  authInstance = getAuth(app);
  // Persist the session across reloads/tabs for "persistent login".
  setPersistence(authInstance, browserLocalPersistence).catch(() => {});
}

export const firebaseApp = app;
export const auth = authInstance;
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

/**
 * Returns the initialized auth instance or throws a friendly error if Firebase
 * is not configured, so callers surface a clear message instead of a crash.
 */
export const getFirebaseAuth = () => {
  if (!authInstance) {
    throw new Error('Authentication is not configured. Please set the Firebase environment variables.');
  }
  return authInstance;
};
