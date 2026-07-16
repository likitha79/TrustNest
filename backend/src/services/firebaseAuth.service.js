import { getFirebaseAuth } from '../config/firebase.js';
import { ApiError } from '../utils/ApiError.js';

/**
 * Thin wrapper over Firebase Admin auth. Isolates the SDK so controllers depend
 * on a small, testable surface and get consistent ApiError failures.
 */
const requireAuthClient = () => {
  const auth = getFirebaseAuth();
  if (!auth) {
    throw ApiError.internal('Firebase Admin is not configured on the server.');
  }
  return auth;
};

/**
 * Verifies a Firebase ID token minted by the client SDK and returns its decoded
 * claims (uid, email, email_verified, name, picture, provider, …).
 */
export const verifyIdToken = async (idToken) => {
  if (!idToken) {
    throw ApiError.unauthorized('Missing Firebase ID token.');
  }
  try {
    return await requireAuthClient().verifyIdToken(idToken, true);
  } catch {
    throw ApiError.unauthorized('Invalid or expired Firebase ID token.');
  }
};

/**
 * Returns the sign-in provider id from a decoded token (e.g. 'password',
 * 'google.com'), defaulting to 'password'.
 */
export const getProviderId = (decoded) =>
  decoded?.firebase?.sign_in_provider ?? 'password';

/**
 * Permanently deletes the Firebase user. Ignores "user not found" so account
 * deletion is idempotent even if the Firebase record is already gone.
 */
export const deleteFirebaseUser = async (firebaseUID) => {
  try {
    await requireAuthClient().deleteUser(firebaseUID);
  } catch (error) {
    if (error?.code !== 'auth/user-not-found') {
      throw error;
    }
  }
};
