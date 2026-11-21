import { Router } from 'express';
import {
  getCertifications,
  createCertification,
  updateCertification,
  deleteCertification,
} from '../controllers/certificationController.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';
import { uploadImage } from '../middleware/upload.js';

const router = Router();

router.get('/', (req, res, next) => {
  if (req.cookies && req.cookies.portfolio_session) {
    try {
      authMiddleware(req, res, () => getCertifications(req, res, next));
      return;
    } catch {
      // continue as public
    }
  }
  getCertifications(req, res, next);
});

router.post('/', authMiddleware, adminMiddleware, uploadImage.single('image'), createCertification);
router.put('/:id', authMiddleware, adminMiddleware, uploadImage.single('image'), updateCertification);
router.delete('/:id', authMiddleware, adminMiddleware, deleteCertification);

export default router;
