import mongoose, { Document, Schema } from 'mongoose';

export interface IResume extends Document {
  title: string;
  fileUrl: string;
  cloudinaryPublicId: string;
  fileSize: number;
  mimeType: string;
  uploadedAt: Date;
  isActive: boolean;
}

const ResumeSchema = new Schema<IResume>(
  {
    title: { type: String, required: true, default: 'Kunal_Khyade_Resume.pdf' },
    fileUrl: { type: String, required: true },
    cloudinaryPublicId: { type: String, default: '' },
    fileSize: { type: Number, default: 0 },
    mimeType: { type: String, default: 'application/pdf' },
    uploadedAt: { type: Date, default: Date.now },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const Resume = mongoose.model<IResume>('Resume', ResumeSchema);
