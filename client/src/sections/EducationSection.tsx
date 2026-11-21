import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';

export const EducationSection: React.FC = () => {
  const { education } = usePortfolioData();

  return (
    <section id="education" className="py-24 bg-section/40 border-t border-b border-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">Academic Background</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Education & Qualifications
          </h2>
          <p className="text-sm text-muted">
            Formal engineering education, core coursework, and academic milestones.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu._id || index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{edu.degree}</h3>
                      <p className="text-xs text-secondary font-medium">{edu.department}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-muted font-medium bg-card px-3 py-1.5 rounded-lg border border-border">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    <span>
                      {edu.startDate} – {edu.isCurrent ? 'Present' : edu.endDate}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-xs sm:text-sm text-muted">
                  <div className="flex items-center gap-2 font-medium text-foreground">
                    <span className="font-semibold">{edu.institution}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-muted text-xs">
                      <MapPin className="w-3.5 h-3.5" /> {edu.location}
                    </span>
                  </div>

                  {edu.description && <p className="leading-relaxed">{edu.description}</p>}

                  {edu.grade && (
                    <div className="inline-flex items-center gap-1.5 text-xs text-primary font-semibold">
                      <Award className="w-3.5 h-3.5" /> Grade: {edu.grade}
                    </div>
                  )}

                  {edu.achievements && edu.achievements.length > 0 && (
                    <div className="pt-2">
                      <span className="text-xs font-semibold text-foreground block mb-1">Key Highlights:</span>
                      <ul className="space-y-1">
                        {edu.achievements.map((ach, aIdx) => (
                          <li key={aIdx} className="flex items-start gap-2 text-xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
