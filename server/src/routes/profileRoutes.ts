import { Router } from 'express';
import { getProfile, updateProfile } from '../controllers/profileController.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';
import { uploadImage } from '../middleware/upload.js';

const router = Router();

router.get('/', getProfile);
router.put('/', authMiddleware, adminMiddleware, uploadImage.single('avatar'), updateProfile);

export default router;
