import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { issueTokens, verifyRefreshToken, signAccessToken } from '../utils/jwt.js';
import { verifyIdToken, deleteFirebaseUser } from '../services/firebaseAuth.service.js';
import * as userService from '../services/user.service.js';

/**
 * Authentication flows. The client authenticates with Firebase (email/password
 * or Google) and sends the resulting ID token here; the server verifies it,
 * syncs the local user, and issues its own access/refresh JWT pair used to
 * authorize the TrustNest API.
 */

const getIdToken = (req) => req.body?.idToken;

/**
 * POST /auth/signup — first-time registration. Verifies the Firebase token and
 * persists the profile fields captured by the signup form.
 */
export const signup = asyncHandler(async (req, res) => {
  const decoded = await verifyIdToken(getIdToken(req));
  const { firstName, lastName } = req.body;

  const user = await userService.upsertFromFirebase(decoded, { firstName, lastName });
  const tokens = issueTokens(user);

  return sendSuccess(res, {
    statusCode: 201,
    message: 'Account created successfully.',
    data: { user: user.toPublicJSON(), tokens },
  });
});

/**
 * POST /auth/login — email/password sign-in.
 */
export const login = asyncHandler(async (req, res) => {
  const decoded = await verifyIdToken(getIdToken(req));
  const user = await userService.upsertFromFirebase(decoded);
  const tokens = issueTokens(user);

  return sendSuccess(res, {
    message: 'Login successful.',
    data: { user: user.toPublicJSON(), tokens },
  });
});

/**
 * POST /auth/google — Google sign-in; auto-provisions the account on first use.
 */
export const google = asyncHandler(async (req, res) => {
  const decoded = await verifyIdToken(getIdToken(req));
  const user = await userService.upsertFromFirebase(decoded);
  const tokens = issueTokens(user);

  return sendSuccess(res, {
    message: 'Signed in with Google.',
    data: { user: user.toPublicJSON(), tokens },
  });
});

/**
 * POST /auth/verify — refreshes the stored email-verification status from a
 * freshly-minted Firebase token (called after the user verifies their email).
 */
export const verify = asyncHandler(async (req, res) => {
  const decoded = await verifyIdToken(getIdToken(req));
  const user = await userService.upsertFromFirebase(decoded);

  return sendSuccess(res, {
    message: user.emailVerified ? 'Email verified.' : 'Email not verified yet.',
    data: { emailVerified: user.emailVerified, user: user.toPublicJSON() },
  });
});

/**
 * GET /auth/profile — current user's profile.
 */
export const getProfile = asyncHandler(async (req, res) => {
  const user = await userService.getById(req.auth.uid);
  return sendSuccess(res, { message: 'Profile fetched.', data: { user: user.toPublicJSON() } });
});

/**
 * PATCH /auth/profile — update editable profile fields.
 */
export const updateProfile = asyncHandler(async (req, res) => {
  const { firstName, lastName, photoURL } = req.body;
  const user = await userService.updateProfile(req.auth.uid, { firstName, lastName, photoURL });
  return sendSuccess(res, { message: 'Profile updated.', data: { user: user.toPublicJSON() } });
});

/**
 * DELETE /auth/delete — removes the account locally and from Firebase.
 */
export const deleteAccount = asyncHandler(async (req, res) => {
  const firebaseUID = await userService.softDelete(req.auth.uid);
  await deleteFirebaseUser(firebaseUID);
  return sendSuccess(res, { message: 'Account deleted.' });
});

/**
 * POST /auth/refresh — exchanges a valid refresh token for a new access token.
 */
export const refresh = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) {
    throw ApiError.badRequest('A refresh token is required.');
  }

  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch {
    throw ApiError.unauthorized('Invalid or expired refresh token.');
  }

  const user = await userService.getById(payload.uid);
  const accessToken = signAccessToken({ sub: user.firebaseUID, uid: user._id.toString(), role: user.role });

  return sendSuccess(res, { message: 'Token refreshed.', data: { accessToken } });
});

/**
 * POST /auth/logout — JWTs are stateless, so logout is client-driven; the
 * endpoint exists for symmetry and future token-revocation support.
 */
export const logout = asyncHandler(async (_req, res) => {
  return sendSuccess(res, { message: 'Logged out successfully.' });
});
