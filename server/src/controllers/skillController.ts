import { Response, NextFunction } from 'express';
import { Skill } from '../models/Skill.js';
import { AuthRequest } from '../types/index.js';
import { AppError } from '../utils/AppError.js';

// GET /api/skills
export const getSkills = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const isAdmin = req.user?.role === 'ADMIN';
    const filter = isAdmin ? {} : { isPublished: true };
    const skills = await Skill.find(filter).sort({ category: 1, order: 1 });
    res.status(200).json({ success: true, count: skills.length, skills });
  } catch (error) {
    next(error);
  }
};

// POST /api/skills
export const createSkill = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { name, category, iconName, iconUrl, order, isPublished } = req.body;
    const skill = await Skill.create({
      name,
      category,
      iconName: iconName || '',
      iconUrl: iconUrl || '',
      order: order !== undefined ? Number(order) : 0,
      isPublished: isPublished !== undefined ? Boolean(isPublished) : true,
    });
    res.status(201).json({ success: true, message: 'Skill created successfully', skill });
  } catch (error) {
    next(error);
  }
};

// PUT /api/skills/:id
export const updateSkill = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) {
      return next(new AppError('Skill not found', 404));
    }
    const { name, category, iconName, iconUrl, order, isPublished } = req.body;
    if (name) skill.name = name;
    if (category) skill.category = category;
    if (iconName !== undefined) skill.iconName = iconName;
    if (iconUrl !== undefined) skill.iconUrl = iconUrl;
    if (order !== undefined) skill.order = Number(order);
    if (isPublished !== undefined) skill.isPublished = Boolean(isPublished);

    await skill.save();
    res.status(200).json({ success: true, message: 'Skill updated successfully', skill });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/skills/:id
export const deleteSkill = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) {
      return next(new AppError('Skill not found', 404));
    }
    await skill.deleteOne();
    res.status(200).json({ success: true, message: 'Skill deleted successfully' });
  } catch (error) {
    next(error);
  }
};
