import { Router } from 'express';
import {
  submitContact,
  getContactMessages,
  updateContactReadStatus,
  deleteContactMessage,
} from '../controllers/contactController.js';
import { authMiddleware, adminMiddleware, validateRequest } from '../middleware/auth.js';
import { strictLimiter } from '../middleware/rateLimiter.js';
import { contactSchema } from '../validators/schemas.js';

const router = Router();

// Public contact submission with strict rate limiter and schema validation
router.post('/', strictLimiter, validateRequest(contactSchema), submitContact);

// Admin-only management
router.get('/', authMiddleware, adminMiddleware, getContactMessages);
router.put('/:id', authMiddleware, adminMiddleware, updateContactReadStatus);
router.delete('/:id', authMiddleware, adminMiddleware, deleteContactMessage);

export default router;
