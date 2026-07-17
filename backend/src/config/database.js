import mongoose from 'mongoose';
import { env } from './env.js';
import { logger } from '../utils/logger.js';

let isConnected = false;

/**
 * Connects to MongoDB Atlas. Returns false (without throwing) when no URI is
 * configured so the API can still boot and serve public routes during early
 * development; production deployments must set MONGODB_URI.
 */
export const connectDatabase = async () => {
  if (isConnected) return true;

  if (!env.mongoUri) {
    logger.warn('MONGODB_URI not set — skipping database connection.');
    return false;
  }

  mongoose.set('strictQuery', true);

  try {
    await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });
    isConnected = true;
    logger.info('Connected to MongoDB.');

    mongoose.connection.on('disconnected', () => {
      isConnected = false;
      logger.warn('MongoDB connection lost.');
    });

    return true;
  } catch (error) {
    logger.error('Failed to connect to MongoDB.', { error: error.message });
    return false;
  }
};

export const disconnectDatabase = async () => {
  if (!isConnected) return;
  await mongoose.disconnect();
  isConnected = false;
  logger.info('Disconnected from MongoDB.');
};

export const isDatabaseConnected = () => isConnected;
