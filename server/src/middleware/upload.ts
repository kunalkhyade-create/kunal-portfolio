import multer from 'multer';
import { AppError } from '../utils/AppError.js';

// Store in memory buffer for streaming to Cloudinary
const storage = multer.memoryStorage();

// Allowed image MIME types
const allowedImageTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
// Allowed document types
const allowedDocTypes = ['application/pdf'];

export const uploadImage = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB max
  fileFilter: (_req, file, cb) => {
    if (allowedImageTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new AppError('Only image files (JPEG, PNG, WebP) are allowed.', 400));
    }
  },
});

export const uploadResumePdf = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB max
  fileFilter: (_req, file, cb) => {
    if (allowedDocTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new AppError('Only PDF documents are allowed for resume upload.', 400));
    }
  },
});
