import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Loader2 } from 'lucide-react';
import { portfolioService } from '../services/portfolioService';
import { adminService } from '../services/adminService';
import { ISkill, SkillCategory } from '../types';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';

const categories: SkillCategory[] = [
  'Programming Languages',
  'Frontend Development',
  'Backend Development',
  'Database',
  'Tools and Platforms',
];

export const AdminSkills: React.FC = () => {
  const [skills, setSkills] = useState<ISkill[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [editingSkill, setEditingSkill] = useState<ISkill | null>(null);

  const [name, setName] = useState('');
  const [category, setCategory] = useState<SkillCategory>('Programming Languages');
  const [order, setOrder] = useState<number>(0);
  const [isPublished, setIsPublished] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const loadSkills = async () => {
    try {
      setLoading(true);
      const data = await portfolioService.getSkills();
      setSkills(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSkills();
  }, []);

  const openCreateModal = () => {
    setEditingSkill(null);
    setName('');
    setCategory('Programming Languages');
    setOrder(skills.length + 1);
    setIsPublished(true);
    setModalOpen(true);
  };

  const openEditModal = (skill: ISkill) => {
    setEditingSkill(skill);
    setName(skill.name);
    setCategory(skill.category);
    setOrder(skill.order);
    setIsPublished(skill.isPublished);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const payload = { name, category, order: Number(order), isPublished };
      if (editingSkill) {
        await adminService.updateSkill(editingSkill._id, payload);
      } else {
        await adminService.createSkill(payload);
      }
      setModalOpen(false);
      await loadSkills();
    } catch (err: any) {
      alert(err.message || 'Failed to save skill');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string, skillName: string) => {
    if (!window.confirm(`Delete skill "${skillName}"?`)) return;
    try {
      await adminService.deleteSkill(id);
      await loadSkills();
    } catch (err: any) {
      alert(err.message || 'Failed to delete skill');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Skills Management</h1>
          <p className="text-xs text-muted mt-1">
            Organize skills across verified categories. Clean tags with zero arbitrary percentage bars.
          </p>
        </div>
        <Button size="sm" variant="primary" onClick={openCreateModal} leftIcon={<Plus className="w-4 h-4" />}>
          Add New Skill
        </Button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      ) : (
        <div className="space-y-8">
          {categories.map((cat) => {
            const catSkills = skills.filter((s) => s.category === cat);
            return (
              <div key={cat} className="space-y-3">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <span>{cat}</span>
                    <Badge variant="primary" size="sm">
                      {catSkills.length}
                    </Badge>
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {catSkills.map((skill) => (
                    <Card key={skill._id} className="p-3.5 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-white/5 border border-border flex items-center justify-center font-bold text-xs text-secondary">
                          {skill.name.substring(0, 2).toUpperCase()}
                        </div>
                        <span className="text-xs font-semibold text-foreground">{skill.name}</span>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openEditModal(skill)}
                          className="p-1 rounded text-muted hover:text-foreground"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(skill._id, skill.name)}
                          className="p-1 rounded text-danger hover:text-danger hover:bg-danger/10"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingSkill ? 'Edit Skill' : 'Add New Skill'}
        maxWidth="md"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Skill Name *</label>
            <input
              type="text"
              required
              placeholder="React, TypeScript, Docker..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Category *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as SkillCategory)}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Display Order</label>
            <input
              type="number"
              value={order}
              onChange={(e) => setOrder(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-border text-sm"
            />
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              id="skillPublished"
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="w-4 h-4 rounded text-primary focus:ring-primary bg-[#11131B] border-border"
            />
            <label htmlFor="skillPublished" className="text-xs font-medium cursor-pointer">
              Publish skill publicly
            </label>
          </div>

          <div className="pt-4 border-t border-border flex justify-end gap-3">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" isLoading={isSaving}>
              {editingSkill ? 'Save Changes' : 'Create Skill'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
