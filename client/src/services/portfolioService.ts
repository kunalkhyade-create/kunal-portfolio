import { api } from './api';
import {
  IProfile,
  IProject,
  ISkill,
  IEducation,
  IExperience,
  ICertification,
  IAchievement,
  IResume,
  IWebsiteSettings,
} from '../types';

export const portfolioService = {
  getProfile: async (): Promise<IProfile> => {
    const res = await api.get<{ success: boolean; profile: IProfile }>('/profile');
    return res.data.profile;
  },

  getProjects: async (): Promise<IProject[]> => {
    const res = await api.get<{ success: boolean; projects: IProject[] }>('/projects');
    return res.data.projects;
  },

  getSkills: async (): Promise<ISkill[]> => {
    const res = await api.get<{ success: boolean; skills: ISkill[] }>('/skills');
    return res.data.skills;
  },

  getEducation: async (): Promise<IEducation[]> => {
    const res = await api.get<{ success: boolean; education: IEducation[] }>('/education');
    return res.data.education;
  },

  getExperience: async (): Promise<IExperience[]> => {
    const res = await api.get<{ success: boolean; experience: IExperience[] }>('/experience');
    return res.data.experience;
  },

  getCertifications: async (): Promise<ICertification[]> => {
    const res = await api.get<{ success: boolean; certifications: ICertification[] }>('/certifications');
    return res.data.certifications;
  },

  getAchievements: async (): Promise<IAchievement[]> => {
    const res = await api.get<{ success: boolean; achievements: IAchievement[] }>('/achievements');
    return res.data.achievements;
  },

  getActiveResume: async (): Promise<IResume> => {
    const res = await api.get<{ success: boolean; resume: IResume }>('/resume/active');
    return res.data.resume;
  },

  getSettings: async (): Promise<IWebsiteSettings> => {
    const res = await api.get<{ success: boolean; settings: IWebsiteSettings }>('/settings');
    return res.data.settings;
  },

  sendContactMessage: async (payload: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): Promise<{ success: boolean; message: string }> => {
    const res = await api.post('/contact', payload);
    return res.data;
  },
};
