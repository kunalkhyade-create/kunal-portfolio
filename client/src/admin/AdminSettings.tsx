import React, { useEffect, useState } from 'react';
import { Save, Settings, Globe, Layout, Loader2 } from 'lucide-react';
import { portfolioService } from '../services/portfolioService';
import { adminService } from '../services/adminService';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';

export const AdminSettings: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const [siteTitle, setSiteTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [keywordsStr, setKeywordsStr] = useState('');
  const [footerText, setFooterText] = useState('');

  const [sections, setSections] = useState({
    hero: true,
    about: true,
    skills: true,
    projects: true,
    experience: true,
    education: true,
    certifications: true,
    contact: true,
  });

  useEffect(() => {
    const loadSettings = async () => {
      try {
        setLoading(true);
        const data = await portfolioService.getSettings();
        setSiteTitle(data.siteTitle || '');
        setMetaDescription(data.metaDescription || '');
        setKeywordsStr(data.keywords?.join(', ') || '');
        setFooterText(data.footerText || '');
        if (data.publishedSections) {
          setSections(data.publishedSections);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg(null);

    try {
      const keywords = keywordsStr
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean);

      const payload = {
        siteTitle,
        metaDescription,
        keywords,
        footerText,
        publishedSections: sections,
      };

      await adminService.updateSettings(payload);
      setSuccessMsg('Website settings and section preferences saved successfully!');
    } catch (err: any) {
      alert(err.message || 'Failed to update settings');
    } finally {
      setSaving(false);
    }
  };

  const handleSectionToggle = (key: keyof typeof sections) => {
    setSections((prev) => ({ ...prev, [key]: !prev[key] }));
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
        <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Website Settings & SEO</h1>
        <p className="text-xs text-muted mt-1">Configure global meta tags, footer content, and public section visibility.</p>
      </div>

      {successMsg && (
        <div className="p-3.5 rounded-xl bg-success/10 border border-success/30 text-success text-xs font-medium">
          {successMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* SEO & Meta Tags */}
        <Card className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
            <Globe className="w-4 h-4 text-primary" /> SEO & Meta Information
          </h3>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Browser Title *</label>
            <input
              type="text"
              required
              value={siteTitle}
              onChange={(e) => setSiteTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Meta Description</label>
            <textarea
              rows={2}
              value={metaDescription}
              onChange={(e) => setMetaDescription(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Keywords (comma separated)</label>
            <input
              type="text"
              value={keywordsStr}
              onChange={(e) => setKeywordsStr(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Footer Text / Disclaimer</label>
            <textarea
              rows={2}
              value={footerText}
              onChange={(e) => setFooterText(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>
        </Card>

        {/* Section Visibility Toggles */}
        <Card className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
            <Layout className="w-4 h-4 text-secondary" /> Public Section Visibility
          </h3>
          <p className="text-xs text-muted">
            Toggle which sections render on the public portfolio. Changes reflect instantly upon saving.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {Object.keys(sections).map((key) => {
              const secKey = key as keyof typeof sections;
              const isChecked = sections[secKey];
              return (
                <div
                  key={secKey}
                  onClick={() => handleSectionToggle(secKey)}
                  className={`p-3 rounded-xl border cursor-pointer select-none transition-colors flex items-center justify-between ${
                    isChecked
                      ? 'bg-primary/10 border-primary/40 text-foreground'
                      : 'bg-[#11131B] border-border text-muted'
                  }`}
                >
                  <span className="text-xs font-semibold capitalize">{secKey}</span>
                  <input
                    type="checkbox"
                    checked={isChecked}
                    readOnly
                    className="w-4 h-4 rounded text-primary focus:ring-primary"
                  />
                </div>
              );
            })}
          </div>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" variant="primary" size="lg" isLoading={saving} leftIcon={<Save className="w-4 h-4" />}>
            Save Website Settings
          </Button>
        </div>
      </form>
    </div>
  );
};
