import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/ApiResponse.js';
import { isDatabaseConnected } from '../config/database.js';
import { isFirebaseEnabled } from '../config/firebase.js';
import { isCloudinaryEnabled } from '../config/cloudinary.js';
import { isGeminiEnabled } from '../config/gemini.js';

/**
 * Liveness/readiness probe. Reports which integrations are currently wired so
 * the frontend and ops tooling can surface configuration gaps.
 */
export const getHealth = asyncHandler(async (_req, res) => {
  sendSuccess(res, {
    message: 'TrustNest API is healthy.',
    data: {
      status: 'ok',
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      integrations: {
        database: isDatabaseConnected(),
        firebase: isFirebaseEnabled(),
        cloudinary: isCloudinaryEnabled(),
        gemini: isGeminiEnabled(),
      },
    },
  });
});
