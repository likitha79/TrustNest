import { env } from '../config/env.js';

/**
 * Minimal structured logger. Kept dependency-free so it can be used anywhere
 * (including before third-party clients are configured). Swap the transport
 * here to integrate a hosted logging provider without touching call sites.
 */
const levels = { error: 0, warn: 1, info: 2, debug: 3 };
const activeLevel = env.isProduction ? levels.info : levels.debug;

const emit = (level, message, meta) => {
  if (levels[level] > activeLevel) return;
  const entry = {
    timestamp: new Date().toISOString(),
    level,
    message,
    ...(meta ? { meta } : {}),
  };
  const line = JSON.stringify(entry);
  if (level === 'error') {
    console.error(line);
  } else if (level === 'warn') {
    console.warn(line);
  } else {
    console.log(line);
  }
};

export const logger = {
  error: (message, meta) => emit('error', message, meta),
  warn: (message, meta) => emit('warn', message, meta),
  info: (message, meta) => emit('info', message, meta),
  debug: (message, meta) => emit('debug', message, meta),
};
