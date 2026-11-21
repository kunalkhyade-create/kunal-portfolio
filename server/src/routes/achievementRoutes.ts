import { Router } from 'express';
import {
  getAchievements,
  createAchievement,
  updateAchievement,
  deleteAchievement,
} from '../controllers/achievementController.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';
import { uploadImage } from '../middleware/upload.js';

const router = Router();

router.get('/', getAchievements);
router.post('/', authMiddleware, adminMiddleware, uploadImage.single('image'), createAchievement);
router.put('/:id', authMiddleware, adminMiddleware, uploadImage.single('image'), updateAchievement);
router.delete('/:id', authMiddleware, adminMiddleware, deleteAchievement);

export default router;
