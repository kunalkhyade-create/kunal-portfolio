import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Layout, Server, Database, Wrench, CheckCircle2 } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { Card } from '../components/common/Card';
import { SkillCategory } from '../types';

const categories: { label: string; value: SkillCategory | 'All'; icon: React.ReactNode }[] = [
  { label: 'All Skills', value: 'All', icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
  { label: 'Programming Languages', value: 'Programming Languages', icon: <Terminal className="w-3.5 h-3.5" /> },
  { label: 'Frontend Development', value: 'Frontend Development', icon: <Layout className="w-3.5 h-3.5" /> },
  { label: 'Backend Development', value: 'Backend Development', icon: <Server className="w-3.5 h-3.5" /> },
  { label: 'Database', value: 'Database', icon: <Database className="w-3.5 h-3.5" /> },
  { label: 'Tools & Platforms', value: 'Tools and Platforms', icon: <Wrench className="w-3.5 h-3.5" /> },
];

export const SkillsSection: React.FC = () => {
  const { skills } = usePortfolioData();
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | 'All'>('All');

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return skills;
    return skills.filter((s) => s.category === selectedCategory);
  }, [skills, selectedCategory]);

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">Technical Expertise</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Categorized Technical Skills
          </h2>
          <p className="text-sm text-muted">
            Verified competencies and tools utilized across systems, full-stack web applications, and databases.
            Presented cleanly with zero arbitrary percentage bars.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.value;
            return (
              <button
                key={cat.label}
                onClick={() => setSelectedCategory(cat.value)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 border ${
                  isSelected
                    ? 'bg-primary text-white border-primary shadow-glow-primary'
                    : 'bg-card text-muted border-border hover:text-foreground hover:border-primary/40'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          <AnimatePresence>
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill._id || skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
              >
                <Card className="p-4 flex flex-col items-center justify-center text-center gap-2.5 hover:border-primary/60 group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-border flex items-center justify-center font-bold text-sm text-secondary group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                    {skill.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                      {skill.name}
                    </h4>
                    <span className="text-[10px] text-muted font-medium mt-0.5 block truncate max-w-[130px]">
                      {skill.category}
                    </span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-12 text-muted text-sm">
            No published skills found under this category.
          </div>
        )}
      </div>
    </section>
  );
};
