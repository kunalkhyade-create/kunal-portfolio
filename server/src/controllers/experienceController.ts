import { Response, NextFunction } from 'express';
import { Experience } from '../models/Experience.js';
import { AuthRequest } from '../types/index.js';
import { AppError } from '../utils/AppError.js';

// GET /api/experience
export const getExperience = async (_req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const experience = await Experience.find().sort({ order: 1, createdAt: -1 });
    res.status(200).json({ success: true, count: experience.length, experience });
  } catch (error) {
    next(error);
  }
};

// POST /api/experience
export const createExperience = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { title, organization, location, type, startDate, endDate, isCurrent, responsibilities, certificateUrl, order } = req.body;
    const exp = await Experience.create({
      title,
      organization,
      location: location || '',
      type: type || 'Industrial Program',
      startDate,
      endDate: endDate || 'Present',
      isCurrent: isCurrent !== undefined ? Boolean(isCurrent) : false,
      responsibilities: Array.isArray(responsibilities) ? responsibilities : typeof responsibilities === 'string' ? JSON.parse(responsibilities) : [],
      certificateUrl: certificateUrl || '',
      order: order !== undefined ? Number(order) : 0,
    });
    res.status(201).json({ success: true, message: 'Experience record created successfully', experience: exp });
  } catch (error) {
    next(error);
  }
};

// PUT /api/experience/:id
export const updateExperience = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const exp = await Experience.findById(req.params.id);
    if (!exp) {
      return next(new AppError('Experience record not found', 404));
    }
    const { title, organization, location, type, startDate, endDate, isCurrent, responsibilities, certificateUrl, order } = req.body;
    if (title) exp.title = title;
    if (organization) exp.organization = organization;
    if (location !== undefined) exp.location = location;
    if (type) exp.type = type;
    if (startDate) exp.startDate = startDate;
    if (endDate !== undefined) exp.endDate = endDate;
    if (isCurrent !== undefined) exp.isCurrent = Boolean(isCurrent);
    if (responsibilities) {
      exp.responsibilities = Array.isArray(responsibilities) ? responsibilities : JSON.parse(responsibilities);
    }
    if (certificateUrl !== undefined) exp.certificateUrl = certificateUrl;
    if (order !== undefined) exp.order = Number(order);

    await exp.save();
    res.status(200).json({ success: true, message: 'Experience record updated successfully', experience: exp });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/experience/:id
export const deleteExperience = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const exp = await Experience.findById(req.params.id);
    if (!exp) {
      return next(new AppError('Experience record not found', 404));
    }
    await exp.deleteOne();
    res.status(200).json({ success: true, message: 'Experience record deleted successfully' });
  } catch (error) {
    next(error);
  }
};
