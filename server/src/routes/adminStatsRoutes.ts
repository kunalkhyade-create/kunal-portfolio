import { Router } from 'express';
import { getAdminStats } from '../controllers/adminStatsController.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';

const router = Router();

router.get('/stats', authMiddleware, adminMiddleware, getAdminStats);

export default router;
