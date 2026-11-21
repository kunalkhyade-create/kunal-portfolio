import { Response, NextFunction } from 'express';
import { Resume } from '../models/Resume.js';
import { AuthRequest } from '../types/index.js';
import { AppError } from '../utils/AppError.js';
import { uploadBufferToCloudinary, deleteFromCloudinary } from '../services/cloudinaryService.js';

// GET /api/resume/active (Public)
export const getActiveResume = async (_req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    let resume = await Resume.findOne({ isActive: true }).sort({ uploadedAt: -1 });
    if (!resume) {
      // Return fallback placeholder URL if none uploaded yet
      resume = await Resume.findOne().sort({ uploadedAt: -1 });
    }
    res.status(200).json({
      success: true,
      resume: resume || {
        title: 'Kunal_Khyade_Resume.pdf',
        fileUrl: 'https://raw.githubusercontent.com/kunalkhyade-create/resume/main/Kunal_Khyade_Resume.pdf',
        isActive: true,
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/resume (Admin)
export const getAllResumes = async (_req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const resumes = await Resume.find().sort({ uploadedAt: -1 });
    res.status(200).json({ success: true, count: resumes.length, resumes });
  } catch (error) {
    next(error);
  }
};

// POST /api/resume (Admin upload & activate)
export const uploadResume = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.file) {
      return next(new AppError('Please select a PDF resume file to upload.', 400));
    }

    const { title } = req.body;
    const uploadResult = await uploadBufferToCloudinary(
      req.file.buffer,
      'resumes',
      'raw',
      req.file.originalname
    );

    // Deactivate previous active resumes
    await Resume.updateMany({}, { isActive: false });

    const newResume = await Resume.create({
      title: title || req.file.originalname || 'Kunal_Khyade_Resume.pdf',
      fileUrl: uploadResult.secure_url,
      cloudinaryPublicId: uploadResult.public_id,
      fileSize: req.file.size,
      mimeType: req.file.mimetype,
      isActive: true,
    });

    res.status(201).json({
      success: true,
      message: 'New resume uploaded and activated successfully.',
      resume: newResume,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/resume/:id/activate (Admin)
export const setActiveResume = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const targetResume = await Resume.findById(req.params.id);
    if (!targetResume) {
      return next(new AppError('Resume not found', 404));
    }

    await Resume.updateMany({}, { isActive: false });
    targetResume.isActive = true;
    await targetResume.save();

    res.status(200).json({
      success: true,
      message: 'Resume set as active successfully',
      resume: targetResume,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/resume/:id (Admin)
export const deleteResume = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const resume = await Resume.findById(req.params.id);
    if (!resume) {
      return next(new AppError('Resume not found', 404));
    }

    if (resume.cloudinaryPublicId) {
      await deleteFromCloudinary(resume.cloudinaryPublicId, 'raw');
    }

    await resume.deleteOne();

    res.status(200).json({ success: true, message: 'Resume deleted successfully' });
  } catch (error) {
    next(error);
  }
};
