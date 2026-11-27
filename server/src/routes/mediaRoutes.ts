import { Router } from 'express';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';
import { uploadImage } from '../middleware/upload.js';
import {
  uploadMedia,
  getAllMedia,
  getMediaById,
  deleteMedia,
} from '../controllers/mediaController.js';

const mediaRouter = Router();

// All media routes require authentication + ADMIN role
mediaRouter.use(authMiddleware, adminMiddleware);

mediaRouter.post('/', uploadImage.single('image'), uploadMedia);
mediaRouter.get('/', getAllMedia);
mediaRouter.get('/:id', getMediaById);
mediaRouter.delete('/:id', deleteMedia);

export default mediaRouter;
