import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile as updateFirebaseProfile,
  signOut,
  reload,
} from 'firebase/auth';
import { getFirebaseAuth, googleProvider } from '../config/firebase.js';
import { apiClient } from './apiClient.js';
import { mapFirebaseError } from '../utils/firebaseErrors.js';

/**
 * Bridges Firebase Authentication (identity) with the TrustNest backend (which
 * issues the JWTs used to authorize API calls). Each sign-in flow:
 *   1. authenticates with Firebase on the client,
 *   2. obtains a fresh Firebase ID token,
 *   3. exchanges it at the backend for the local user + access/refresh tokens.
 */

const exchange = async (endpoint, idToken, extra = {}) => {
  const { data } = await apiClient.post(endpoint, { idToken, ...extra });
  return data.data; // { user, tokens }
};

export const registerWithEmail = async ({ firstName, lastName, email, password }) => {
  const auth = getFirebaseAuth();
  try {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    const displayName = `${firstName} ${lastName ?? ''}`.trim();
    await updateFirebaseProfile(user, { displayName });
    await sendEmailVerification(user);
    const idToken = await user.getIdToken(true);
    return await exchange('/auth/signup', idToken, { firstName, lastName });
  } catch (error) {
    throw new Error(mapFirebaseError(error));
  }
};

export const loginWithEmail = async ({ email, password }) => {
  const auth = getFirebaseAuth();
  try {
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    const idToken = await user.getIdToken();
    return await exchange('/auth/login', idToken);
  } catch (error) {
    throw new Error(mapFirebaseError(error));
  }
};

export const loginWithGoogle = async () => {
  const auth = getFirebaseAuth();
  try {
    const { user } = await signInWithPopup(auth, googleProvider);
    const idToken = await user.getIdToken();
    return await exchange('/auth/google', idToken);
  } catch (error) {
    throw new Error(mapFirebaseError(error));
  }
};

export const requestPasswordReset = async (email) => {
  const auth = getFirebaseAuth();
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    throw new Error(mapFirebaseError(error));
  }
};

export const resendVerificationEmail = async () => {
  const auth = getFirebaseAuth();
  if (!auth.currentUser) throw new Error('You must be signed in to resend verification.');
  try {
    await sendEmailVerification(auth.currentUser);
  } catch (error) {
    throw new Error(mapFirebaseError(error));
  }
};

/**
 * Reloads the Firebase user, then syncs the verified flag to the backend.
 * Returns the updated user record.
 */
export const refreshVerificationStatus = async () => {
  const auth = getFirebaseAuth();
  if (!auth.currentUser) throw new Error('You must be signed in.');
  try {
    await reload(auth.currentUser);
    const idToken = await auth.currentUser.getIdToken(true);
    const { data } = await apiClient.post('/auth/verify', { idToken });
    return data.data; // { emailVerified, user }
  } catch (error) {
    throw new Error(mapFirebaseError(error));
  }
};

export const firebaseSignOut = async () => {
  const auth = getFirebaseAuth();
  await signOut(auth);
};

export const fetchProfile = async () => {
  const { data } = await apiClient.get('/auth/profile');
  return data.data.user;
};

export const saveProfile = async (updates) => {
  const { data } = await apiClient.patch('/auth/profile', updates);
  return data.data.user;
};

export const deleteAccount = async () => {
  await apiClient.delete('/auth/delete');
};

export const logoutBackend = async () => {
  try {
    await apiClient.post('/auth/logout');
  } catch {
    // Logout is best-effort; the client clears its own tokens regardless.
  }
};

export const refreshAccessToken = async (refreshToken) => {
  const { data } = await apiClient.post(
    '/auth/refresh',
    { refreshToken },
    { _skipAuthRefresh: true }
  );
  return data.data.accessToken;
};
