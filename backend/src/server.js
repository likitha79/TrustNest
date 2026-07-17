import { createApp } from './app.js';
import { env, getMissingConfig } from './config/env.js';
import { connectDatabase } from './config/database.js';
import { initFirebase } from './config/firebase.js';
import { initCloudinary } from './config/cloudinary.js';
import { initGemini } from './config/gemini.js';
import { logger } from './utils/logger.js';

/**
 * Bootstraps integrations, then starts the HTTP server. Missing configuration
 * is warned about (not fatal) so the API can run for the landing page phase
 * before every credential is provisioned.
 */
const start = async () => {
  const missing = getMissingConfig();
  if (Object.keys(missing).length > 0) {
    logger.warn('Some integrations are not fully configured.', { missing });
  }

  await connectDatabase();
  initFirebase();
  initCloudinary();
  initGemini();

  const app = createApp();
  const server = app.listen(env.port, () => {
    logger.info(`TrustNest API listening on port ${env.port}`, { env: env.nodeEnv });
  });

  const shutdown = (signal) => {
    logger.info(`Received ${signal}, shutting down.`);
    server.close(() => process.exit(0));
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
};

start().catch((error) => {
  logger.error('Fatal error during startup.', { error: error.message });
  process.exit(1);
});
