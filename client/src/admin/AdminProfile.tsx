import React, { useEffect, useState } from 'react';
import {
  Save,
  User,
  Sparkles,
  Loader2,
  Image as ImageIcon,
  Globe,
  Trash2,
  CheckCircle2,
  Eye,
  Camera,
} from 'lucide-react';
import { portfolioService } from '../services/portfolioService';
import { adminService } from '../services/adminService';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { ImageUploader } from '../components/common/ImageUploader';

export const AdminProfile: React.FC = () => {
  const { refetchData } = usePortfolioData();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Profile data state
  const [name, setName] = useState('');
  const [headline, setHeadline] = useState('');
  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [isAvailableForHire, setIsAvailableForHire] = useState(true);
  const [availabilityMessage, setAvailabilityMessage] = useState('');

  // Hero Visual & Image states
  const [heroVisualType, setHeroVisualType] = useState<'photo' | 'globe'>('photo');
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [currentAvatarUrl, setCurrentAvatarUrl] = useState('');
  const [removeAvatarRequested, setRemoveAvatarRequested] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        const data = await portfolioService.getProfile();
        setName(data.name || '');
        setHeadline(data.headline || '');
        setTitle(data.title || '');
        setTagline(data.tagline || '');
        setBio(data.bio || '');
        setLocation(data.location || '');
        setEmail(data.email || '');
        setPhoneNumber(data.phoneNumber || '');
        setGithubUrl(data.githubUrl || '');
        setLinkedinUrl(data.linkedinUrl || '');
        setIsAvailableForHire(data.isAvailableForHire ?? true);
        setAvailabilityMessage(data.availabilityMessage || '');
        setCurrentAvatarUrl(data.avatarUrl || '');
        setHeroVisualType(data.heroVisualType || 'photo');
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleAvatarSelect = (file: File) => {
    setAvatarFile(file);
    setRemoveAvatarRequested(false);
  };

  const handleAvatarRemove = () => {
    setAvatarFile(null);
    setCurrentAvatarUrl('');
    setRemoveAvatarRequested(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg(null);

    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('headline', headline);
      formData.append('title', title);
      formData.append('tagline', tagline);
      formData.append('bio', bio);
      formData.append('location', location);
      formData.append('email', email);
      formData.append('phoneNumber', phoneNumber);
      formData.append('githubUrl', githubUrl);
      formData.append('linkedinUrl', linkedinUrl);
      formData.append('isAvailableForHire', String(isAvailableForHire));
      formData.append('availabilityMessage', availabilityMessage);
      formData.append('heroVisualType', heroVisualType);

      if (avatarFile) {
        formData.append('avatar', avatarFile);
      } else if (removeAvatarRequested) {
        formData.append('removeAvatar', 'true');
      }

      const res = await adminService.updateProfile(formData);
      setSuccessMsg('Profile and Hero visual updated successfully! Changes are live on your portfolio.');

      if (res.profile?.avatarUrl !== undefined) {
        setCurrentAvatarUrl(res.profile.avatarUrl || '');
        setAvatarFile(null);
        setRemoveAvatarRequested(false);
      }

      // Synchronize public website context
      await refetchData();
    } catch (err: any) {
      alert(err.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  const activePhotoPreview = avatarFile ? URL.createObjectURL(avatarFile) : currentAvatarUrl;

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Profile & Hero Management</h1>
        <p className="text-xs text-muted mt-1">
          Upload your personal photograph for the Hero Section, manage visual presentation style, and update developer identity.
        </p>
      </div>

      {successMsg && (
        <div className="p-4 rounded-xl bg-success/10 border border-success/30 text-success text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {successMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* SECTION 1: HERO SECTION VISUAL & PERSONAL PHOTOGRAPH */}
        <Card className="p-6 space-y-6 border border-primary/20 bg-gradient-to-br from-[#11131B] to-[#171A24]">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <div className="flex items-center gap-2">
              <Camera className="w-5 h-5 text-primary" />
              <div>
                <h3 className="text-base font-bold text-foreground">Hero Section Visual & Profile Photo</h3>
                <p className="text-xs text-muted">
                  Choose what appears in the right-side visual area of your homepage.
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
              Hero Visual
            </span>
          </div>

          {/* Visual Style Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">Homepage Hero Visual Style</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Option A: Personal Profile Photograph */}
              <button
                type="button"
                onClick={() => setHeroVisualType('photo')}
                className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3 ${
                  heroVisualType === 'photo'
                    ? 'border-primary bg-primary/10 shadow-glow-primary'
                    : 'border-border bg-[#11131B] hover:border-primary/40'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    heroVisualType === 'photo'
                      ? 'bg-primary text-white'
                      : 'bg-white/5 text-muted'
                  }`}
                >
                  <ImageIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-foreground">Personal Profile Photo</span>
                    {heroVisualType === 'photo' && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-primary text-white font-semibold">Active</span>
                    )}
                  </div>
                  <p className="text-[11px] text-muted mt-1 leading-relaxed">
                    Displays your framed photograph with ambient purple/blue developer lighting & soft glow.
                  </p>
                </div>
              </button>

              {/* Option B: 3D Interactive Globe */}
              <button
                type="button"
                onClick={() => setHeroVisualType('globe')}
                className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3 ${
                  heroVisualType === 'globe'
                    ? 'border-secondary bg-secondary/10 shadow-glow-secondary'
                    : 'border-border bg-[#11131B] hover:border-secondary/40'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    heroVisualType === 'globe'
                      ? 'bg-secondary text-white'
                      : 'bg-white/5 text-muted'
                  }`}
                >
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-foreground">3D Interactive Globe</span>
                    {heroVisualType === 'globe' && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-secondary text-white font-semibold">Active</span>
                    )}
                  </div>
                  <p className="text-[11px] text-muted mt-1 leading-relaxed">
                    Interactive purple & blue Three.js geometric wireframe scene with particle orbits.
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Photo Upload & Preview Container */}
          <div className="pt-2 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Upload Controls (7 cols) */}
            <div className="md:col-span-7 space-y-3">
              <label className="text-xs font-semibold text-foreground flex items-center justify-between">
                <span>Upload Profile Photograph</span>
                {activePhotoPreview && (
                  <button
                    type="button"
                    onClick={handleAvatarRemove}
                    className="text-[11px] text-danger hover:underline inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" /> Remove Photo
                  </button>
                )}
              </label>

              <ImageUploader
                label=""
                currentImageUrl={activePhotoPreview}
                onFileSelect={handleAvatarSelect}
                onRemove={handleAvatarRemove}
                accept="image/jpeg,image/jpg,image/png,image/webp"
                maxSizeMB={5}
                hint="JPG, JPEG, PNG, WebP • Max 5MB • Portrait or square recommended"
              />

              <p className="text-[11px] text-muted leading-relaxed">
                Tip: Use a clear professional headshot or developer photo. The website automatically crops and fits it into the hero visual frame with object-fit cover and purple/blue lighting.
              </p>
            </div>

            {/* Live Hero Frame Preview (5 cols) */}
            <div className="md:col-span-5 flex flex-col items-center">
              <span className="text-xs font-semibold text-muted mb-2 flex items-center gap-1 self-start">
                <Eye className="w-3.5 h-3.5 text-primary" /> Live Hero Preview
              </span>

              <div className="relative w-full max-w-[240px] p-[2px] rounded-2xl bg-gradient-to-tr from-primary/70 via-secondary/40 to-primary/30 shadow-[0_0_30px_rgba(139,92,246,0.3)]">
                <div className="relative rounded-[14px] bg-[#11131B] p-2 overflow-hidden">
                  <div className="relative w-full h-[260px] rounded-xl overflow-hidden bg-[#08090D] flex items-center justify-center">
                    {activePhotoPreview ? (
                      <img
                        src={activePhotoPreview}
                        alt="Hero Preview"
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="text-center p-4">
                        <ImageIcon className="w-8 h-8 text-muted/40 mx-auto mb-2" />
                        <p className="text-[11px] text-muted font-medium">No photo selected</p>
                        <p className="text-[9px] text-muted/70 mt-0.5">3D Globe will render as fallback</p>
                      </div>
                    )}
                    {/* Overlay badge */}
                    <div className="absolute bottom-2 left-2 right-2 p-1.5 rounded-lg bg-black/70 backdrop-blur-sm border border-white/10 flex items-center justify-between text-[9px]">
                      <span className="font-semibold text-foreground truncate">{name || 'Kunal Khyade'}</span>
                      <span className="text-success font-medium flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-success" />
                        Active
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* SECTION 2: CORE BIOGRAPHY & HEADLINES */}
        <Card className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
            <User className="w-4 h-4 text-primary" /> Core Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Full Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Professional Role Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Hero Headline</label>
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Tagline</label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Detailed Biography</label>
            <textarea
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>
        </Card>

        {/* SECTION 3: CONTACT COORDINATES & AVAILABILITY */}
        <Card className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-secondary" /> Contact Details & Availability
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Email *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">GitHub Profile URL</label>
              <input
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold">LinkedIn Profile URL</label>
              <input
                type="url"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Availability Status Message</label>
            <input
              type="text"
              value={availabilityMessage}
              onChange={(e) => setAvailabilityMessage(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              id="isAvailable"
              type="checkbox"
              checked={isAvailableForHire}
              onChange={(e) => setIsAvailableForHire(e.target.checked)}
              className="w-4 h-4 rounded text-primary focus:ring-primary bg-[#11131B] border-border"
            />
            <label htmlFor="isAvailable" className="text-xs font-semibold cursor-pointer">
              Mark as available for internships & developer opportunities
            </label>
          </div>
        </Card>

        {/* Save Bar */}
        <div className="flex justify-end pt-2">
          <Button type="submit" variant="primary" size="lg" isLoading={saving} leftIcon={<Save className="w-4 h-4" />}>
            Save All Changes
          </Button>
        </div>
      </form>
    </div>
  );
};
