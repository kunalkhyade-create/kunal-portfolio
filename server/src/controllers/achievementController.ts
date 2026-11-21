import { Response, NextFunction } from 'express';
import { Achievement } from '../models/Achievement.js';
import { AuthRequest } from '../types/index.js';
import { AppError } from '../utils/AppError.js';
import { uploadBufferToCloudinary, deleteFromCloudinary } from '../services/cloudinaryService.js';

// GET /api/achievements
export const getAchievements = async (_req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const achievements = await Achievement.find().sort({ order: 1, createdAt: -1 });
    res.status(200).json({ success: true, count: achievements.length, achievements });
  } catch (error) {
    next(error);
  }
};

// POST /api/achievements
export const createAchievement = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { title, organization, date, description, supportingUrl, order } = req.body;
    let imageUrl = req.body.imageUrl || '';
    let imagePublicId = '';

    if (req.file) {
      const uploadResult = await uploadBufferToCloudinary(
        req.file.buffer,
        'achievements',
        'image',
        req.file.originalname
      );
      imageUrl = uploadResult.secure_url;
      imagePublicId = uploadResult.public_id;
    }

    const achievement = await Achievement.create({
      title,
      organization,
      date,
      description,
      supportingUrl: supportingUrl || '',
      imageUrl,
      imagePublicId,
      order: order !== undefined ? Number(order) : 0,
    });

    res.status(201).json({ success: true, message: 'Achievement created successfully', achievement });
  } catch (error) {
    next(error);
  }
};

// PUT /api/achievements/:id
export const updateAchievement = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const achievement = await Achievement.findById(req.params.id);
    if (!achievement) {
      return next(new AppError('Achievement not found', 404));
    }
    const { title, organization, date, description, supportingUrl, order, imageUrl } = req.body;

    if (title) achievement.title = title;
    if (organization) achievement.organization = organization;
    if (date) achievement.date = date;
    if (description) achievement.description = description;
    if (supportingUrl !== undefined) achievement.supportingUrl = supportingUrl;
    if (order !== undefined) achievement.order = Number(order);

    if (req.file) {
      if (achievement.imagePublicId) {
        await deleteFromCloudinary(achievement.imagePublicId, 'image');
      }
      const uploadResult = await uploadBufferToCloudinary(
        req.file.buffer,
        'achievements',
        'image',
        req.file.originalname
      );
      achievement.imageUrl = uploadResult.secure_url;
      achievement.imagePublicId = uploadResult.public_id;
    } else if (imageUrl !== undefined) {
      achievement.imageUrl = imageUrl;
    }

    await achievement.save();
    res.status(200).json({ success: true, message: 'Achievement updated successfully', achievement });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/achievements/:id
export const deleteAchievement = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const achievement = await Achievement.findById(req.params.id);
    if (!achievement) {
      return next(new AppError('Achievement not found', 404));
    }
    if (achievement.imagePublicId) {
      await deleteFromCloudinary(achievement.imagePublicId, 'image');
    }
    await achievement.deleteOne();
    res.status(200).json({ success: true, message: 'Achievement deleted successfully' });
  } catch (error) {
    next(error);
  }
};
