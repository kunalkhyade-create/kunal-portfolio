import mongoose, { Document, Schema } from 'mongoose';

export type ExperienceType = 'Internship' | 'Industrial Program' | 'Leadership' | 'Extracurricular';

export interface IExperience extends Document {
  title: string;
  organization: string;
  location?: string;
  type: ExperienceType;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  responsibilities: string[];
  certificateUrl?: string;
  certificatePublicId?: string;
  logoUrl?: string;
  logoPublicId?: string;
  order: number;
}

const ExperienceSchema = new Schema<IExperience>(
  {
    title: { type: String, required: true, trim: true },
    organization: { type: String, required: true, trim: true },
    location: { type: String, default: '' },
    type: {
      type: String,
      enum: ['Internship', 'Industrial Program', 'Leadership', 'Extracurricular'],
      default: 'Industrial Program',
      index: true,
    },
    startDate: { type: String, required: true },
    endDate: { type: String, default: 'Present' },
    isCurrent: { type: Boolean, default: false },
    responsibilities: [{ type: String }],
    certificateUrl: { type: String, default: '' },
    certificatePublicId: { type: String, default: '' },
    logoUrl: { type: String, default: '' },
    logoPublicId: { type: String, default: '' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ExperienceSchema.index({ order: 1 });

export const Experience = mongoose.model<IExperience>('Experience', ExperienceSchema);
