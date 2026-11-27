import { Response, NextFunction } from 'express';
import { Profile } from '../models/Profile.js';
import { Media } from '../models/Media.js';
import { AuthRequest } from '../types/index.js';
import { AppError } from '../utils/AppError.js';
import { uploadBufferToCloudinary, deleteFromCloudinary } from '../services/cloudinaryService.js';

// GET /api/profile
export const getProfile = async (_req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create({});
    }
    res.status(200).json({ success: true, profile });
  } catch (error) {
    next(error);
  }
};

// PUT /api/profile
export const updateProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = new Profile();
    }

    const {
      name,
      headline,
      title,
      tagline,
      bio,
      location,
      email,
      phoneNumber,
      githubUrl,
      linkedinUrl,
      isAvailableForHire,
      availabilityMessage,
      heroVisualType,
      removeAvatar,
    } = req.body;

    if (name) profile.name = name;
    if (headline) profile.headline = headline;
    if (title) profile.title = title;
    if (tagline) profile.tagline = tagline;
    if (bio) profile.bio = bio;
    if (location) profile.location = location;
    if (email) profile.email = email;
    if (phoneNumber !== undefined) profile.phoneNumber = phoneNumber;
    if (githubUrl) profile.githubUrl = githubUrl;
    if (linkedinUrl) profile.linkedinUrl = linkedinUrl;
    if (isAvailableForHire !== undefined) profile.isAvailableForHire = isAvailableForHire;
    if (availabilityMessage) profile.availabilityMessage = availabilityMessage;
    if (heroVisualType && (heroVisualType === 'photo' || heroVisualType === 'globe')) {
      profile.heroVisualType = heroVisualType;
    }

    // Handle removal of avatar
    if (removeAvatar === 'true' || removeAvatar === true) {
      if (profile.avatarPublicId) {
        await deleteFromCloudinary(profile.avatarPublicId, 'image');
      }
      profile.avatarUrl = '';
      profile.avatarPublicId = '';
    }

    // Handle profile avatar upload if present
    if (req.file) {
      // Clean up previous image if exists
      if (profile.avatarPublicId) {
        await deleteFromCloudinary(profile.avatarPublicId, 'image');
      }

      const uploadResult = await uploadBufferToCloudinary(
        req.file.buffer,
        'profile',
        'image',
        req.file.originalname
      );
      profile.avatarUrl = uploadResult.secure_url;
      profile.avatarPublicId = uploadResult.public_id;

      // Track in central Media collection
      try {
        await Media.create({
          url: uploadResult.secure_url,
          secure_url: uploadResult.secure_url,
          cloudinaryPublicId: uploadResult.public_id,
          originalFilename: uploadResult.original_filename || req.file.originalname,
          format: uploadResult.format || req.file.mimetype.split('/')[1] || 'png',
          size: uploadResult.bytes ?? req.file.size,
          width: uploadResult.width,
          height: uploadResult.height,
          section: 'hero',
          altText: `${profile.name || 'Developer'} Profile Photo`,
          mimeType: req.file.mimetype,
        });
      } catch (mediaErr) {
        console.warn('[Media Log Warning] Could not save media record:', mediaErr);
      }
    }

    await profile.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      profile,
    });
  } catch (error) {
    next(error);
  }
};
