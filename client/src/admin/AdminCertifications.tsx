import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, ExternalLink, Award, Loader2 } from 'lucide-react';
import { portfolioService } from '../services/portfolioService';
import { adminService } from '../services/adminService';
import { ICertification } from '../types';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';

export const AdminCertifications: React.FC = () => {
  const [certifications, setCertifications] = useState<ICertification[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [editingCert, setEditingCert] = useState<ICertification | null>(null);

  const [title, setTitle] = useState('');
  const [issuingOrganization, setIssuingOrganization] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [credentialId, setCredentialId] = useState('');
  const [verificationUrl, setVerificationUrl] = useState('');
  const [isPublished, setIsPublished] = useState(true);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await portfolioService.getCertifications();
      setCertifications(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreateModal = () => {
    setEditingCert(null);
    setTitle('');
    setIssuingOrganization('');
    setIssueDate('2024');
    setCredentialId('');
    setVerificationUrl('');
    setIsPublished(true);
    setImageFile(null);
    setImageUrl('');
    setModalOpen(true);
  };

  const openEditModal = (cert: ICertification) => {
    setEditingCert(cert);
    setTitle(cert.title);
    setIssuingOrganization(cert.issuingOrganization);
    setIssueDate(cert.issueDate);
    setCredentialId(cert.credentialId || '');
    setVerificationUrl(cert.verificationUrl || '');
    setIsPublished(cert.isPublished);
    setImageFile(null);
    setImageUrl(cert.imageUrl || '');
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('issuingOrganization', issuingOrganization);
      formData.append('issueDate', issueDate);
      formData.append('credentialId', credentialId);
      formData.append('verificationUrl', verificationUrl);
      formData.append('isPublished', String(isPublished));

      if (imageFile) {
        formData.append('image', imageFile);
      } else if (imageUrl) {
        formData.append('imageUrl', imageUrl);
      }

      if (editingCert) {
        await adminService.updateCertification(editingCert._id, formData);
      } else {
        await adminService.createCertification(formData);
      }
      setModalOpen(false);
      await loadData();
    } catch (err: any) {
      alert(err.message || 'Failed to save certification');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete certificate "${name}"?`)) return;
    try {
      await adminService.deleteCertification(id);
      await loadData();
    } catch (err: any) {
      alert(err.message || 'Failed to delete certification');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Certifications Management</h1>
          <p className="text-xs text-muted mt-1">Manage verified certificates, credentials, and verification links.</p>
        </div>
        <Button size="sm" variant="primary" onClick={openCreateModal} leftIcon={<Plus className="w-4 h-4" />}>
          Add Certification
        </Button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert) => (
            <Card key={cert._id} className="p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-foreground">{cert.title}</h3>
                <p className="text-xs text-secondary font-medium">{cert.issuingOrganization}</p>
                <p className="text-[11px] text-muted">Issued: {cert.issueDate}</p>
                {cert.credentialId && (
                  <p className="text-[10px] text-muted font-mono">ID: {cert.credentialId}</p>
                )}
              </div>

              <div className="pt-3 border-t border-border flex items-center justify-between">
                <div>
                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline inline-flex items-center gap-1"
                    >
                      Verify <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <Button size="sm" variant="ghost" onClick={() => openEditModal(cert)} className="p-1.5">
                    <Edit2 className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(cert._id, cert.title)}
                    className="p-1.5 text-danger hover:text-danger hover:bg-danger/10"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingCert ? 'Edit Certification' : 'Add Certification'}
        maxWidth="lg"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Certificate Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Issuing Organization *</label>
            <input
              type="text"
              required
              value={issuingOrganization}
              onChange={(e) => setIssuingOrganization(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Issue Date *</label>
              <input
                type="text"
                required
                placeholder="2024"
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Credential ID (optional)</label>
              <input
                type="text"
                value={credentialId}
                onChange={(e) => setCredentialId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Verification URL (optional)</label>
            <input
              type="url"
              placeholder="https://coursera.org/verify/..."
              value={verificationUrl}
              onChange={(e) => setVerificationUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Certificate Image (Cloudinary Upload)</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
              className="w-full text-xs text-muted file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-primary file:text-white"
            />
          </div>

          <div className="pt-4 border-t border-border flex justify-end gap-3">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" isLoading={isSaving}>
              Save Certificate
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
