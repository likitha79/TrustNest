import { GoogleGenerativeAI } from '@google/generative-ai';
import { env } from './env.js';
import { logger } from '../utils/logger.js';

let client = null;

/**
 * Initializes the Google Gemini client used for AI-assisted claim guidance.
 * Returns null when no API key is configured.
 */
export const initGemini = () => {
  if (client) return client;

  if (!env.gemini.apiKey) {
    logger.warn('GEMINI_API_KEY not set — AI features disabled.');
    return null;
  }

  client = new GoogleGenerativeAI(env.gemini.apiKey);
  logger.info('Gemini client initialized.');
  return client;
};

export const getGeminiModel = () => {
  const genAI = initGemini();
  return genAI ? genAI.getGenerativeModel({ model: env.gemini.model }) : null;
};

export const isGeminiEnabled = () => client !== null;
