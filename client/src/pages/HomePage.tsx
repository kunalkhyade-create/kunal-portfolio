import React from 'react';
import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { SkillsSection } from '../sections/SkillsSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { CertificationsSection } from '../sections/CertificationsSection';
import { EducationSection } from '../sections/EducationSection';
import { ContactSection } from '../sections/ContactSection';
import { usePortfolioData } from '../context/PortfolioDataContext';

export const HomePage: React.FC = () => {
  const { settings } = usePortfolioData();
  const sections = settings?.publishedSections;

  return (
    <div>
      {(!sections || sections.hero) && <HeroSection />}
      {(!sections || sections.about) && <AboutSection />}
      {(!sections || sections.skills) && <SkillsSection />}
      {(!sections || sections.projects) && <ProjectsSection />}
      {(!sections || sections.experience) && <ExperienceSection />}
      {(!sections || sections.certifications) && <CertificationsSection />}
      {(!sections || sections.education) && <EducationSection />}
      {(!sections || sections.contact) && <ContactSection />}
    </div>
  );
};
