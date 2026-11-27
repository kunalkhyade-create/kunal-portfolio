import { Response, NextFunction } from 'express';
import { Media } from '../models/Media.js';
import { AuthRequest } from '../types/index.js';
import { AppError } from '../utils/AppError.js';
import { uploadBufferToCloudinary, deleteFromCloudinary } from '../services/cloudinaryService.js';

// POST /api/media — upload a new media asset
export const uploadMedia = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.file) {
      throw new AppError('No file uploaded. Please attach an image file.', 400);
    }

    const { section = 'general', altText = '' } = req.body;

    const uploadResult = await uploadBufferToCloudinary(
      req.file.buffer,
      `media/${section}`,
      'image',
      req.file.originalname
    );

    const media = await Media.create({
      url: uploadResult.secure_url,
      secure_url: uploadResult.secure_url,
      cloudinaryPublicId: uploadResult.public_id,
      originalFilename: uploadResult.original_filename || req.file.originalname,
      format: uploadResult.format || req.file.mimetype.split('/')[1] || 'png',
      size: uploadResult.bytes ?? req.file.size,
      width: uploadResult.width,
      height: uploadResult.height,
      section,
      altText,
      mimeType: req.file.mimetype,
    });

    res.status(201).json({ success: true, media });
  } catch (error) {
    next(error);
  }
};

// GET /api/media — list all media with optional filters
export const getAllMedia = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { section, search } = req.query as { section?: string; search?: string };

    const filter: Record<string, any> = {};
    if (section && section !== 'all') {
      filter.section = section;
    }
    if (search) {
      filter.originalFilename = { $regex: search, $options: 'i' };
    }

    const media = await Media.find(filter).sort({ createdAt: -1 }).lean();

    res.status(200).json({ success: true, count: media.length, media });
  } catch (error) {
    next(error);
  }
};

// GET /api/media/:id — get a single media item
export const getMediaById = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const media = await Media.findById(req.params.id).lean();
    if (!media) {
      throw new AppError('Media not found.', 404);
    }
    res.status(200).json({ success: true, media });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/media/:id — delete a media item from Cloudinary and DB
export const deleteMedia = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const media = await Media.findById(req.params.id);
    if (!media) {
      throw new AppError('Media not found.', 404);
    }

    // Delete from Cloudinary
    await deleteFromCloudinary(media.cloudinaryPublicId, 'image');

    // Remove from MongoDB
    await media.deleteOne();

    res.status(200).json({ success: true, message: 'Media deleted successfully.' });
  } catch (error) {
    next(error);
  }
};
