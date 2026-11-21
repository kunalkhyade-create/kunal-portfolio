import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(3, 'Subject must be at least 3 characters').max(200),
  message: z.string().min(10, 'Message must be at least 10 characters').max(5000),
});

export const googleAuthSchema = z.object({
  credential: z.string().min(10, 'Google ID token credential is required'),
});

export const mobileAuthSchema = z.object({
  idToken: z.string().min(10, 'Firebase ID token is required'),
  name: z.string().optional(),
});

export const projectSchema = z.object({
  title: z.string().min(2, 'Title is required').max(150),
  slug: z.string().min(2).max(150).optional(),
  description: z.string().min(10, 'Description is required'),
  problemSolved: z.string().min(10, 'Problem solved statement is required'),
  features: z.array(z.string()).default([]),
  techStack: z.array(z.string()).min(1, 'At least one technology is required'),
  repoUrl: z.string().url('A valid repository URL is required'),
  liveUrl: z.string().url('A valid live URL is required').optional().or(z.literal('')),
  status: z.enum(['Completed', 'In Progress', 'Planned']).default('In Progress'),
  order: z.number().int().default(0),
  isPublished: z.boolean().default(true),
  featured: z.boolean().default(false),
});

export const skillSchema = z.object({
  name: z.string().min(1, 'Skill name is required').max(100),
  category: z.enum([
    'Programming Languages',
    'Frontend Development',
    'Backend Development',
    'Database',
    'Tools and Platforms',
  ]),
  iconName: z.string().optional(),
  iconUrl: z.string().optional(),
  order: z.number().int().default(0),
  isPublished: z.boolean().default(true),
});

export const educationSchema = z.object({
  institution: z.string().min(2, 'Institution is required'),
  degree: z.string().min(2, 'Degree is required'),
  department: z.string().default('Computer Engineering'),
  location: z.string().default('Varale, Pune, Maharashtra'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().default('Present'),
  isCurrent: z.boolean().default(true),
  grade: z.string().optional(),
  description: z.string().optional(),
  achievements: z.array(z.string()).default([]),
  order: z.number().int().default(0),
});

export const experienceSchema = z.object({
  title: z.string().min(2, 'Title is required'),
  organization: z.string().min(2, 'Organization is required'),
  location: z.string().optional(),
  type: z.enum(['Internship', 'Industrial Program', 'Leadership', 'Extracurricular']).default('Industrial Program'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().default('Present'),
  isCurrent: z.boolean().default(false),
  responsibilities: z.array(z.string()).default([]),
  certificateUrl: z.string().optional(),
  order: z.number().int().default(0),
});

export const certificationSchema = z.object({
  title: z.string().min(2, 'Certification title is required'),
  issuingOrganization: z.string().min(2, 'Issuing organization is required'),
  issueDate: z.string().min(1, 'Issue date is required'),
  credentialId: z.string().optional(),
  verificationUrl: z.string().optional(),
  imageUrl: z.string().optional(),
  order: z.number().int().default(0),
  isPublished: z.boolean().default(true),
});

export const achievementSchema = z.object({
  title: z.string().min(2, 'Achievement title is required'),
  organization: z.string().min(2, 'Organization is required'),
  date: z.string().min(1, 'Date is required'),
  description: z.string().min(5, 'Description is required'),
  supportingUrl: z.string().optional(),
  imageUrl: z.string().optional(),
  order: z.number().int().default(0),
});
