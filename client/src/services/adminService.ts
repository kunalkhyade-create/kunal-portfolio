import { api } from './api';
import { IAdminStats, IContactMessage, IResume } from '../types';

export const adminService = {
  // Stats overview
  getStats: async (): Promise<IAdminStats> => {
    const res = await api.get<{ success: boolean; stats: IAdminStats }>('/admin/stats');
    return res.data.stats;
  },

  // Profile update
  updateProfile: async (formData: FormData) => {
    const res = await api.put('/profile', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  // Projects CRUD
  createProject: async (formData: FormData) => {
    const res = await api.post('/projects', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  updateProject: async (id: string, formData: FormData) => {
    const res = await api.put(`/projects/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  deleteProject: async (id: string) => {
    const res = await api.delete(`/projects/${id}`);
    return res.data;
  },

  // Skills CRUD
  createSkill: async (payload: any) => {
    const res = await api.post('/skills', payload);
    return res.data;
  },

  updateSkill: async (id: string, payload: any) => {
    const res = await api.put(`/skills/${id}`, payload);
    return res.data;
  },

  deleteSkill: async (id: string) => {
    const res = await api.delete(`/skills/${id}`);
    return res.data;
  },

  // Education CRUD
  createEducation: async (payload: any) => {
    const res = await api.post('/education', payload);
    return res.data;
  },

  updateEducation: async (id: string, payload: any) => {
    const res = await api.put(`/education/${id}`, payload);
    return res.data;
  },

  deleteEducation: async (id: string) => {
    const res = await api.delete(`/education/${id}`);
    return res.data;
  },

  // Experience CRUD
  createExperience: async (payload: any) => {
    const res = await api.post('/experience', payload);
    return res.data;
  },

  updateExperience: async (id: string, payload: any) => {
    const res = await api.put(`/experience/${id}`, payload);
    return res.data;
  },

  deleteExperience: async (id: string) => {
    const res = await api.delete(`/experience/${id}`);
    return res.data;
  },

  // Certifications CRUD
  createCertification: async (formData: FormData) => {
    const res = await api.post('/certifications', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  updateCertification: async (id: string, formData: FormData) => {
    const res = await api.put(`/certifications/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  deleteCertification: async (id: string) => {
    const res = await api.delete(`/certifications/${id}`);
    return res.data;
  },

  // Resume Management
  getAllResumes: async (): Promise<IResume[]> => {
    const res = await api.get<{ success: boolean; resumes: IResume[] }>('/resume');
    return res.data.resumes;
  },

  uploadResume: async (formData: FormData) => {
    const res = await api.post('/resume', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  setActiveResume: async (id: string) => {
    const res = await api.put(`/resume/${id}/activate`);
    return res.data;
  },

  deleteResume: async (id: string) => {
    const res = await api.delete(`/resume/${id}`);
    return res.data;
  },

  // Contact Messages
  getContactMessages: async (): Promise<{ messages: IContactMessage[]; unreadCount: number }> => {
    const res = await api.get('/contact');
    return res.data;
  },

  toggleMessageRead: async (id: string, isRead: boolean) => {
    const res = await api.put(`/contact/${id}`, { isRead });
    return res.data;
  },

  deleteContactMessage: async (id: string) => {
    const res = await api.delete(`/contact/${id}`);
    return res.data;
  },

  // Settings
  updateSettings: async (payload: any) => {
    const res = await api.put('/settings', payload);
    return res.data;
  },

  // Media Library
  media: {
    getAll: async (params?: { section?: string; search?: string }) => {
      const res = await api.get('/media', { params });
      return res.data as { success: boolean; count: number; media: any[] };
    },
    upload: async (formData: FormData) => {
      const res = await api.post('/media', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return res.data;
    },
    delete: async (id: string) => {
      const res = await api.delete(`/media/${id}`);
      return res.data;
    },
  },
};
