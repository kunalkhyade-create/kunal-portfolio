import { Router } from 'express';
import { googleLogin, mobileVerify, getCurrentUser, logout } from '../controllers/authController.js';
import { authMiddleware, validateRequest } from '../middleware/auth.js';
import { strictLimiter } from '../middleware/rateLimiter.js';
import { googleAuthSchema, mobileAuthSchema } from '../validators/schemas.js';

const router = Router();

router.post('/google', strictLimiter, validateRequest(googleAuthSchema), googleLogin);
router.post('/mobile/verify', strictLimiter, validateRequest(mobileAuthSchema), mobileVerify);
router.post('/logout', logout);
router.get('/me', authMiddleware, getCurrentUser);

export default router;
