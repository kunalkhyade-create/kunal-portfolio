import { Response, NextFunction } from 'express';
import { Certification } from '../models/Certification.js';
import { AuthRequest } from '../types/index.js';
import { AppError } from '../utils/AppError.js';
import { uploadBufferToCloudinary, deleteFromCloudinary } from '../services/cloudinaryService.js';

// GET /api/certifications
export const getCertifications = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const isAdmin = req.user?.role === 'ADMIN';
    const filter = isAdmin ? {} : { isPublished: true };
    const certifications = await Certification.find(filter).sort({ order: 1, createdAt: -1 });
    res.status(200).json({ success: true, count: certifications.length, certifications });
  } catch (error) {
    next(error);
  }
};

// POST /api/certifications
export const createCertification = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { title, issuingOrganization, issueDate, credentialId, verificationUrl, order, isPublished } = req.body;
    let imageUrl = req.body.imageUrl || '';
    let imagePublicId = '';

    if (req.file) {
      const uploadResult = await uploadBufferToCloudinary(
        req.file.buffer,
        'certifications',
        'image',
        req.file.originalname
      );
      imageUrl = uploadResult.secure_url;
      imagePublicId = uploadResult.public_id;
    }

    const cert = await Certification.create({
      title,
      issuingOrganization,
      issueDate,
      credentialId: credentialId || '',
      verificationUrl: verificationUrl || '',
      imageUrl,
      imagePublicId,
      order: order !== undefined ? Number(order) : 0,
      isPublished: isPublished !== undefined ? Boolean(isPublished) : true,
    });

    res.status(201).json({ success: true, message: 'Certification created successfully', certification: cert });
  } catch (error) {
    next(error);
  }
};

// PUT /api/certifications/:id
export const updateCertification = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const cert = await Certification.findById(req.params.id);
    if (!cert) {
      return next(new AppError('Certification not found', 404));
    }
    const { title, issuingOrganization, issueDate, credentialId, verificationUrl, order, isPublished, imageUrl } = req.body;

    if (title) cert.title = title;
    if (issuingOrganization) cert.issuingOrganization = issuingOrganization;
    if (issueDate) cert.issueDate = issueDate;
    if (credentialId !== undefined) cert.credentialId = credentialId;
    if (verificationUrl !== undefined) cert.verificationUrl = verificationUrl;
    if (order !== undefined) cert.order = Number(order);
    if (isPublished !== undefined) cert.isPublished = Boolean(isPublished);

    if (req.file) {
      if (cert.imagePublicId) {
        await deleteFromCloudinary(cert.imagePublicId, 'image');
      }
      const uploadResult = await uploadBufferToCloudinary(
        req.file.buffer,
        'certifications',
        'image',
        req.file.originalname
      );
      cert.imageUrl = uploadResult.secure_url;
      cert.imagePublicId = uploadResult.public_id;
    } else if (imageUrl !== undefined) {
      cert.imageUrl = imageUrl;
    }

    await cert.save();
    res.status(200).json({ success: true, message: 'Certification updated successfully', certification: cert });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/certifications/:id
export const deleteCertification = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const cert = await Certification.findById(req.params.id);
    if (!cert) {
      return next(new AppError('Certification not found', 404));
    }
    if (cert.imagePublicId) {
      await deleteFromCloudinary(cert.imagePublicId, 'image');
    }
    await cert.deleteOne();
    res.status(200).json({ success: true, message: 'Certification deleted successfully' });
  } catch (error) {
    next(error);
  }
};
