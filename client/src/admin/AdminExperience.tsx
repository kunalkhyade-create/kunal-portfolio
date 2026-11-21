import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Loader2, Briefcase } from 'lucide-react';
import { portfolioService } from '../services/portfolioService';
import { adminService } from '../services/adminService';
import { IExperience, ExperienceType } from '../types';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';

export const AdminExperience: React.FC = () => {
  const [experience, setExperience] = useState<IExperience[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [editingExp, setEditingExp] = useState<IExperience | null>(null);

  const [title, setTitle] = useState('');
  const [organization, setOrganization] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState<ExperienceType>('Industrial Program');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isCurrent, setIsCurrent] = useState(false);
  const [responsibilitiesStr, setResponsibilitiesStr] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await portfolioService.getExperience();
      setExperience(data);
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
    setEditingExp(null);
    setTitle('');
    setOrganization('');
    setLocation('Maharashtra, India');
    setType('Industrial Program');
    setStartDate('2024');
    setEndDate('2024');
    setIsCurrent(false);
    setResponsibilitiesStr('');
    setModalOpen(true);
  };

  const openEditModal = (exp: IExperience) => {
    setEditingExp(exp);
    setTitle(exp.title);
    setOrganization(exp.organization);
    setLocation(exp.location || '');
    setType(exp.type);
    setStartDate(exp.startDate);
    setEndDate(exp.endDate || 'Present');
    setIsCurrent(exp.isCurrent);
    setResponsibilitiesStr(exp.responsibilities?.join('\n') || '');
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const responsibilities = responsibilitiesStr
        .split('\n')
        .map((r) => r.trim())
        .filter(Boolean);

      const payload = {
        title,
        organization,
        location,
        type,
        startDate,
        endDate,
        isCurrent,
        responsibilities,
      };

      if (editingExp) {
        await adminService.updateExperience(editingExp._id, payload);
      } else {
        await adminService.createExperience(payload);
      }
      setModalOpen(false);
      await loadData();
    } catch (err: any) {
      alert(err.message || 'Failed to save experience');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete entry "${name}"?`)) return;
    try {
      await adminService.deleteExperience(id);
      await loadData();
    } catch (err: any) {
      alert(err.message || 'Failed to delete experience');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Experience & Activities</h1>
          <p className="text-xs text-muted mt-1">
            Manage internships, industrial exposures, and technical programs.
          </p>
        </div>
        <Button size="sm" variant="primary" onClick={openCreateModal} leftIcon={<Plus className="w-4 h-4" />}>
          Add Experience
        </Button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      ) : (
        <div className="space-y-4">
          {experience.map((exp) => (
            <Card key={exp._id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-foreground">{exp.title}</h3>
                    <Badge variant="primary" size="sm">
                      {exp.type}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted font-medium mt-0.5">
                    {exp.organization} {exp.location && `• ${exp.location}`} • ({exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate})
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <Button size="sm" variant="ghost" onClick={() => openEditModal(exp)} className="text-xs">
                  <Edit2 className="w-3.5 h-3.5 mr-1" /> Edit
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleDelete(exp._id, exp.title)}
                  className="text-xs text-danger hover:text-danger hover:bg-danger/10"
                >
                  <Trash2 className="w-3.5 h-3.5 mr-1" /> Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingExp ? 'Edit Experience' : 'Add Experience'}
        maxWidth="lg"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Title / Role *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Organization *</label>
              <input
                type="text"
                required
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as ExperienceType)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              >
                <option value="Industrial Program">Industrial Program</option>
                <option value="Internship">Internship</option>
                <option value="Leadership">Leadership</option>
                <option value="Extracurricular">Extracurricular</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Start Date *</label>
              <input
                type="text"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">End Date</label>
              <input
                type="text"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Responsibilities (one per line)</label>
            <textarea
              rows={3}
              value={responsibilitiesStr}
              onChange={(e) => setResponsibilitiesStr(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>

          <div className="pt-4 border-t border-border flex justify-end gap-3">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" isLoading={isSaving}>
              Save Entry
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
