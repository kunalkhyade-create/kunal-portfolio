import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FolderKanban,
  Cpu,
  Award,
  Briefcase,
  GraduationCap,
  MessageSquare,
  FileText,
  ArrowRight,
  Loader2,
  CheckCircle,
} from 'lucide-react';
import { adminService } from '../services/adminService';
import { IAdminStats, IContactMessage } from '../types';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

export const AdminOverview: React.FC = () => {
  const [stats, setStats] = useState<IAdminStats | null>(null);
  const [messages, setMessages] = useState<IContactMessage[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadOverviewData = async () => {
      try {
        const [statsData, messagesData] = await Promise.all([
          adminService.getStats(),
          adminService.getContactMessages(),
        ]);
        setStats(statsData);
        setMessages(messagesData.messages.slice(0, 5));
      } catch (err) {
        console.error('Error fetching admin stats:', err);
      } finally {
        setLoading(false);
      }
    };

    loadOverviewData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-muted">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Projects',
      value: stats?.totalProjects || 0,
      subtext: `${stats?.publishedProjects || 0} published publicly`,
      icon: <FolderKanban className="w-5 h-5 text-primary" />,
      link: '/admin/projects',
    },
    {
      title: 'Technical Skills',
      value: stats?.totalSkills || 0,
      subtext: 'Across 5 verified categories',
      icon: <Cpu className="w-5 h-5 text-secondary" />,
      link: '/admin/skills',
    },
    {
      title: 'Certifications',
      value: stats?.totalCertifications || 0,
      subtext: 'Verified credentials',
      icon: <Award className="w-5 h-5 text-primary" />,
      link: '/admin/certifications',
    },
    {
      title: 'Experience Entries',
      value: stats?.totalExperience || 0,
      subtext: 'Industrial & academic timeline',
      icon: <Briefcase className="w-5 h-5 text-secondary" />,
      link: '/admin/experience',
    },
    {
      title: 'Education Records',
      value: stats?.totalEducation || 0,
      subtext: 'Degrees & institutions',
      icon: <GraduationCap className="w-5 h-5 text-primary" />,
      link: '/admin/education',
    },
    {
      title: 'Recruiter Inquiries',
      value: stats?.totalMessages || 0,
      subtext: `${stats?.unreadMessages || 0} unread messages`,
      icon: <MessageSquare className="w-5 h-5 text-secondary" />,
      link: '/admin/messages',
      badge: stats?.unreadMessages ? `${stats.unreadMessages} New` : undefined,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Admin Overview</h1>
        <p className="text-xs text-muted mt-1">
          Real-time statistics sourced directly from your MongoDB database. No simulated counts.
        </p>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {statCards.map((card, idx) => (
          <Link key={idx} to={card.link}>
            <Card className="p-5 flex items-start justify-between hover:border-primary/60 group">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-muted uppercase tracking-wider">{card.title}</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-foreground group-hover:text-primary transition-colors">
                    {card.value}
                  </span>
                  {card.badge && (
                    <Badge variant="warning" size="sm">
                      {card.badge}
                    </Badge>
                  )}
                </div>
                <span className="text-[11px] text-muted/80 block">{card.subtext}</span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-border flex items-center justify-center shrink-0">
                {card.icon}
              </div>
            </Card>
          </Link>
        ))}
      </div>

      {/* Active Resume Status Card */}
      <Card className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-gradient-to-r from-card to-[#1d2230]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-foreground">Current Active Resume</h3>
              <Badge variant="success" size="sm">
                <CheckCircle className="w-3 h-3" /> Live
              </Badge>
            </div>
            <p className="text-xs text-muted mt-0.5">
              {stats?.activeResume?.title || 'Kunal_Khyade_Resume_2026.pdf'} (Served to recruiters upon clicking Download Resume)
            </p>
          </div>
        </div>
        <Link to="/admin/resume">
          <Button size="sm" variant="secondary" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
            Manage Resumes
          </Button>
        </Link>
      </Card>

      {/* Recent Inquiries Quick Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-foreground">Recent Recruiter Inquiries</h2>
          <Link to="/admin/messages">
            <Button size="sm" variant="ghost" className="text-xs text-primary">
              View All Inquiries <ArrowRight className="w-3 h-3 ml-1" />
            </Button>
          </Link>
        </div>

        {messages.length === 0 ? (
          <Card className="p-8 text-center text-muted text-xs">
            No contact messages received yet. When recruiters send a message, it will appear here.
          </Card>
        ) : (
          <div className="space-y-2.5">
            {messages.map((msg) => (
              <Card key={msg._id} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-foreground">{msg.name}</span>
                    <span className="text-xs text-muted">({msg.email})</span>
                    {!msg.isRead && (
                      <Badge variant="warning" size="sm">
                        Unread
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-foreground/80 font-medium">{msg.subject}</p>
                  <p className="text-[11px] text-muted line-clamp-1">{msg.message}</p>
                </div>
                <span className="text-[10px] text-muted shrink-0">
                  {new Date(msg.createdAt).toLocaleDateString()}
                </span>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
