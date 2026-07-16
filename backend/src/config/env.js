import dotenv from 'dotenv';

dotenv.config();

/**
 * Centralized, typed access to environment configuration.
 *
 * No values are hardcoded here — everything is sourced from the environment so
 * the same build runs unchanged across local, staging and production.
 */
const toNumber = (value, fallback) => {
  const parsed = Number.parseInt(value ?? '', 10);
  return Number.isNaN(parsed) ? fallback : parsed;
};

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: toNumber(process.env.PORT, 5000),
  isProduction: process.env.NODE_ENV === 'production',

  mongoUri: process.env.MONGODB_URI ?? '',

  jwt: {
    secret: process.env.JWT_SECRET ?? '',
    expiresIn: process.env.JWT_EXPIRES_IN ?? '1h',
    // Falls back to the access secret with a distinct suffix so refresh tokens
    // are still signed with a different key when a dedicated one isn't set.
    refreshSecret:
      process.env.JWT_REFRESH_SECRET ??
      (process.env.JWT_SECRET ? `${process.env.JWT_SECRET}:refresh` : ''),
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? '30d',
  },

  firebase: {
    projectId: process.env.FIREBASE_PROJECT_ID ?? '',
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL ?? '',
    // Newlines in the private key are commonly escaped when stored in env vars.
    privateKey: (process.env.FIREBASE_PRIVATE_KEY ?? '').replace(/\\n/g, '\n'),
  },

  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME ?? '',
    apiKey: process.env.CLOUDINARY_API_KEY ?? '',
    apiSecret: process.env.CLOUDINARY_API_SECRET ?? '',
  },

  gemini: {
    apiKey: process.env.GEMINI_API_KEY ?? '',
    model: process.env.GEMINI_MODEL ?? 'gemini-1.5-flash',
  },

  corsOrigins: (process.env.CORS_ORIGINS ?? 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
};

/**
 * Returns the list of required env vars that are missing, grouped by concern.
 * Used at boot to warn (not crash) so the API can still serve public routes
 * such as the landing page's health check during early development.
 */
export const getMissingConfig = () => {
  const groups = {
    database: { MONGODB_URI: env.mongoUri },
    auth: { JWT_SECRET: env.jwt.secret },
    firebase: {
      FIREBASE_PROJECT_ID: env.firebase.projectId,
      FIREBASE_CLIENT_EMAIL: env.firebase.clientEmail,
      FIREBASE_PRIVATE_KEY: env.firebase.privateKey,
    },
    cloudinary: {
      CLOUDINARY_CLOUD_NAME: env.cloudinary.cloudName,
      CLOUDINARY_API_KEY: env.cloudinary.apiKey,
      CLOUDINARY_API_SECRET: env.cloudinary.apiSecret,
    },
    ai: { GEMINI_API_KEY: env.gemini.apiKey },
  };

  const missing = {};
  for (const [group, vars] of Object.entries(groups)) {
    const absent = Object.entries(vars)
      .filter(([, value]) => !value)
      .map(([key]) => key);
    if (absent.length > 0) {
      missing[group] = absent;
    }
  }
  return missing;
};
