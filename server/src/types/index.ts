import { Request } from 'express';

export type UserRole = 'USER' | 'ADMIN';

export interface IUserPayload {
  userId: string;
  role: UserRole;
  email?: string;
  phoneNumber?: string;
}

export interface AuthRequest extends Request {
  user?: IUserPayload;
  file?: Express.Multer.File;
}
