import React, { useEffect, useState } from 'react';
import { Upload, FileText, CheckCircle2, Download, Trash2, Loader2, ExternalLink } from 'lucide-react';
import { adminService } from '../services/adminService';
import { IResume } from '../types';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

export const AdminResume: React.FC = () => {
  const [resumes, setResumes] = useState<IResume[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [uploading, setUploading] = useState<boolean>(false);
  const [resumeTitle, setResumeTitle] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const loadResumes = async () => {
    try {
      setLoading(true);
      const data = await adminService.getAllResumes();
      setResumes(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadResumes();
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      alert('Please select a PDF file');
      return;
    }
    if (selectedFile.type !== 'application/pdf') {
      alert('Only PDF files are supported for resume management.');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('resume', selectedFile);
      if (resumeTitle) formData.append('title', resumeTitle);

      await adminService.uploadResume(formData);
      setSelectedFile(null);
      setResumeTitle('');
      await loadResumes();
      alert('New resume PDF successfully uploaded and activated!');
    } catch (err: any) {
      alert(err.message || 'Failed to upload resume');
    } finally {
      setUploading(false);
    }
  };

  const handleActivate = async (id: string) => {
    try {
      await adminService.setActiveResume(id);
      await loadResumes();
    } catch (err: any) {
      alert(err.message || 'Failed to activate resume');
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete resume "${title}"?`)) return;
    try {
      await adminService.deleteResume(id);
      await loadResumes();
    } catch (err: any) {
      alert(err.message || 'Failed to delete resume');
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Resume Management</h1>
        <p className="text-xs text-muted mt-1">
          Upload PDF resumes to Cloudinary, version files, and activate the public download target.
        </p>
      </div>

      {/* Upload New Resume Card */}
      <Card className="p-6">
        <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
          <Upload className="w-4 h-4 text-primary" /> Upload New Resume PDF
        </h3>
        <form onSubmit={handleUpload} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Custom Resume Label / Version</label>
              <input
                type="text"
                placeholder="Kunal_Khyade_Resume_2026.pdf"
                value={resumeTitle}
                onChange={(e) => setResumeTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Select PDF Document (Max 10MB) *</label>
              <input
                type="file"
                required
                accept="application/pdf"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                className="w-full text-xs text-muted file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-primary file:text-white"
              />
            </div>
          </div>

          <Button type="submit" variant="primary" size="md" isLoading={uploading} leftIcon={<Upload className="w-4 h-4" />}>
            Upload & Activate PDF
          </Button>
        </form>
      </Card>

      {/* Resume Version History List */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-foreground">Uploaded Resume Versions</h3>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-6 h-6 text-primary animate-spin" />
          </div>
        ) : resumes.length === 0 ? (
          <Card className="p-6 text-center text-xs text-muted">
            No uploaded resumes found. Upload a PDF using the form above.
          </Card>
        ) : (
          <div className="space-y-3">
            {resumes.map((res) => (
              <Card
                key={res._id}
                className={`p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                  res.isActive ? 'border-primary/50 bg-[#171A24]' : 'bg-[#11131B]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      res.isActive
                        ? 'bg-primary/20 text-primary border border-primary/40'
                        : 'bg-white/5 text-muted border border-border'
                    }`}
                  >
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-foreground">{res.title}</span>
                      {res.isActive && (
                        <Badge variant="success" size="sm">
                          <CheckCircle2 className="w-3 h-3" /> Active Public Download
                        </Badge>
                      )}
                    </div>
                    <span className="text-[11px] text-muted">
                      Uploaded: {res.uploadedAt ? new Date(res.uploadedAt).toLocaleDateString() : 'Recent'}
                      {res.fileSize ? ` • ${(res.fileSize / 1024 / 1024).toFixed(2)} MB` : ''}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <a href={res.fileUrl} target="_blank" rel="noopener noreferrer">
                    <Button size="sm" variant="outline" className="text-xs" rightIcon={<ExternalLink className="w-3 h-3" />}>
                      Preview
                    </Button>
                  </a>

                  {!res.isActive && res._id && (
                    <Button size="sm" variant="secondary" onClick={() => handleActivate(res._id!)} className="text-xs">
                      Set Active
                    </Button>
                  )}

                  {res._id && (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDelete(res._id!, res.title)}
                      className="p-2 text-danger hover:bg-danger/10 text-xs"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
