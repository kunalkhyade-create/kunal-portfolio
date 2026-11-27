import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileDown, Github, Linkedin, Mail, Sparkles, MapPin, Code2 } from 'lucide-react';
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

  // Determine right-side visual: Photo vs 3D Globe
  // Default to photo if uploaded, otherwise fallback to 3D Globe
  const isGlobeSelected = profile?.heroVisualType === 'globe';
  const hasAvatar = Boolean(profile?.avatarUrl && profile.avatarUrl.trim().length > 0);
  const showPhoto = !isGlobeSelected && hasAvatar;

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

          {/* Right Column: Visual Area (5 cols) - Profile Photo or 3D Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-center justify-center relative select-none"
          >
            {showPhoto ? (
              /* Premium Developer Profile Photograph Frame */
              <div className="relative group w-full flex items-center justify-center py-4">
                {/* Multi-layered ambient lighting glows */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-primary/30 via-secondary/20 to-primary/15 rounded-[40px] blur-3xl opacity-80 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                <div className="absolute w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] bg-primary/20 rounded-full blur-[80px] pointer-events-none -z-10" />

                {/* Outer sophisticated gradient border container */}
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="relative p-[2px] rounded-[32px] bg-gradient-to-tr from-primary/70 via-secondary/40 to-primary/30 shadow-[0_0_50px_rgba(139,92,246,0.25)] group-hover:shadow-[0_0_70px_rgba(139,92,246,0.4)] transition-shadow duration-500"
                >
                  {/* Inner card container */}
                  <div className="relative rounded-[30px] bg-[#11131B]/95 backdrop-blur-2xl p-3 sm:p-4 border border-white/10 overflow-hidden">
                    {/* Top corner code badge */}
                    <div className="absolute top-4 right-4 z-20 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono text-secondary">
                      <Code2 className="w-3 h-3 text-primary" />
                      <span>dev</span>
                    </div>

                    {/* Image frame */}
                    <div className="relative w-[270px] h-[340px] sm:w-[320px] sm:h-[400px] lg:w-[340px] lg:h-[420px] rounded-2xl overflow-hidden bg-[#08090D] shadow-inner">
                      <img
                        src={profile!.avatarUrl}
                        alt={profile?.name || 'Kunal Khyade'}
                        className="w-full h-full object-cover object-top transform transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="eager"
                      />

                      {/* Subtle Vignette & Gradient Overlays */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/90 via-[#08090D]/20 to-transparent pointer-events-none" />

                      {/* Bottom Floating Info Pill */}
                      <div className="absolute bottom-3.5 left-3.5 right-3.5 p-3 rounded-xl bg-[#11131B]/85 backdrop-blur-md border border-white/10 shadow-lg flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold text-foreground truncate">
                            {profile?.name || 'Kunal Khyade'}
                          </p>
                          <p className="text-[10px] text-muted truncate">Full-Stack MERN Developer</p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0 px-2 py-0.5 rounded-full bg-success/10 border border-success/30">
                          <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                          <span className="text-[10px] font-medium text-success">Active</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            ) : (
              /* Interactive 3D WebGL Globe Scene */
              <div className="w-full relative flex items-center justify-center">
                <HeroScene />
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
