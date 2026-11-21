import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileDown, Github, Linkedin, Mail, Sparkles, MapPin } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { HeroScene } from '../components/three/HeroScene';

export const HeroSection: React.FC = () => {
  const { profile, activeResume } = usePortfolioData();

  const handleScrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const resumeUrl =
    activeResume?.fileUrl ||
    'https://raw.githubusercontent.com/kunalkhyade-create/resume/main/Kunal_Khyade_Resume.pdf';

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background glow flares */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Introductions & CTAs (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Availability Indicator */}
            <div className="inline-flex items-center gap-2">
              <Badge variant="success" className="px-3 py-1">
                <span className="w-2 h-2 rounded-full bg-success animate-pulse shrink-0" />
                <span className="text-xs font-semibold">
                  {profile?.availabilityMessage || 'Available for Internships & Full-Stack Developer Roles'}
                </span>
              </Badge>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.15]">
                {profile?.headline || "Hello, I'm Kunal Khyade"}
              </h1>
              <p className="text-xl sm:text-2xl font-medium text-gradient-primary">
                {profile?.title || 'Computer Engineering Student | Aspiring Full-Stack Developer'}
              </p>
            </div>

            {/* Tagline & Concise narrative */}
            <p className="text-base sm:text-lg text-muted max-w-xl leading-relaxed">
              <span className="font-semibold text-foreground">
                {profile?.tagline || 'Building Ideas Into Real-World Solutions.'}
              </span>{' '}
              {profile?.bio ||
                'Passionate about full-stack web engineering, scalable distributed architectures, and creating robust real-world applications with modern MERN tools.'}
            </p>

            {/* Location & Quick Meta */}
            <div className="flex items-center gap-4 text-xs text-muted font-medium">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                <span>{profile?.location || 'Maharashtra, India'}</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-secondary" />
                <span>B.Tech in Computer Engineering</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button
                size="lg"
                variant="primary"
                onClick={handleScrollToProjects}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                View My Projects
              </Button>

              <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  variant="secondary"
                  leftIcon={<FileDown className="w-4 h-4 text-primary" />}
                >
                  Download Resume
                </Button>
              </a>
            </div>

            {/* Direct Social Links */}
            <div className="flex items-center gap-4 pt-3 text-muted">
              <span className="text-xs uppercase tracking-wider font-semibold">Connect:</span>
              <div className="flex items-center gap-2">
                <a
                  href={profile?.githubUrl || 'https://github.com/kunalkhyade-create'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-card border border-border text-muted hover:text-foreground hover:border-primary/50 hover:bg-[#1f2332] transition-colors"
                  title="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={profile?.linkedinUrl || 'https://linkedin.com/in/kunal-khyade'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-card border border-border text-muted hover:text-secondary hover:border-secondary/50 hover:bg-[#1f2332] transition-colors"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${profile?.email || 'kunalkhyade@gmail.com'}`}
                  className="p-2.5 rounded-xl bg-card border border-border text-muted hover:text-primary hover:border-primary/50 hover:bg-[#1f2332] transition-colors"
                  title="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 3D Interactive WebGL Scene (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-center justify-center relative"
          >
            <div className="w-full relative flex items-center justify-center">
              <HeroScene />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
