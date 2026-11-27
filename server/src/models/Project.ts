import mongoose, { Document, Schema } from 'mongoose';

export type ProjectStatus = 'Completed' | 'In Progress' | 'Planned';

export interface IProjectScreenshot {
  url: string;
  publicId?: string;
  caption?: string;
}

export interface IProject extends Document {
  title: string;
  slug: string;
  description: string;
  problemSolved: string;
  features: string[];
  techStack: string[];
  repoUrl: string;
  liveUrl?: string;
  thumbnailUrl: string;
  thumbnailPublicId?: string;
  screenshots: Array<string | IProjectScreenshot>;
  status: ProjectStatus;
  order: number;
  isPublished: boolean;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true },
    problemSolved: { type: String, required: true },
    features: [{ type: String }],
    techStack: [{ type: String, required: true }],
    repoUrl: { type: String, required: true, trim: true },
    liveUrl: { type: String, trim: true, default: '' },
    thumbnailUrl: { type: String, default: '' },
    thumbnailPublicId: { type: String, default: '' },
    screenshots: [{ type: Schema.Types.Mixed }],
    status: {
      type: String,
      enum: ['Completed', 'In Progress', 'Planned'],
      default: 'In Progress',
      index: true,
    },
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true, index: true },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

ProjectSchema.index({ isPublished: 1, order: 1 });

export const Project = mongoose.model<IProject>('Project', ProjectSchema);
