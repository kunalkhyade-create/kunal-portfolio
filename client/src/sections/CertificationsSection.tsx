import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, Calendar, CheckCircle } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';

export const CertificationsSection: React.FC = () => {
  const { certifications } = usePortfolioData();

  return (
    <section id="certifications" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">Continuous Learning</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Certifications & Verified Credentials
          </h2>
          <p className="text-sm text-muted">
            Recognized industry training and technical credentials. Only verified achievements are published.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert._id || index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
            >
              <Card className="p-6 h-full flex flex-col justify-between space-y-4 hover:border-secondary/50">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary">
                      <Award className="w-5 h-5" />
                    </div>
                    <Badge variant="secondary" size="sm">
                      <CheckCircle className="w-3 h-3" /> Verified
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-foreground group-hover:text-secondary transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-secondary font-medium mt-1">{cert.issuingOrganization}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between text-xs text-muted">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-primary" /> {cert.issueDate}
                  </span>

                  {cert.credentialId && (
                    <span className="font-mono text-[11px] text-muted/70">ID: {cert.credentialId}</span>
                  )}

                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline inline-flex items-center gap-1"
                    >
                      Verify <ExternalLink className="w-3 h-3" />
                    </a>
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
