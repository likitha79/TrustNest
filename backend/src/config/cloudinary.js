import { v2 as cloudinary } from 'cloudinary';
import { env } from './env.js';
import { logger } from '../utils/logger.js';

let configured = false;

/**
 * Configures the Cloudinary SDK for secure document/file storage. Returns the
 * configured client, or null when credentials are absent.
 */
export const initCloudinary = () => {
  if (configured) return cloudinary;

  const { cloudName, apiKey, apiSecret } = env.cloudinary;
  if (!cloudName || !apiKey || !apiSecret) {
    logger.warn('Cloudinary credentials not fully set — file uploads disabled.');
    return null;
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });
  configured = true;
  logger.info('Cloudinary configured.');
  return cloudinary;
};

export const isCloudinaryEnabled = () => configured;

export { cloudinary };
