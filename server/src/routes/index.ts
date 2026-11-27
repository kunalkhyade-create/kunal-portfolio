import { Router } from 'express';
import authRoutes from './authRoutes.js';
import profileRoutes from './profileRoutes.js';
import projectRoutes from './projectRoutes.js';
import skillRoutes from './skillRoutes.js';
import educationRoutes from './educationRoutes.js';
import experienceRoutes from './experienceRoutes.js';
import certificationRoutes from './certificationRoutes.js';
import achievementRoutes from './achievementRoutes.js';
import resumeRoutes from './resumeRoutes.js';
import contactRoutes from './contactRoutes.js';
import settingsRoutes from './settingsRoutes.js';
import adminStatsRoutes from './adminStatsRoutes.js';
import mediaRoutes from './mediaRoutes.js';

const apiRouter = Router();

apiRouter.use('/auth', authRoutes);
apiRouter.use('/profile', profileRoutes);
apiRouter.use('/projects', projectRoutes);
apiRouter.use('/skills', skillRoutes);
apiRouter.use('/education', educationRoutes);
apiRouter.use('/experience', experienceRoutes);
apiRouter.use('/certifications', certificationRoutes);
apiRouter.use('/achievements', achievementRoutes);
apiRouter.use('/resume', resumeRoutes);
apiRouter.use('/contact', contactRoutes);
apiRouter.use('/settings', settingsRoutes);
apiRouter.use('/admin', adminStatsRoutes);
apiRouter.use('/media', mediaRoutes);

export default apiRouter;
