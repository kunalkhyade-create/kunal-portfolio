import { Router } from 'express';
import {
  getExperience,
  createExperience,
  updateExperience,
  deleteExperience,
} from '../controllers/experienceController.js';
import { authMiddleware, adminMiddleware, validateRequest } from '../middleware/auth.js';
import { experienceSchema } from '../validators/schemas.js';

const router = Router();

router.get('/', getExperience);
router.post('/', authMiddleware, adminMiddleware, validateRequest(experienceSchema), createExperience);
router.put('/:id', authMiddleware, adminMiddleware, updateExperience);
router.delete('/:id', authMiddleware, adminMiddleware, deleteExperience);

export default router;
