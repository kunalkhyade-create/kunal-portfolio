import { Response, NextFunction } from 'express';
import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import { Certification } from '../models/Certification.js';
import { Experience } from '../models/Experience.js';
import { Education } from '../models/Education.js';
import { ContactMessage } from '../models/ContactMessage.js';
import { Resume } from '../models/Resume.js';
import { AuthRequest } from '../types/index.js';

// GET /api/admin/stats
export const getAdminStats = async (_req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const [
      totalProjects,
      publishedProjects,
      totalSkills,
      totalCertifications,
      totalExperience,
      totalEducation,
      totalMessages,
      unreadMessages,
      activeResume,
    ] = await Promise.all([
      Project.countDocuments(),
      Project.countDocuments({ isPublished: true }),
      Skill.countDocuments(),
      Certification.countDocuments(),
      Experience.countDocuments(),
      Education.countDocuments(),
      ContactMessage.countDocuments(),
      ContactMessage.countDocuments({ isRead: false }),
      Resume.findOne({ isActive: true }).select('title uploadedAt fileSize'),
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalProjects,
        publishedProjects,
        totalSkills,
        totalCertifications,
        totalExperience,
        totalEducation,
        totalMessages,
        unreadMessages,
        activeResume,
      },
    });
  } catch (error) {
    next(error);
  }
};
