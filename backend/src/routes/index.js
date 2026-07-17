import { Router } from 'express';
import healthRoutes from './health.routes.js';
import authRoutes from './auth.routes.js';

/**
 * API v1 router. New feature routers (assets, beneficiaries, documents, ai…)
 * are mounted here in later phases.
 */
const router = Router();

router.get('/', (_req, res) => {
  res.json({
    success: true,
    message: 'Welcome to the TrustNest API.',
    version: 'v1',
    docs: '/api/v1/health',
  });
});

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);

export default router;
