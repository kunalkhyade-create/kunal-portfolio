import React, { useEffect, useState, useCallback } from 'react';
import {
  Images,
  Trash2,
  Copy,
  Search,
  Upload,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
} from 'lucide-react';
import { adminService } from '../services/adminService';
import { IMedia } from '../types';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { ImageUploader } from '../components/common/ImageUploader';

const SECTIONS = ['all', 'hero', 'about', 'projects', 'certifications', 'experience', 'achievements', 'settings', 'general'];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const AdminMediaLibrary: React.FC = () => {
  const [media, setMedia] = useState<IMedia[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState('');
  const [activeSection, setActiveSection] = useState('all');
  const [uploadSection, setUploadSection] = useState('general');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  const showToast = (type: 'success' | 'error', msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 3500);
  };

  const loadMedia = useCallback(async () => {
    try {
      setLoading(true);
      const params: { section?: string; search?: string } = {};
      if (activeSection !== 'all') params.section = activeSection;
      if (search.trim()) params.search = search.trim();
      const res = await adminService.media.getAll(params);
      setMedia(res.media);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [activeSection, search]);

  useEffect(() => {
    const timer = setTimeout(() => loadMedia(), 300);
    return () => clearTimeout(timer);
  }, [loadMedia]);

  const handleUpload = async () => {
    if (!uploadFile) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('image', uploadFile);
      fd.append('section', uploadSection);
      await adminService.media.upload(fd);
      setUploadFile(null);
      showToast('success', 'Image uploaded successfully!');
      await loadMedia();
    } catch (err: any) {
      showToast('error', err.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (item: IMedia) => {
    if (!window.confirm(`Delete "${item.originalFilename}"? This cannot be undone.`)) return;
    setDeletingId(item._id);
    try {
      await adminService.media.delete(item._id);
      setMedia((prev) => prev.filter((m) => m._id !== item._id));
      showToast('success', 'Media deleted.');
    } catch (err: any) {
      showToast('error', err.message || 'Delete failed.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleCopyUrl = (item: IMedia) => {
    navigator.clipboard.writeText(item.secure_url || item.url);
    setCopiedId(item._id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-foreground tracking-tight flex items-center gap-2">
          <Images className="w-6 h-6 text-primary" /> Media Library
        </h1>
        <p className="text-xs text-muted mt-1">
          Upload, manage, and organize all images used across your portfolio.
        </p>
      </div>

      {/* Toast */}
      {toast && (
        <div
          className={`flex items-center gap-2 p-3.5 rounded-xl border text-xs font-medium ${
            toast.type === 'success'
              ? 'bg-success/10 border-success/30 text-success'
              : 'bg-danger/10 border-danger/30 text-danger'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          {toast.msg}
          <button onClick={() => setToast(null)} className="ml-auto">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Upload Panel */}
      <Card className="p-6 space-y-4">
        <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
          <Upload className="w-4 h-4 text-primary" /> Upload New Image
        </h3>

        <ImageUploader
          label=""
          onFileSelect={(file) => setUploadFile(file)}
          onRemove={() => setUploadFile(null)}
          loading={uploading}
          hint="JPG, JPEG, PNG, WebP • Max 5MB"
        />

        {uploadFile && (
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
            <div className="space-y-1.5 flex-1">
              <label className="text-xs font-semibold">Section / Category</label>
              <select
                value={uploadSection}
                onChange={(e) => setUploadSection(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm text-foreground"
              >
                {SECTIONS.filter((s) => s !== 'all').map((s) => (
                  <option key={s} value={s}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <Button
              variant="primary"
              size="sm"
              onClick={handleUpload}
              isLoading={uploading}
              leftIcon={<Upload className="w-3.5 h-3.5" />}
            >
              {uploading ? 'Uploading…' : 'Upload Image'}
            </Button>
          </div>
        )}
      </Card>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="Search by filename…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm text-foreground placeholder:text-muted"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SECTIONS.map((s) => (
            <button
              key={s}
              onClick={() => setActiveSection(s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                activeSection === s
                  ? 'bg-primary text-white'
                  : 'bg-[#11131B] text-muted hover:text-foreground border border-border'
              }`}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      ) : media.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
            <Images className="w-8 h-8 text-primary/60" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">No images yet</p>
            <p className="text-xs text-muted mt-1">Upload an image above to get started.</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {media.map((item) => (
            <Card
              key={item._id}
              className="p-0 overflow-hidden group relative flex flex-col"
            >
              {/* Thumbnail */}
              <div className="relative h-32 bg-[#11131B]">
                <img
                  src={item.secure_url || item.url}
                  alt={item.altText || item.originalFilename}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    onClick={() => handleCopyUrl(item)}
                    title="Copy URL"
                    className="p-1.5 bg-primary/90 hover:bg-primary rounded-lg text-white transition-colors"
                  >
                    {copiedId === item._id ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    onClick={() => handleDelete(item)}
                    disabled={deletingId === item._id}
                    title="Delete"
                    className="p-1.5 bg-danger/90 hover:bg-danger rounded-lg text-white transition-colors disabled:opacity-50"
                  >
                    {deletingId === item._id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Trash2 className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="p-2 space-y-0.5 flex-1">
                <p
                  className="text-[10px] font-semibold text-foreground truncate"
                  title={item.originalFilename}
                >
                  {item.originalFilename}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-[9px] text-muted capitalize">{item.section}</span>
                  <span className="text-[9px] text-muted">{formatBytes(item.size)}</span>
                </div>
                {item.width && item.height && (
                  <p className="text-[9px] text-muted">
                    {item.width}×{item.height}
                  </p>
                )}
                <p className="text-[9px] text-muted">
                  {new Date(item.createdAt).toLocaleDateString()}
                </p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
