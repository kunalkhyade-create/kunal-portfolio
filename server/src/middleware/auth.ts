import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { ENV } from '../config/env.js';
import { AuthRequest, IUserPayload } from '../types/index.js';
import { AppError } from '../utils/AppError.js';
import { AnyZodObject, ZodError } from 'zod';

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  let token: string | undefined;

  // 1. Check HTTP-only cookie
  if (req.cookies && req.cookies.portfolio_session) {
    token = req.cookies.portfolio_session;
  }
  // 2. Check Authorization header
  else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new AppError('Authentication required. Please sign in.', 401));
  }

  try {
    const decoded = jwt.verify(token, ENV.JWT_SECRET) as IUserPayload;
    req.user = decoded;
    next();
  } catch (err: any) {
    return next(new AppError('Invalid or expired session. Please sign in again.', 401));
  }
};

export const adminMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user) {
    return next(new AppError('Authentication required.', 401));
  }

  if (req.user.role !== 'ADMIN') {
    return next(new AppError('Access denied: Administrator privileges required.', 403));
  }

  next();
};

export const validateRequest = (schema: AnyZodObject) => {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      req.body = await schema.parseAsync(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMessages = error.errors.map((e) => ({
          field: e.path.join('.'),
          message: e.message,
        }));
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errorMessages,
        });
      }
      next(error);
    }
  };
};
