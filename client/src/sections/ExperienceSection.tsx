import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';

export const ExperienceSection: React.FC = () => {
  const { experience } = usePortfolioData();

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">Industry Exposure & Activities</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Professional Experience & Programs
          </h2>
          <p className="text-sm text-muted">
            Practical industry programs, technical collaborations, and collegiate activities.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        {/* Timeline Container */}
        <div className="max-w-3xl mx-auto relative pl-6 sm:pl-8 border-l border-border space-y-10">
          {experience.map((item, index) => (
            <motion.div
              key={item._id || index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-card border-2 border-primary group-hover:scale-125 transition-transform shadow-glow-primary" />

              <Card className="p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="primary" size="sm">
                    {item.type}
                  </Badge>
                  <div className="flex items-center gap-1.5 text-xs text-muted">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    <span>
                      {item.startDate} – {item.isCurrent ? 'Present' : item.endDate}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-muted mt-1 font-medium">
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-3.5 h-3.5 text-secondary" /> {item.organization}
                    </span>
                    {item.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {item.location}
                      </span>
                    )}
                  </div>
                </div>

                {item.responsibilities && item.responsibilities.length > 0 && (
                  <ul className="space-y-1.5 pt-2 text-xs sm:text-sm text-muted">
                    {item.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 shrink-0" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
