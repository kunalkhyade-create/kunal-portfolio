import React, { useEffect, useState } from 'react';
import { Save, User, MapPin, Mail, Phone, Github, Linkedin, Loader2, Sparkles } from 'lucide-react';
import { portfolioService } from '../services/portfolioService';
import { adminService } from '../services/adminService';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';

export const AdminProfile: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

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
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [currentAvatarUrl, setCurrentAvatarUrl] = useState('');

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
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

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

      if (avatarFile) {
        formData.append('avatar', avatarFile);
      }

      const res = await adminService.updateProfile(formData);
      setSuccessMsg('Profile updated successfully!');
      if (res.profile?.avatarUrl) {
        setCurrentAvatarUrl(res.profile.avatarUrl);
      }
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

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Profile & Bio Management</h1>
        <p className="text-xs text-muted mt-1">
          Update your public developer identity, headline, tagline, and contact channels.
        </p>
      </div>

      {successMsg && (
        <div className="p-3.5 rounded-xl bg-success/10 border border-success/30 text-success text-xs font-medium">
          {successMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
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

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Profile Avatar (Cloudinary Upload)</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setAvatarFile(e.target.files?.[0] || null)}
              className="w-full text-xs text-muted file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-primary file:text-white"
            />
            {currentAvatarUrl && !avatarFile && (
              <p className="text-[11px] text-muted truncate mt-1">Current avatar: {currentAvatarUrl}</p>
            )}
          </div>
        </Card>

        {/* Contact Coordinates & Availability */}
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

        <div className="flex justify-end">
          <Button type="submit" variant="primary" size="lg" isLoading={saving} leftIcon={<Save className="w-4 h-4" />}>
            Save Profile Changes
          </Button>
        </div>
      </form>
    </div>
  );
};
