import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Info, CheckCircle2, Clock, Calendar } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { IProject, ProjectStatus } from '../types';

export const ProjectsSection: React.FC = () => {
  const { projects } = usePortfolioData();
  const [selectedProject, setSelectedProject] = useState<IProject | null>(null);

  const getStatusBadge = (status: ProjectStatus) => {
    switch (status) {
      case 'Completed':
        return (
          <Badge variant="success" size="sm">
            <CheckCircle2 className="w-3 h-3" /> Completed
          </Badge>
        );
      case 'In Progress':
        return (
          <Badge variant="warning" size="sm">
            <Clock className="w-3 h-3" /> In Progress
          </Badge>
        );
      case 'Planned':
        return (
          <Badge variant="secondary" size="sm">
            <Calendar className="w-3 h-3" /> Planned
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <section id="projects" className="py-24 bg-section/40 border-t border-b border-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">Portfolio Showcase</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Featured Projects & Engineering Work
          </h2>
          <p className="text-sm text-muted">
            Practical software applications solving real-world problems. Each project includes transparent development
            status, architecture context, and genuine GitHub repositories.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project._id || index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <Card className="flex flex-col h-full p-0 overflow-hidden group">
                {/* Thumbnail Header */}
                <div className="relative h-48 w-full bg-[#11131B] overflow-hidden border-b border-border">
                  {project.thumbnailUrl ? (
                    <img
                      src={project.thumbnailUrl}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-card to-section text-muted">
                      <span className="font-mono text-sm">Preview</span>
                    </div>
                  )}

                  {/* Status Overlay */}
                  <div className="absolute top-3 right-3">{getStatusBadge(project.status)}</div>
                </div>

                {/* Content Body */}
                <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-muted line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Problem Solved Snippet */}
                  <div className="bg-[#11131B] p-3 rounded-xl border border-border/60 text-xs">
                    <span className="font-semibold text-secondary block mb-1">Problem Solved:</span>
                    <p className="text-muted line-clamp-2">{project.problemSolved}</p>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-white/5 text-muted border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="text-[11px] px-2 py-0.5 rounded-md bg-white/5 text-muted">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Card Actions */}
                  <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-muted hover:text-foreground font-medium p-1.5 rounded-lg hover:bg-white/5 transition-colors"
                        title="GitHub Repository"
                      >
                        <Github className="w-4 h-4" /> Code
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-secondary hover:underline font-medium p-1.5 rounded-lg hover:bg-white/5 transition-colors"
                          title="Live Demo"
                        >
                          <ExternalLink className="w-4 h-4" /> Demo
                        </a>
                      )}
                    </div>

                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs text-primary hover:text-primary-hover p-1.5"
                    >
                      <Info className="w-3.5 h-3.5 mr-1" /> Details
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || 'Project Details'}
        maxWidth="2xl"
      >
        {selectedProject && (
          <div className="space-y-6">
            {/* Status & Links */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border">
              <div>{getStatusBadge(selectedProject.status)}</div>
              <div className="flex items-center gap-2">
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="sm" variant="secondary" leftIcon={<Github className="w-3.5 h-3.5" />}>
                    GitHub Repo
                  </Button>
                </a>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" variant="primary" leftIcon={<ExternalLink className="w-3.5 h-3.5" />}>
                      Live Demo
                    </Button>
                  </a>
                )}
              </div>
            </div>

            {/* Description */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">Overview</h4>
              <p className="text-sm text-foreground/90 leading-relaxed">{selectedProject.description}</p>
            </div>

            {/* Problem Solved */}
            <div className="bg-[#11131B] p-4 rounded-xl border border-border">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-secondary mb-1">
                Problem Being Solved
              </h4>
              <p className="text-sm text-muted leading-relaxed">{selectedProject.problemSolved}</p>
            </div>

            {/* Key Features */}
            {selectedProject.features && selectedProject.features.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">Key Features</h4>
                <ul className="space-y-1.5 text-sm text-muted">
                  {selectedProject.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Technology Stack */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                Technology Architecture
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <Badge key={tech} variant="primary" size="md">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};
