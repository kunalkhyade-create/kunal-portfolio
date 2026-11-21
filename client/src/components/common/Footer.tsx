import React from 'react';
import { Github, Linkedin, Mail, Heart, Lock } from 'lucide-react';
import { usePortfolioData } from '../../context/PortfolioDataContext';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { profile, settings } = usePortfolioData();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-section border-t border-border pt-16 pb-12 text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-border">
          {/* Identity */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-white text-sm">
                K
              </div>
              <span className="font-bold text-lg tracking-tight">Kunal Khyade</span>
            </div>
            <p className="text-sm text-muted max-w-md leading-relaxed">
              {profile?.title || 'Computer Engineering Student | Aspiring Full-Stack Developer'}
            </p>
            <p className="text-xs text-muted/80 max-w-md">
              {settings?.footerText ||
                'Built with MERN Stack, TypeScript, and Three.js. Designed for high performance, accessibility, and clean visual aesthetics.'}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleNavClick(e, '#about')}
                  className="text-muted hover:text-primary transition-colors"
                >
                  About Me
                </a>
              </li>
              <li>
                <a
                  href="#skills"
                  onClick={(e) => handleNavClick(e, '#skills')}
                  className="text-muted hover:text-primary transition-colors"
                >
                  Technical Skills
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  onClick={(e) => handleNavClick(e, '#projects')}
                  className="text-muted hover:text-primary transition-colors"
                >
                  Projects & Case Studies
                </a>
              </li>
              <li>
                <a
                  href="#experience"
                  onClick={(e) => handleNavClick(e, '#experience')}
                  className="text-muted hover:text-primary transition-colors"
                >
                  Experience & Timeline
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="text-muted hover:text-primary transition-colors"
                >
                  Contact & Inquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Connect & Admin */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">Connect</h4>
            <div className="flex items-center gap-2.5">
              <a
                href={profile?.githubUrl || 'https://github.com/kunalkhyade-create'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-card border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary/50 transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profile?.linkedinUrl || 'https://linkedin.com/in/kunal-khyade'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-card border border-border flex items-center justify-center text-muted hover:text-secondary hover:border-secondary/50 transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profile?.email || 'kunalkhyade@gmail.com'}`}
                className="w-9 h-9 rounded-xl bg-card border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary/50 transition-colors"
                title="Email Kunal"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
            <div className="pt-2">
              <a
                href="/login"
                className="inline-flex items-center gap-1.5 text-xs text-muted/60 hover:text-muted transition-colors"
              >
                <Lock className="w-3 h-3" /> Admin Dashboard Access
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p>© {currentYear} Kunal Khyade. All rights reserved.</p>
          <p className="flex items-center gap-1 text-muted/80">
            Crafted with precision & passion <Heart className="w-3.5 h-3.5 text-primary fill-primary" /> in Pune, India
          </p>
        </div>
      </div>
    </footer>
  );
};
