import { Response, NextFunction } from 'express';
import { Education } from '../models/Education.js';
import { AuthRequest } from '../types/index.js';
import { AppError } from '../utils/AppError.js';

// GET /api/education
export const getEducation = async (_req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const education = await Education.find().sort({ order: 1, createdAt: -1 });
    res.status(200).json({ success: true, count: education.length, education });
  } catch (error) {
    next(error);
  }
};

// POST /api/education
export const createEducation = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { institution, degree, department, location, startDate, endDate, isCurrent, grade, description, achievements, order } = req.body;
    const edu = await Education.create({
      institution,
      degree,
      department: department || 'Computer Engineering',
      location: location || 'Varale, Pune, Maharashtra',
      startDate,
      endDate: endDate || 'Present',
      isCurrent: isCurrent !== undefined ? Boolean(isCurrent) : true,
      grade: grade || '',
      description: description || '',
      achievements: Array.isArray(achievements) ? achievements : typeof achievements === 'string' ? JSON.parse(achievements) : [],
      order: order !== undefined ? Number(order) : 0,
    });
    res.status(201).json({ success: true, message: 'Education record created successfully', education: edu });
  } catch (error) {
    next(error);
  }
};

// PUT /api/education/:id
export const updateEducation = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const edu = await Education.findById(req.params.id);
    if (!edu) {
      return next(new AppError('Education record not found', 404));
    }
    const { institution, degree, department, location, startDate, endDate, isCurrent, grade, description, achievements, order } = req.body;
    if (institution) edu.institution = institution;
    if (degree) edu.degree = degree;
    if (department !== undefined) edu.department = department;
    if (location !== undefined) edu.location = location;
    if (startDate) edu.startDate = startDate;
    if (endDate !== undefined) edu.endDate = endDate;
    if (isCurrent !== undefined) edu.isCurrent = Boolean(isCurrent);
    if (grade !== undefined) edu.grade = grade;
    if (description !== undefined) edu.description = description;
    if (achievements) {
      edu.achievements = Array.isArray(achievements) ? achievements : JSON.parse(achievements);
    }
    if (order !== undefined) edu.order = Number(order);

    await edu.save();
    res.status(200).json({ success: true, message: 'Education record updated successfully', education: edu });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/education/:id
export const deleteEducation = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const edu = await Education.findById(req.params.id);
    if (!edu) {
      return next(new AppError('Education record not found', 404));
    }
    await edu.deleteOne();
    res.status(200).json({ success: true, message: 'Education record deleted successfully' });
  } catch (error) {
    next(error);
  }
};
