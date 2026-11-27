export type ProjectStatus = 'Completed' | 'In Progress' | 'Planned';

export interface IMedia {
  _id: string;
  url: string;
  secure_url: string;
  cloudinaryPublicId: string;
  originalFilename: string;
  format: string;
  size: number;
  width?: number;
  height?: number;
  section: string;
  altText?: string;
  mimeType: string;
  createdAt: string;
}

export type SkillCategory =
  | 'Programming Languages'
  | 'Frontend Development'
  | 'Backend Development'
  | 'Database'
  | 'Tools and Platforms';

export type ExperienceType = 'Internship' | 'Industrial Program' | 'Leadership' | 'Extracurricular';

export interface IUser {
  id: string;
  name: string;
  email?: string;
  phoneNumber?: string;
  role: 'USER' | 'ADMIN';
  avatarUrl?: string;
  authProvider?: string;
}

export interface IProfile {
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
  heroVisualType?: 'photo' | 'globe';
  aboutImageUrl?: string;
  aboutImagePublicId?: string;
  heroBgUrl?: string;
  heroBgPublicId?: string;
}

export interface IProject {
  _id: string;
  title: string;
  slug: string;
  description: string;
  problemSolved: string;
  features: string[];
  techStack: string[];
  repoUrl: string;
  liveUrl?: string;
  thumbnailUrl: string;
  status: ProjectStatus;
  order: number;
  isPublished: boolean;
  featured: boolean;
  createdAt: string;
}

export interface ISkill {
  _id: string;
  name: string;
  category: SkillCategory;
  iconName?: string;
  iconUrl?: string;
  order: number;
  isPublished: boolean;
}

export interface IEducation {
  _id: string;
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

export interface IExperience {
  _id: string;
  title: string;
  organization: string;
  location?: string;
  type: ExperienceType;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  responsibilities: string[];
  certificateUrl?: string;
  order: number;
}

export interface ICertification {
  _id: string;
  title: string;
  issuingOrganization: string;
  issueDate: string;
  credentialId?: string;
  verificationUrl?: string;
  imageUrl?: string;
  order: number;
  isPublished: boolean;
}

export interface IAchievement {
  _id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  supportingUrl?: string;
  imageUrl?: string;
  order: number;
}

export interface IResume {
  _id?: string;
  title: string;
  fileUrl: string;
  fileSize?: number;
  uploadedAt?: string;
  isActive: boolean;
}

export interface IContactMessage {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface IWebsiteSettings {
  siteTitle: string;
  metaDescription: string;
  keywords: string[];
  ogImageUrl?: string;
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

export interface IAdminStats {
  totalProjects: number;
  publishedProjects: number;
  totalSkills: number;
  totalCertifications: number;
  totalExperience: number;
  totalEducation: number;
  totalMessages: number;
  unreadMessages: number;
  activeResume?: {
    title: string;
    uploadedAt: string;
    fileSize: number;
  };
}
