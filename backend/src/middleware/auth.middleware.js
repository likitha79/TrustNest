import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { verifyAccessToken } from '../utils/jwt.js';

/**
 * Verifies a Bearer access token and attaches the decoded payload to req.auth
 * ({ sub, uid, role }). Protected routes mount this before their handlers.
 */
export const requireAuth = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization ?? '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    throw ApiError.unauthorized('Missing or malformed Authorization header.');
  }

  try {
    req.auth = verifyAccessToken(token);
    next();
  } catch {
    throw ApiError.unauthorized('Invalid or expired token.');
  }
});

/**
 * Restricts a route to the given role(s). Must run after requireAuth.
 */
export const authorize = (...roles) =>
  asyncHandler(async (req, _res, next) => {
    if (!req.auth) {
      throw ApiError.unauthorized('Authentication required.');
    }
    if (roles.length && !roles.includes(req.auth.role)) {
      throw ApiError.forbidden('You do not have permission to perform this action.');
    }
    next();
  });
