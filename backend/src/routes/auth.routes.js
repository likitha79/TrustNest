import { Router } from 'express';
import {
  signup,
  login,
  google,
  verify,
  getProfile,
  updateProfile,
  deleteAccount,
  refresh,
  logout,
} from '../controllers/auth.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import {
  idTokenValidator,
  signupValidator,
  updateProfileValidator,
  refreshValidator,
} from '../validators/auth.validators.js';

const router = Router();

// Public — the client has already authenticated with Firebase.
router.post('/signup', signupValidator, validate, signup);
router.post('/login', idTokenValidator, validate, login);
router.post('/google', idTokenValidator, validate, google);
router.post('/verify', idTokenValidator, validate, verify);
router.post('/refresh', refreshValidator, validate, refresh);

// Protected — require a valid TrustNest access token.
router.get('/profile', requireAuth, getProfile);
router.patch('/profile', requireAuth, updateProfileValidator, validate, updateProfile);
router.delete('/delete', requireAuth, deleteAccount);
router.post('/logout', requireAuth, logout);

export default router;
