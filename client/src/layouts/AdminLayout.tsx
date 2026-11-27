import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Cpu,
  GraduationCap,
  Briefcase,
  Award,
  FileText,
  MessageSquare,
  UserCheck,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ShieldAlert,
  Images,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/common/Button';

const adminNavItems = [
  { label: 'Overview', to: '/admin', icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: 'Profile & Bio', to: '/admin/profile', icon: <UserCheck className="w-4 h-4" /> },
  { label: 'Projects', to: '/admin/projects', icon: <FolderKanban className="w-4 h-4" /> },
  { label: 'Skills', to: '/admin/skills', icon: <Cpu className="w-4 h-4" /> },
  { label: 'Education', to: '/admin/education', icon: <GraduationCap className="w-4 h-4" /> },
  { label: 'Experience', to: '/admin/experience', icon: <Briefcase className="w-4 h-4" /> },
  { label: 'Certifications', to: '/admin/certifications', icon: <Award className="w-4 h-4" /> },
  { label: 'Resume PDF', to: '/admin/resume', icon: <FileText className="w-4 h-4" /> },
  { label: 'Inquiries', to: '/admin/messages', icon: <MessageSquare className="w-4 h-4" /> },
  { label: 'Site Settings', to: '/admin/settings', icon: <Settings className="w-4 h-4" /> },
  { label: 'Media Library', to: '/admin/media', icon: <Images className="w-4 h-4" /> },
];

export const AdminLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#08090D] text-foreground flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:flex w-64 bg-[#11131B] border-r border-[#272B38] flex-col shrink-0">
        {/* Brand Header */}
        <div className="p-5 border-b border-[#272B38] flex items-center justify-between">
          <Link to="/admin" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-white text-sm">
              K
            </div>
            <div>
              <h2 className="text-sm font-bold text-foreground">Kunal Khyade</h2>
              <span className="text-[10px] text-primary font-semibold flex items-center gap-1">
                <ShieldAlert className="w-3 h-3" /> Admin CMS
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Modules */}
        <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
          {adminNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/admin'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-primary text-white shadow-glow-primary'
                    : 'text-muted hover:text-foreground hover:bg-white/5'
                }`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer Actions */}
        <div className="p-4 border-t border-[#272B38] space-y-2">
          <Link to="/" target="_blank" rel="noopener noreferrer">
            <Button
              variant="outline"
              size="sm"
              className="w-full text-xs justify-between"
              rightIcon={<ExternalLink className="w-3.5 h-3.5" />}
            >
              View Live Website
            </Button>
          </Link>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="w-full text-xs text-danger hover:text-danger hover:bg-danger/10 justify-start"
            leftIcon={<LogOut className="w-3.5 h-3.5" />}
          >
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navigation Bar */}
        <header className="h-16 bg-[#11131B]/80 backdrop-blur-md border-b border-[#272B38] px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              className="lg:hidden p-2 rounded-xl bg-card border border-border text-foreground"
            >
              {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <span className="text-xs text-muted font-medium hidden sm:inline">
              Portfolio Content Management System
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <span className="text-xs font-bold text-foreground block">{user?.name || 'Administrator'}</span>
              <span className="text-[10px] text-muted block">{user?.email || user?.phoneNumber}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center font-bold text-xs text-primary">
              {user?.name ? user.name[0].toUpperCase() : 'A'}
            </div>
          </div>
        </header>

        {/* Mobile Sidebar Drawer */}
        {mobileSidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-40 flex">
            <div
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <div className="relative w-64 bg-[#11131B] border-r border-border flex flex-col z-50 p-4 space-y-2">
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <span className="font-bold text-sm">Admin CMS</span>
                <button
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-1 rounded-lg text-muted hover:text-foreground"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1 flex-1 overflow-y-auto pt-2">
                {adminNavItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/admin'}
                    onClick={() => setMobileSidebarOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold ${
                        isActive
                          ? 'bg-primary text-white'
                          : 'text-muted hover:text-foreground hover:bg-white/5'
                      }`
                    }
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </div>

              <div className="pt-4 border-t border-border">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="w-full text-xs text-danger hover:bg-danger/10 justify-start"
                  leftIcon={<LogOut className="w-3.5 h-3.5" />}
                >
                  Sign Out
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Page Container */}
        <main className="p-4 sm:p-8 flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
