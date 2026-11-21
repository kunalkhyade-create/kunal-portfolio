import mongoose, { Document, Schema } from 'mongoose';

export interface IAchievement extends Document {
  title: string;
  organization: string;
  date: string;
  description: string;
  supportingUrl?: string;
  imageUrl?: string;
  imagePublicId?: string;
  order: number;
}

const AchievementSchema = new Schema<IAchievement>(
  {
    title: { type: String, required: true, trim: true },
    organization: { type: String, required: true, trim: true },
    date: { type: String, required: true },
    description: { type: String, required: true },
    supportingUrl: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    imagePublicId: { type: String, default: '' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

AchievementSchema.index({ order: 1 });

export const Achievement = mongoose.model<IAchievement>('Achievement', AchievementSchema);
