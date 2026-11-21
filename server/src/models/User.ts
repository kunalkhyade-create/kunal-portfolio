import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email?: string;
  phoneNumber?: string;
  role: 'USER' | 'ADMIN';
  authProvider: 'google' | 'phone';
  googleId?: string;
  firebaseUid?: string;
  avatarUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, lowercase: true, trim: true, sparse: true, index: true },
    phoneNumber: { type: String, trim: true, sparse: true, index: true },
    role: { type: String, enum: ['USER', 'ADMIN'], default: 'USER', index: true },
    authProvider: { type: String, enum: ['google', 'phone'], required: true },
    googleId: { type: String, sparse: true },
    firebaseUid: { type: String, sparse: true },
    avatarUrl: { type: String, default: '' },
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>('User', UserSchema);
