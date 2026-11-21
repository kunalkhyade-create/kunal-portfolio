import { Router } from 'express';
import {
  getActiveResume,
  getAllResumes,
  uploadResume,
  setActiveResume,
  deleteResume,
} from '../controllers/resumeController.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';
import { uploadResumePdf } from '../middleware/upload.js';

const router = Router();

// Public: get active resume download info
router.get('/active', getActiveResume);

// Admin: manage resumes
router.get('/', authMiddleware, adminMiddleware, getAllResumes);
router.post('/', authMiddleware, adminMiddleware, uploadResumePdf.single('resume'), uploadResume);
router.put('/:id/activate', authMiddleware, adminMiddleware, setActiveResume);
router.delete('/:id', authMiddleware, adminMiddleware, deleteResume);

export default router;
