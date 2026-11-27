import mongoose, { Document, Schema } from 'mongoose';

export interface IWebsiteSettings extends Document {
  siteTitle: string;
  metaDescription: string;
  keywords: string[];
  ogImageUrl?: string;
  ogImagePublicId?: string;
  logoUrl?: string;
  logoPublicId?: string;
  faviconUrl?: string;
  faviconPublicId?: string;
  heroBackgroundUrl?: string;
  heroBackgroundPublicId?: string;
  footerText: string;
  publishedSections: {
    hero: boolean;
    about: boolean;
    skills: boolean;
    projects: boolean;
    experience: boolean;
    education: boolean;
    certifications: boolean;
    contact: boolean;
  };
}

const WebsiteSettingsSchema = new Schema<IWebsiteSettings>(
  {
    siteTitle: {
      type: String,
      default: 'Kunal Khyade — Computer Engineering Student | Aspiring Full-Stack Developer',
    },
    metaDescription: {
      type: String,
      default:
        'Portfolio of Kunal Khyade - Computer Engineering Student at Dr. D. Y. Patil College of Engineering & Innovation, Pune. Building ideas into real-world solutions.',
    },
    keywords: {
      type: [String],
      default: [
        'Kunal Khyade',
        'Computer Engineering',
        'Full-Stack Developer',
        'MERN Stack',
        'React',
        'Node.js',
        'Pune',
        'Software Engineer',
      ],
    },
    ogImageUrl: { type: String, default: '' },
    ogImagePublicId: { type: String, default: '' },
    logoUrl: { type: String, default: '' },
    logoPublicId: { type: String, default: '' },
    faviconUrl: { type: String, default: '' },
    faviconPublicId: { type: String, default: '' },
    heroBackgroundUrl: { type: String, default: '' },
    heroBackgroundPublicId: { type: String, default: '' },
    footerText: {
      type: String,
      default: 'Built with MERN Stack, TypeScript, and Three.js. Designed for high performance and clean aesthetics.',
    },
    publishedSections: {
      hero: { type: Boolean, default: true },
      about: { type: Boolean, default: true },
      skills: { type: Boolean, default: true },
      projects: { type: Boolean, default: true },
      experience: { type: Boolean, default: true },
      education: { type: Boolean, default: true },
      certifications: { type: Boolean, default: true },
      contact: { type: Boolean, default: true },
    },
  },
  { timestamps: true }
);

export const WebsiteSettings = mongoose.model<IWebsiteSettings>('WebsiteSettings', WebsiteSettingsSchema);
