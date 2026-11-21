import mongoose, { Document, Schema } from 'mongoose';

export interface IEducation extends Document {
  institution: string;
  degree: string;
  department: string;
  location: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  grade?: string;
  description?: string;
  achievements: string[];
  order: number;
}

const EducationSchema = new Schema<IEducation>(
  {
    institution: { type: String, required: true, trim: true },
    degree: { type: String, required: true, trim: true },
    department: { type: String, default: 'Computer Engineering' },
    location: { type: String, default: 'Varale, Pune, Maharashtra' },
    startDate: { type: String, required: true },
    endDate: { type: String, default: 'Present' },
    isCurrent: { type: Boolean, default: true },
    grade: { type: String, default: '' },
    description: { type: String, default: '' },
    achievements: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

EducationSchema.index({ order: 1 });

export const Education = mongoose.model<IEducation>('Education', EducationSchema);
