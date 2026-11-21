import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code2, Cpu, Rocket } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { Card } from '../components/common/Card';

export const AboutSection: React.FC = () => {
  const { profile } = usePortfolioData();

  const highlights = [
    {
      icon: <GraduationCap className="w-5 h-5 text-primary" />,
      title: 'Computer Engineering Student',
      description: 'Pursuing B.Tech at Dr. D. Y. Patil College of Engineering & Innovation, Varale, Pune.',
    },
    {
      icon: <Code2 className="w-5 h-5 text-secondary" />,
      title: 'Full-Stack MERN Practitioner',
      description: 'Building end-to-end applications with React, Node.js, Express, and MongoDB.',
    },
    {
      icon: <Cpu className="w-5 h-5 text-primary" />,
      title: 'Systems & Problem Solving',
      description: 'Hands-on foundation in C++, Python, algorithms, and low-level microprocessor architectures.',
    },
    {
      icon: <Rocket className="w-5 h-5 text-secondary" />,
      title: 'Real-World Solution Focus',
      description: 'Creating practical tools that solve tangible user problems with scalable architecture.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-section/50 border-t border-b border-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">Get to Know Me</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            About Me & Engineering Journey
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Narrative Column (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-5 text-muted leading-relaxed"
          >
            <p className="text-base sm:text-lg text-foreground/90 font-medium">
              I am a dedicated Computer Engineering student with an active focus on modern full-stack web
              development, system design, and software craftsmanship.
            </p>
            <p className="text-sm sm:text-base">
              My engineering journey began with exploring fundamental computing architectures (such as the Intel
              8086 microprocessor) and algorithmic problem solving in C++ and Python. This grounded my understanding
              of how software interfaces with hardware and processes data under the hood.
            </p>
            <p className="text-sm sm:text-base">
              As I transitioned into web technologies, I immersed myself into the <strong>MERN stack</strong> (MongoDB,
              Express.js, React, Node.js) along with <strong>TypeScript</strong> and modern cloud architectures. I love
              taking an abstract concept and transforming it into a high-performance, polished digital solution with
              clean API boundaries and responsive design.
            </p>
            <p className="text-sm sm:text-base">
              Beyond code, I participate in industrial exposure tracks (such as the IBM Collaboration and TATA CSR
              programs) to stay aligned with enterprise engineering workflows and modern team practices. My objective
              is to contribute to forward-thinking engineering teams as an intern and full-stack software engineer.
            </p>

            <div className="pt-2 flex items-center gap-6 text-sm font-semibold text-foreground">
              <div>
                <span className="text-2xl font-bold text-primary block">100%</span>
                <span className="text-xs text-muted font-normal">Authentic & Verified</span>
              </div>
              <div className="h-8 w-[1px] bg-border" />
              <div>
                <span className="text-2xl font-bold text-secondary block">MERN</span>
                <span className="text-xs text-muted font-normal">Core Technology Focus</span>
              </div>
              <div className="h-8 w-[1px] bg-border" />
              <div>
                <span className="text-2xl font-bold text-foreground block">Pune</span>
                <span className="text-xs text-muted font-normal">Maharashtra, India</span>
              </div>
            </div>
          </motion.div>

          {/* Highlights Cards Column (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, idx) => (
              <Card key={idx} className="p-5 flex flex-col gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-border flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground">{item.title}</h4>
                  <p className="text-xs text-muted mt-1 leading-normal">{item.description}</p>
                </div>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
