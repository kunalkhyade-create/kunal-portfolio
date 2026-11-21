import { Response, NextFunction } from 'express';
import { ContactMessage } from '../models/ContactMessage.js';
import { AuthRequest } from '../types/index.js';
import { AppError } from '../utils/AppError.js';

// POST /api/contact (Public with rate limiter)
export const submitContact = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { name, email, subject, message } = req.body;
    const ipAddress = req.ip || req.socket.remoteAddress || '';
    const userAgent = req.headers['user-agent'] || '';

    const newContact = await ContactMessage.create({
      name,
      email,
      subject,
      message,
      ipAddress,
      userAgent,
      isRead: false,
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out! Kunal will review your message and reply promptly.',
      contactId: newContact._id,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/contact (Admin)
export const getContactMessages = async (_req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    const unreadCount = await ContactMessage.countDocuments({ isRead: false });

    res.status(200).json({
      success: true,
      count: messages.length,
      unreadCount,
      messages,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/contact/:id (Admin mark read/unread)
export const updateContactReadStatus = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const message = await ContactMessage.findById(req.params.id);
    if (!message) {
      return next(new AppError('Message not found', 404));
    }

    const { isRead } = req.body;
    message.isRead = isRead !== undefined ? Boolean(isRead) : true;
    await message.save();

    res.status(200).json({
      success: true,
      message: `Message marked as ${message.isRead ? 'read' : 'unread'}`,
      contact: message,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/contact/:id (Admin)
export const deleteContactMessage = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const message = await ContactMessage.findById(req.params.id);
    if (!message) {
      return next(new AppError('Message not found', 404));
    }

    await message.deleteOne();
    res.status(200).json({ success: true, message: 'Message deleted successfully' });
  } catch (error) {
    next(error);
  }
};
