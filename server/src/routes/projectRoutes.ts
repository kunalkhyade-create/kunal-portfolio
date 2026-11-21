import { Router } from 'express';
import {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';
import { uploadImage } from '../middleware/upload.js';

const router = Router();

// Public route (if authenticated as admin, returns all projects)
router.get('/', (req, res, next) => {
  // Optional auth attachment
  if (req.cookies && req.cookies.portfolio_session) {
    try {
      authMiddleware(req, res, () => getProjects(req, res, next));
      return;
    } catch {
      // continue as public
    }
  }
  getProjects(req, res, next);
});

router.get('/:id', getProjectById);

// Admin-only mutation routes
router.post('/', authMiddleware, adminMiddleware, uploadImage.single('thumbnail'), createProject);
router.put('/:id', authMiddleware, adminMiddleware, uploadImage.single('thumbnail'), updateProject);
router.delete('/:id', authMiddleware, adminMiddleware, deleteProject);

export default router;
