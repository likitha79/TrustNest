import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

/**
 * Verifies a Bearer JWT and attaches the decoded payload to req.user.
 *
 * Not mounted on any route yet (authentication is a later phase) but provided
 * so protected routes can adopt it without further wiring.
 */
export const requireAuth = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization ?? '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    throw ApiError.unauthorized('Missing or malformed Authorization header.');
  }

  if (!env.jwt.secret) {
    throw ApiError.internal('JWT secret is not configured.');
  }

  try {
    req.user = jwt.verify(token, env.jwt.secret);
    next();
  } catch {
    throw ApiError.unauthorized('Invalid or expired token.');
  }
});
