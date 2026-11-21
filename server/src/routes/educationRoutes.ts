import { Router } from 'express';
import {
  getEducation,
  createEducation,
  updateEducation,
  deleteEducation,
} from '../controllers/educationController.js';
import { authMiddleware, adminMiddleware, validateRequest } from '../middleware/auth.js';
import { educationSchema } from '../validators/schemas.js';

const router = Router();

router.get('/', getEducation);
router.post('/', authMiddleware, adminMiddleware, validateRequest(educationSchema), createEducation);
router.put('/:id', authMiddleware, adminMiddleware, updateEducation);
router.delete('/:id', authMiddleware, adminMiddleware, deleteEducation);

export default router;
