import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Loader2, GraduationCap } from 'lucide-react';
import { portfolioService } from '../services/portfolioService';
import { adminService } from '../services/adminService';
import { IEducation } from '../types';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';

export const AdminEducation: React.FC = () => {
  const [education, setEducation] = useState<IEducation[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [editingEdu, setEditingEdu] = useState<IEducation | null>(null);

  const [institution, setInstitution] = useState('');
  const [degree, setDegree] = useState('');
  const [department, setDepartment] = useState('');
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [grade, setGrade] = useState('');
  const [description, setDescription] = useState('');
  const [achievementsStr, setAchievementsStr] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await portfolioService.getEducation();
      setEducation(data);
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
    setEditingEdu(null);
    setInstitution('Dr. D. Y. Patil College of Engineering & Innovation');
    setDegree('B.Tech in Computer Engineering');
    setDepartment('Department of Computer Engineering');
    setLocation('Varale, Pune, Maharashtra');
    setStartDate('2023');
    setEndDate('Present');
    setGrade('');
    setDescription('');
    setAchievementsStr('');
    setModalOpen(true);
  };

  const openEditModal = (edu: IEducation) => {
    setEditingEdu(edu);
    setInstitution(edu.institution);
    setDegree(edu.degree);
    setDepartment(edu.department);
    setLocation(edu.location);
    setStartDate(edu.startDate);
    setEndDate(edu.endDate || 'Present');
    setGrade(edu.grade || '');
    setDescription(edu.description || '');
    setAchievementsStr(edu.achievements?.join('\n') || '');
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const achievements = achievementsStr
        .split('\n')
        .map((a) => a.trim())
        .filter(Boolean);

      const payload = {
        institution,
        degree,
        department,
        location,
        startDate,
        endDate,
        grade,
        description,
        achievements,
      };

      if (editingEdu) {
        await adminService.updateEducation(editingEdu._id, payload);
      } else {
        await adminService.createEducation(payload);
      }
      setModalOpen(false);
      await loadData();
    } catch (err: any) {
      alert(err.message || 'Failed to save education record');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string, deg: string) => {
    if (!window.confirm(`Delete record "${deg}"?`)) return;
    try {
      await adminService.deleteEducation(id);
      await loadData();
    } catch (err: any) {
      alert(err.message || 'Failed to delete education record');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Education Management</h1>
          <p className="text-xs text-muted mt-1">Manage academic qualifications, degrees, and institutions.</p>
        </div>
        <Button size="sm" variant="primary" onClick={openCreateModal} leftIcon={<Plus className="w-4 h-4" />}>
          Add Education Record
        </Button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      ) : (
        <div className="space-y-4">
          {education.map((edu) => (
            <Card key={edu._id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">{edu.degree}</h3>
                  <p className="text-xs text-secondary font-medium">{edu.institution} ({edu.location})</p>
                  <p className="text-[11px] text-muted mt-1">
                    {edu.startDate} – {edu.endDate || 'Present'} • {edu.department}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <Button size="sm" variant="ghost" onClick={() => openEditModal(edu)} className="text-xs">
                  <Edit2 className="w-3.5 h-3.5 mr-1" /> Edit
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleDelete(edu._id, edu.degree)}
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
        title={editingEdu ? 'Edit Education' : 'Add Education'}
        maxWidth="lg"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Degree / Program Title *</label>
            <input
              type="text"
              required
              value={degree}
              onChange={(e) => setDegree(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Institution Name *</label>
            <input
              type="text"
              required
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Department</label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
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
              <label className="text-xs font-semibold">Start Year / Date *</label>
              <input
                type="text"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">End Year (or Present)</label>
              <input
                type="text"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Key Highlights (one per line)</label>
            <textarea
              rows={3}
              value={achievementsStr}
              onChange={(e) => setAchievementsStr(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>

          <div className="pt-4 border-t border-border flex justify-end gap-3">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" isLoading={isSaving}>
              Save Record
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
