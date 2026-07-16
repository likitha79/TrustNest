import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { ApiError } from './ApiError.js';

/**
 * Issues short-lived access tokens and long-lived refresh tokens. Access tokens
 * authorize API requests; refresh tokens (signed with a distinct secret) are
 * exchanged at /auth/refresh for a new access token.
 */
const assertSecrets = () => {
  if (!env.jwt.secret || !env.jwt.refreshSecret) {
    throw ApiError.internal('JWT secrets are not configured.');
  }
};

export const signAccessToken = (payload) => {
  assertSecrets();
  return jwt.sign(payload, env.jwt.secret, { expiresIn: env.jwt.expiresIn });
};

export const signRefreshToken = (payload) => {
  assertSecrets();
  return jwt.sign(payload, env.jwt.refreshSecret, { expiresIn: env.jwt.refreshExpiresIn });
};

export const verifyAccessToken = (token) => {
  assertSecrets();
  return jwt.verify(token, env.jwt.secret);
};

export const verifyRefreshToken = (token) => {
  assertSecrets();
  return jwt.verify(token, env.jwt.refreshSecret);
};

/**
 * Builds the token pair for a user document.
 */
export const issueTokens = (user) => {
  const payload = { sub: user.firebaseUID, uid: user._id.toString(), role: user.role };
  return {
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken({ sub: user.firebaseUID, uid: user._id.toString() }),
    expiresIn: env.jwt.expiresIn,
  };
};
