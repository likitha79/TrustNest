import { validationResult } from 'express-validator';
import { ApiError } from '../utils/ApiError.js';

/**
 * Collects express-validator results and throws a 400 with field details when
 * validation fails. Place after a validator chain on a route.
 */
export const validate = (req, _res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }
  const details = errors.array().map(({ path, msg }) => ({ field: path, message: msg }));
  throw ApiError.badRequest('Validation failed.', details);
};
