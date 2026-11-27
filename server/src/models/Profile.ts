import mongoose, { Document, Schema } from 'mongoose';

export interface IProfile extends Document {
  name: string;
  headline: string;
  title: string;
  tagline: string;
  bio: string;
  location: string;
  email: string;
  phoneNumber?: string;
  githubUrl: string;
  linkedinUrl: string;
  isAvailableForHire: boolean;
  availabilityMessage: string;
  avatarUrl?: string;
  avatarPublicId?: string;
  heroVisualType: 'photo' | 'globe';
  aboutImageUrl?: string;
  aboutImagePublicId?: string;
  heroBgUrl?: string;
  heroBgPublicId?: string;
}

const ProfileSchema = new Schema<IProfile>(
  {
    name: { type: String, required: true, default: 'Kunal Khyade' },
    headline: { type: String, default: "Hello, I'm Kunal Khyade" },
    title: { type: String, default: 'Computer Engineering Student | Aspiring Full-Stack Developer' },
    tagline: { type: String, default: 'Building Ideas Into Real-World Solutions.' },
    bio: {
      type: String,
      default:
        'Computer Engineering student with a strong foundation in full-stack web development, modern software architecture, and problem-solving. Passionate about building robust, high-performance web applications and intuitive user interfaces that deliver tangible real-world value.',
    },
    location: { type: String, default: 'Maharashtra, India' },
    email: { type: String, default: 'kunalkhyade@gmail.com' },
    phoneNumber: { type: String, default: '+919876543210' },
    githubUrl: { type: String, default: 'https://github.com/kunalkhyade-create' },
    linkedinUrl: { type: String, default: 'https://linkedin.com/in/kunal-khyade' },
    isAvailableForHire: { type: Boolean, default: true },
    availabilityMessage: { type: String, default: 'Available for Internships & Full-Stack Developer Roles' },
    avatarUrl: { type: String, default: '' },
    avatarPublicId: { type: String, default: '' },
    heroVisualType: { type: String, enum: ['photo', 'globe'], default: 'photo' },
    aboutImageUrl: { type: String, default: '' },
    aboutImagePublicId: { type: String, default: '' },
    heroBgUrl: { type: String, default: '' },
    heroBgPublicId: { type: String, default: '' },
  },
  { timestamps: true }
);

export const Profile = mongoose.model<IProfile>('Profile', ProfileSchema);
