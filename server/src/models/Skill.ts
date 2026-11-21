import mongoose, { Document, Schema } from 'mongoose';

export type SkillCategory =
  | 'Programming Languages'
  | 'Frontend Development'
  | 'Backend Development'
  | 'Database'
  | 'Tools and Platforms';

export interface ISkill extends Document {
  name: string;
  category: SkillCategory;
  iconName?: string;
  iconUrl?: string;
  order: number;
  isPublished: boolean;
}

const SkillSchema = new Schema<ISkill>(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        'Programming Languages',
        'Frontend Development',
        'Backend Development',
        'Database',
        'Tools and Platforms',
      ],
      index: true,
    },
    iconName: { type: String, default: '' },
    iconUrl: { type: String, default: '' },
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

SkillSchema.index({ category: 1, order: 1 });

export const Skill = mongoose.model<ISkill>('Skill', SkillSchema);
