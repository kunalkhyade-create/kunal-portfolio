import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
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
import { portfolioService } from '../services/portfolioService';

interface PortfolioDataContextType {
  profile: IProfile | null;
  projects: IProject[];
  skills: ISkill[];
  education: IEducation[];
  experience: IExperience[];
  certifications: ICertification[];
  achievements: IAchievement[];
  activeResume: IResume | null;
  settings: IWebsiteSettings | null;
  isLoading: boolean;
  error: string | null;
  refetchData: () => Promise<void>;
}

const PortfolioDataContext = createContext<PortfolioDataContextType | undefined>(undefined);

export const PortfolioDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<IProfile | null>(null);
  const [projects, setProjects] = useState<IProject[]>([]);
  const [skills, setSkills] = useState<ISkill[]>([]);
  const [education, setEducation] = useState<IEducation[]>([]);
  const [experience, setExperience] = useState<IExperience[]>([]);
  const [certifications, setCertifications] = useState<ICertification[]>([]);
  const [achievements, setAchievements] = useState<IAchievement[]>([]);
  const [activeResume, setActiveResume] = useState<IResume | null>(null);
  const [settings, setSettings] = useState<IWebsiteSettings | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const [
        profileRes,
        projectsRes,
        skillsRes,
        educationRes,
        experienceRes,
        certificationsRes,
        achievementsRes,
        resumeRes,
        settingsRes,
      ] = await Promise.allSettled([
        portfolioService.getProfile(),
        portfolioService.getProjects(),
        portfolioService.getSkills(),
        portfolioService.getEducation(),
        portfolioService.getExperience(),
        portfolioService.getCertifications(),
        portfolioService.getAchievements(),
        portfolioService.getActiveResume(),
        portfolioService.getSettings(),
      ]);

      if (profileRes.status === 'fulfilled') setProfile(profileRes.value);
      if (projectsRes.status === 'fulfilled') setProjects(projectsRes.value);
      if (skillsRes.status === 'fulfilled') setSkills(skillsRes.value);
      if (educationRes.status === 'fulfilled') setEducation(educationRes.value);
      if (experienceRes.status === 'fulfilled') setExperience(experienceRes.value);
      if (certificationsRes.status === 'fulfilled') setCertifications(certificationsRes.value);
      if (achievementsRes.status === 'fulfilled') setAchievements(achievementsRes.value);
      if (resumeRes.status === 'fulfilled') setActiveResume(resumeRes.value);
      if (settingsRes.status === 'fulfilled') setSettings(settingsRes.value);
    } catch (err: any) {
      setError(err.message || 'Failed to load portfolio data');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <PortfolioDataContext.Provider
      value={{
        profile,
        projects,
        skills,
        education,
        experience,
        certifications,
        achievements,
        activeResume,
        settings,
        isLoading,
        error,
        refetchData: fetchData,
      }}
    >
      {children}
    </PortfolioDataContext.Provider>
  );
};

export const usePortfolioData = () => {
  const context = useContext(PortfolioDataContext);
  if (!context) {
    throw new Error('usePortfolioData must be used within a PortfolioDataProvider');
  }
  return context;
};
