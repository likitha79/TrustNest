import admin from 'firebase-admin';
import { env } from './env.js';
import { logger } from '../utils/logger.js';

let firebaseApp = null;

/**
 * Lazily initializes the Firebase Admin SDK using service-account credentials
 * from the environment. Returns null when credentials are absent so the API
 * can boot without Firebase during early development.
 */
export const initFirebase = () => {
  if (firebaseApp) return firebaseApp;

  const { projectId, clientEmail, privateKey } = env.firebase;
  if (!projectId || !clientEmail || !privateKey) {
    logger.warn('Firebase credentials not fully set — Firebase Admin disabled.');
    return null;
  }

  firebaseApp = admin.initializeApp({
    credential: admin.credential.cert({ projectId, clientEmail, privateKey }),
  });
  logger.info('Firebase Admin initialized.');
  return firebaseApp;
};

export const getFirebaseAuth = () => {
  const app = initFirebase();
  return app ? admin.auth(app) : null;
};

export const isFirebaseEnabled = () => firebaseApp !== null;
