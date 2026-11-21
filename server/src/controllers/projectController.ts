import { Response, NextFunction } from 'express';
import { Project } from '../models/Project.js';
import { AuthRequest } from '../types/index.js';
import { AppError } from '../utils/AppError.js';
import { uploadBufferToCloudinary, deleteFromCloudinary } from '../services/cloudinaryService.js';

// GET /api/projects
export const getProjects = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const isAdmin = req.user?.role === 'ADMIN';
    const filter = isAdmin ? {} : { isPublished: true };
    const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
    res.status(200).json({ success: true, count: projects.length, projects });
  } catch (error) {
    next(error);
  }
};

// GET /api/projects/:id
export const getProjectById = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return next(new AppError('Project not found', 404));
    }
    if (!project.isPublished && req.user?.role !== 'ADMIN') {
      return next(new AppError('Project not found', 404));
    }
    res.status(200).json({ success: true, project });
  } catch (error) {
    next(error);
  }
};

// POST /api/projects
export const createProject = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const {
      title,
      slug,
      description,
      problemSolved,
      features,
      techStack,
      repoUrl,
      liveUrl,
      status,
      order,
      isPublished,
      featured,
    } = req.body;

    const generatedSlug =
      slug ||
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');

    let thumbnailUrl = req.body.thumbnailUrl || '';
    let thumbnailPublicId = '';

    if (req.file) {
      const uploadResult = await uploadBufferToCloudinary(
        req.file.buffer,
        'projects',
        'image',
        req.file.originalname
      );
      thumbnailUrl = uploadResult.secure_url;
      thumbnailPublicId = uploadResult.public_id;
    }

    const project = await Project.create({
      title,
      slug: generatedSlug,
      description,
      problemSolved,
      features: Array.isArray(features) ? features : typeof features === 'string' ? JSON.parse(features) : [],
      techStack: Array.isArray(techStack) ? techStack : typeof techStack === 'string' ? JSON.parse(techStack) : [],
      repoUrl,
      liveUrl: liveUrl || '',
      thumbnailUrl,
      thumbnailPublicId,
      status: status || 'In Progress',
      order: order !== undefined ? Number(order) : 0,
      isPublished: isPublished !== undefined ? Boolean(isPublished) : true,
      featured: featured !== undefined ? Boolean(featured) : false,
    });

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      project,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/projects/:id
export const updateProject = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return next(new AppError('Project not found', 404));
    }

    const {
      title,
      slug,
      description,
      problemSolved,
      features,
      techStack,
      repoUrl,
      liveUrl,
      status,
      order,
      isPublished,
      featured,
      thumbnailUrl,
    } = req.body;

    if (title) project.title = title;
    if (slug) project.slug = slug;
    if (description) project.description = description;
    if (problemSolved) project.problemSolved = problemSolved;
    if (repoUrl) project.repoUrl = repoUrl;
    if (liveUrl !== undefined) project.liveUrl = liveUrl;
    if (status) project.status = status;
    if (order !== undefined) project.order = Number(order);
    if (isPublished !== undefined) project.isPublished = Boolean(isPublished);
    if (featured !== undefined) project.featured = Boolean(featured);

    if (features) {
      project.features = Array.isArray(features) ? features : JSON.parse(features);
    }
    if (techStack) {
      project.techStack = Array.isArray(techStack) ? techStack : JSON.parse(techStack);
    }

    if (req.file) {
      if (project.thumbnailPublicId) {
        await deleteFromCloudinary(project.thumbnailPublicId, 'image');
      }
      const uploadResult = await uploadBufferToCloudinary(
        req.file.buffer,
        'projects',
        'image',
        req.file.originalname
      );
      project.thumbnailUrl = uploadResult.secure_url;
      project.thumbnailPublicId = uploadResult.public_id;
    } else if (thumbnailUrl !== undefined) {
      project.thumbnailUrl = thumbnailUrl;
    }

    await project.save();

    res.status(200).json({
      success: true,
      message: 'Project updated successfully',
      project,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/projects/:id
export const deleteProject = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return next(new AppError('Project not found', 404));
    }

    if (project.thumbnailPublicId) {
      await deleteFromCloudinary(project.thumbnailPublicId, 'image');
    }

    await project.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Project deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
