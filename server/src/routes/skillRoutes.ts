import { Router } from 'express';
import { getSkills, createSkill, updateSkill, deleteSkill } from '../controllers/skillController.js';
import { authMiddleware, adminMiddleware, validateRequest } from '../middleware/auth.js';
import { skillSchema } from '../validators/schemas.js';

const router = Router();

router.get('/', (req, res, next) => {
  if (req.cookies && req.cookies.portfolio_session) {
    try {
      authMiddleware(req, res, () => getSkills(req, res, next));
      return;
    } catch {
      // continue as public
    }
  }
  getSkills(req, res, next);
});

router.post('/', authMiddleware, adminMiddleware, validateRequest(skillSchema), createSkill);
router.put('/:id', authMiddleware, adminMiddleware, updateSkill);
router.delete('/:id', authMiddleware, adminMiddleware, deleteSkill);

export default router;
