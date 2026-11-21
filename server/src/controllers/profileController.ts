import { Response, NextFunction } from 'express';
import { Profile } from '../models/Profile.js';
import { AuthRequest } from '../types/index.js';
import { AppError } from '../utils/AppError.js';
import { uploadBufferToCloudinary } from '../services/cloudinaryService.js';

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

    // Handle profile avatar upload if present
    if (req.file) {
      const uploadResult = await uploadBufferToCloudinary(
        req.file.buffer,
        'profile',
        'image',
        req.file.originalname
      );
      profile.avatarUrl = uploadResult.secure_url;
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
