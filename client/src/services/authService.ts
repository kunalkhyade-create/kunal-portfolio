import { api } from './api';
import { IUser } from '../types';

export const authService = {
  // Google OAuth backend ID token verification
  loginWithGoogle: async (credential: string): Promise<{ user: IUser; token: string }> => {
    const res = await api.post('/auth/google', { credential });
    if (res.data?.token && typeof window !== 'undefined') {
      localStorage.setItem('portfolio_token', res.data.token);
    }
    return res.data;
  },

  // Firebase Phone OTP backend verification
  verifyMobileOTP: async (idToken: string, name?: string): Promise<{ user: IUser; token: string }> => {
    const res = await api.post('/auth/mobile/verify', { idToken, name });
    if (res.data?.token && typeof window !== 'undefined') {
      localStorage.setItem('portfolio_token', res.data.token);
    }
    return res.data;
  },

  // Get current user session
  getCurrentUser: async (): Promise<IUser | null> => {
    try {
      const res = await api.get<{ success: boolean; user: IUser }>('/auth/me');
      return res.data.user;
    } catch {
      return null;
    }
  },

  // Logout session
  logout: async (): Promise<void> => {
    try {
      await api.post('/auth/logout');
    } finally {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('portfolio_token');
      }
    }
  },
};
