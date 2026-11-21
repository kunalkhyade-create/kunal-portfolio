import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, ExternalLink, Github, Eye, EyeOff, Loader2 } from 'lucide-react';
import { portfolioService } from '../services/portfolioService';
import { adminService } from '../services/adminService';
import { IProject, ProjectStatus } from '../types';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';

export const AdminProjects: React.FC = () => {
  const [projects, setProjects] = useState<IProject[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [editingProject, setEditingProject] = useState<IProject | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [problemSolved, setProblemSolved] = useState('');
  const [techStackStr, setTechStackStr] = useState('');
  const [featuresStr, setFeaturesStr] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [status, setStatus] = useState<ProjectStatus>('In Progress');
  const [isPublished, setIsPublished] = useState(true);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const data = await portfolioService.getProjects();
      setProjects(data);
    } catch (err) {
      console.error('Failed to load projects:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const openCreateModal = () => {
    setEditingProject(null);
    setTitle('');
    setDescription('');
    setProblemSolved('');
    setTechStackStr('');
    setFeaturesStr('');
    setRepoUrl('');
    setLiveUrl('');
    setStatus('In Progress');
    setIsPublished(true);
    setThumbnailFile(null);
    setThumbnailUrl('');
    setModalOpen(true);
  };

  const openEditModal = (proj: IProject) => {
    setEditingProject(proj);
    setTitle(proj.title);
    setDescription(proj.description);
    setProblemSolved(proj.problemSolved);
    setTechStackStr(proj.techStack.join(', '));
    setFeaturesStr(proj.features.join('\n'));
    setRepoUrl(proj.repoUrl);
    setLiveUrl(proj.liveUrl || '');
    setStatus(proj.status);
    setIsPublished(proj.isPublished);
    setThumbnailFile(null);
    setThumbnailUrl(proj.thumbnailUrl || '');
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('problemSolved', problemSolved);
      formData.append('repoUrl', repoUrl);
      formData.append('liveUrl', liveUrl);
      formData.append('status', status);
      formData.append('isPublished', String(isPublished));

      const techArray = techStackStr
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      formData.append('techStack', JSON.stringify(techArray));

      const featuresArray = featuresStr
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean);
      formData.append('features', JSON.stringify(featuresArray));

      if (thumbnailFile) {
        formData.append('thumbnail', thumbnailFile);
      } else if (thumbnailUrl) {
        formData.append('thumbnailUrl', thumbnailUrl);
      }

      if (editingProject) {
        await adminService.updateProject(editingProject._id, formData);
      } else {
        await adminService.createProject(formData);
      }

      setModalOpen(false);
      await loadProjects();
    } catch (err: any) {
      alert(err.message || 'Failed to save project');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;
    try {
      await adminService.deleteProject(id);
      await loadProjects();
    } catch (err: any) {
      alert(err.message || 'Failed to delete project');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Project Management</h1>
          <p className="text-xs text-muted mt-1">
            Create, update, upload screenshots to Cloudinary, and manage public visibility.
          </p>
        </div>
        <Button size="sm" variant="primary" onClick={openCreateModal} leftIcon={<Plus className="w-4 h-4" />}>
          Add New Project
        </Button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj) => (
            <Card key={proj._id} className="p-0 overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative h-40 bg-[#11131B] border-b border-border">
                  {proj.thumbnailUrl ? (
                    <img src={proj.thumbnailUrl} alt={proj.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted font-mono text-xs">
                      No Screenshot
                    </div>
                  )}
                  <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                    <Badge variant={proj.status === 'Completed' ? 'success' : 'warning'} size="sm">
                      {proj.status}
                    </Badge>
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-foreground truncate">{proj.title}</h3>
                    {proj.isPublished ? (
                      <span className="text-[10px] text-success flex items-center gap-1 font-semibold">
                        <Eye className="w-3 h-3" /> Live
                      </span>
                    ) : (
                      <span className="text-[10px] text-muted flex items-center gap-1 font-semibold">
                        <EyeOff className="w-3 h-3" /> Hidden
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted line-clamp-2">{proj.description}</p>
                </div>
              </div>

              <div className="p-4 bg-[#11131B]/50 border-t border-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <a
                    href={proj.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 text-muted hover:text-foreground"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 text-secondary hover:underline"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <Button size="sm" variant="ghost" onClick={() => openEditModal(proj)} className="p-1.5 text-xs">
                    <Edit2 className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(proj._id, proj.title)}
                    className="p-1.5 text-xs text-danger hover:text-danger hover:bg-danger/10"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingProject ? 'Edit Project' : 'Create New Project'}
        maxWidth="2xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Project Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Short Description *</label>
            <textarea
              required
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Problem Solved *</label>
            <textarea
              required
              rows={2}
              value={problemSolved}
              onChange={(e) => setProblemSolved(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Tech Stack (comma separated) *</label>
              <input
                type="text"
                required
                placeholder="React, TypeScript, Node.js, Express"
                value={techStackStr}
                onChange={(e) => setTechStackStr(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Project Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm text-foreground"
              >
                <option value="Completed">Completed</option>
                <option value="In Progress">In Progress</option>
                <option value="Planned">Planned</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Key Features (one per line)</label>
            <textarea
              rows={3}
              placeholder="City exploration&#10;Route recommendations&#10;Traffic updates"
              value={featuresStr}
              onChange={(e) => setFeaturesStr(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">GitHub Repository URL *</label>
              <input
                type="url"
                required
                placeholder="https://github.com/kunalkhyade-create/..."
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Live Demo URL (optional)</label>
              <input
                type="url"
                placeholder="https://my-demo-app.vercel.app"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Screenshot Upload (Cloudinary) or Image URL</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setThumbnailFile(e.target.files?.[0] || null)}
              className="w-full text-xs text-muted file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-primary file:text-white hover:file:brightness-110"
            />
            {thumbnailUrl && !thumbnailFile && (
              <p className="text-[11px] text-muted truncate mt-1">Current Image: {thumbnailUrl}</p>
            )}
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              id="isPublished"
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="w-4 h-4 rounded text-primary focus:ring-primary bg-[#11131B] border-border"
            />
            <label htmlFor="isPublished" className="text-xs font-medium cursor-pointer">
              Publish project publicly on portfolio
            </label>
          </div>

          <div className="pt-4 border-t border-border flex justify-end gap-3">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" isLoading={isSaving}>
              {editingProject ? 'Save Changes' : 'Create Project'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
