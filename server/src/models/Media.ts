import mongoose, { Document, Schema } from 'mongoose';

export type MediaSection =
  | 'hero'
  | 'about'
  | 'projects'
  | 'certifications'
  | 'experience'
  | 'achievements'
  | 'settings'
  | 'general';

export interface IMedia extends Document {
  url: string;
  secure_url: string;
  cloudinaryPublicId: string;
  originalFilename: string;
  format: string;
  size: number; // in bytes
  width?: number;
  height?: number;
  section: MediaSection;
  altText?: string;
  mimeType: string;
  createdAt: Date;
  updatedAt: Date;
}

const MediaSchema = new Schema<IMedia>(
  {
    url: { type: String, required: true },
    secure_url: { type: String, required: true },
    cloudinaryPublicId: { type: String, required: true, index: true },
    originalFilename: { type: String, default: 'image' },
    format: { type: String, default: 'png' },
    size: { type: Number, default: 0 },
    width: { type: Number },
    height: { type: Number },
    section: {
      type: String,
      enum: [
        'hero',
        'about',
        'projects',
        'certifications',
        'experience',
        'achievements',
        'settings',
        'general',
      ],
      default: 'general',
      index: true,
    },
    altText: { type: String, default: '' },
    mimeType: { type: String, default: 'image/png' },
  },
  { timestamps: true }
);

MediaSchema.index({ section: 1, createdAt: -1 });

export const Media = mongoose.model<IMedia>('Media', MediaSchema);
