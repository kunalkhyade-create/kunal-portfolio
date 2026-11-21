import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Github, Linkedin } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { portfolioService } from '../services/portfolioService';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';

const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(3, 'Subject must be at least 3 characters').max(200),
  message: z.string().min(10, 'Message must be at least 10 characters').max(5000),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export const ContactSection: React.FC = () => {
  const { profile } = usePortfolioData();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitSuccess(null);
    setSubmitError(null);

    try {
      const res = await portfolioService.sendContactMessage(data);
      setSubmitSuccess(res.message || 'Thank you! Your message has been sent successfully.');
      reset();
    } catch (err: any) {
      setSubmitError(err.message || 'Failed to send message. Please try again or email directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-section/40 border-t border-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">Get In Touch</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Contact & Recruiter Inquiries
          </h2>
          <p className="text-sm text-muted">
            Have an internship opening, software project, or technical question? Send a message directly or connect via
            social channels.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-5xl mx-auto items-start">
          {/* Left Column: Direct Coordinates (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 space-y-6"
          >
            <Card className="p-6 space-y-6">
              <h3 className="text-lg font-bold text-foreground">Contact Information</h3>
              <p className="text-xs text-muted leading-relaxed">
                I am actively seeking software engineering internships and junior developer roles. I typically reply
                within 24 hours.
              </p>

              <div className="space-y-4 text-xs sm:text-sm">
                <a
                  href={`mailto:${profile?.email || 'kunalkhyade@gmail.com'}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-[#11131B] border border-border text-foreground hover:border-primary/50 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-muted uppercase font-semibold block">Email</span>
                    <span className="font-medium">{profile?.email || 'kunalkhyade@gmail.com'}</span>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-[#11131B] border border-border text-foreground">
                  <div className="w-9 h-9 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-muted uppercase font-semibold block">Location</span>
                    <span className="font-medium">{profile?.location || 'Pune, Maharashtra, India'}</span>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-2 border-t border-border">
                <span className="text-xs text-muted block mb-2 font-semibold uppercase tracking-wider">
                  Social Profiles
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={profile?.githubUrl || 'https://github.com/kunalkhyade-create'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#11131B] border border-border text-xs text-muted hover:text-foreground hover:border-primary/50 transition-colors"
                  >
                    <Github className="w-4 h-4" /> GitHub
                  </a>
                  <a
                    href={profile?.linkedinUrl || 'https://linkedin.com/in/kunal-khyade'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#11131B] border border-border text-xs text-muted hover:text-secondary hover:border-secondary/50 transition-colors"
                  >
                    <Linkedin className="w-4 h-4" /> LinkedIn
                  </a>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Right Column: Contact Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7"
          >
            <Card className="p-6 sm:p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Status Alerts */}
                {submitSuccess && (
                  <div className="p-4 rounded-xl bg-success/10 border border-success/30 text-success text-xs sm:text-sm flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{submitSuccess}</span>
                  </div>
                )}

                {submitError && (
                  <div className="p-4 rounded-xl bg-danger/10 border border-danger/30 text-danger text-xs sm:text-sm flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground/90" htmlFor="name">
                      Your Name <span className="text-primary">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Jane Doe"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#11131B] border border-border text-foreground text-sm placeholder:text-muted/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                      {...register('name')}
                    />
                    {errors.name && <p className="text-[11px] text-danger">{errors.name.message}</p>}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground/90" htmlFor="email">
                      Email Address <span className="text-primary">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="jane@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#11131B] border border-border text-foreground text-sm placeholder:text-muted/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                      {...register('email')}
                    />
                    {errors.email && <p className="text-[11px] text-danger">{errors.email.message}</p>}
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground/90" htmlFor="subject">
                    Subject <span className="text-primary">*</span>
                  </label>
                  <input
                    id="subject"
                    type="text"
                    placeholder="Internship Inquiry / Software Project"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#11131B] border border-border text-foreground text-sm placeholder:text-muted/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                    {...register('subject')}
                  />
                  {errors.subject && <p className="text-[11px] text-danger">{errors.subject.message}</p>}
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground/90" htmlFor="message">
                    Message <span className="text-primary">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Hi Kunal, we came across your developer portfolio and would like to connect regarding..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#11131B] border border-border text-foreground text-sm placeholder:text-muted/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                    {...register('message')}
                  />
                  {errors.message && <p className="text-[11px] text-danger">{errors.message.message}</p>}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  variant="primary"
                  className="w-full"
                  isLoading={isSubmitting}
                  rightIcon={<Send className="w-4 h-4" />}
                >
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
