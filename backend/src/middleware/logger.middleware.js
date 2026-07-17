import morgan from 'morgan';
import { env } from '../config/env.js';
import { logger } from '../utils/logger.js';

/**
 * HTTP request logging. Uses concise dev output locally and structured,
 * combined-format logs (piped through the app logger) in production.
 */
const stream = {
  write: (message) => logger.info(message.trim()),
};

export const requestLogger = env.isProduction
  ? morgan('combined', { stream })
  : morgan('dev');
