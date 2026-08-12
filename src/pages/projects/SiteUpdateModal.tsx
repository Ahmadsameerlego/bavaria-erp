import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/ui/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { SiteUpdate, WorkActivity } from '../../types';
import { Plus, Trash2 } from 'lucide-react';

interface SiteUpdateModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string;
  updateToEdit?: SiteUpdate | null;
  onSuccess: (msg: string) => void;
}

export const SiteUpdateModal: React.FC<SiteUpdateModalProps> = ({
  isOpen,
  onClose,
  projectId,
  updateToEdit,
  onSuccess
}) => {
  const { t, language } = useLanguage();
  const { projects, employees, addSiteUpdate, updateSiteUpdate, addWorkActivity } = useApp();

  const project = projects.find(p => p.id === projectId) || projects[0];
  const siteEngineers = employees.filter(e => e.workerType === 'Site Engineer') || [employees[0]];

  const [formData, setFormData] = useState({
    engineerId: siteEngineers[0]?.id || 'emp-1',
    engineerName: siteEngineers[0]?.name || 'م. كريم الشناوي',
    summary: '',
    progress: 70,
    notes: ''
  });

  const [activitiesList, setActivitiesList] = useState<Array<{ trade: string; title: string; progress: number }>>([
    { trade: 'Electrical', title: 'تأسيس مواسير وتمرير الكابلات بالدور الأرضي', progress: 70 },
    { trade: 'HVAC', title: 'تركيب فتحات التكييف الدائرية الجانبية بالمجلس', progress: 85 }
  ]);

  useEffect(() => {
    if (updateToEdit) {
      setFormData({
        engineerId: updateToEdit.engineerId,
        engineerName: updateToEdit.engineerName,
        summary: updateToEdit.summary,
        progress: updateToEdit.progress,
        notes: updateToEdit.notes || ''
      });
    } else {
      setFormData({
        engineerId: siteEngineers[0]?.id || 'emp-1',
        engineerName: siteEngineers[0]?.name || 'م. كريم الشناوي',
        summary: '',
        progress: 70,
        notes: ''
      });
    }
  }, [updateToEdit, isOpen]);

  const handleAddActivityRow = () => {
    setActivitiesList(prev => [
      ...prev,
      { trade: 'Finishing', title: 'تركيب أرضيات الرخام بالمدخل', progress: 50 }
    ]);
  };

  const handleRemoveActivityRow = (index: number) => {
    setActivitiesList(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.summary.trim()) return;

    const eng = employees.find(e => e.id === formData.engineerId);

    if (updateToEdit) {
      updateSiteUpdate({
        ...updateToEdit,
        ...formData,
        engineerName: eng ? eng.name : formData.engineerName,
        engineerAvatar: eng ? eng.avatar : 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
      });
      onSuccess(language === 'ar' ? 'تم تحديث التقرير الموقع اليومي' : 'Site update saved');
    } else {
      const created = addSiteUpdate({
        projectId: project.id,
        projectName: project.name,
        engineerId: formData.engineerId,
        engineerName: eng ? eng.name : formData.engineerName,
        engineerAvatar: eng ? eng.avatar : 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
        summary: formData.summary,
        progress: formData.progress,
        notes: formData.notes
      });

      // Save work activities
      activitiesList.forEach(act => {
        addWorkActivity({
          siteUpdateId: created.id,
          projectId: project.id,
          trade: act.trade,
          title: act.title,
          progress: act.progress,
          status: act.progress === 100 ? 'Completed' : 'In Progress',
          statusAr: act.progress === 100 ? 'مكتملة' : 'قيد التنفيذ'
        });
      });

      onSuccess(language === 'ar' ? 'تم تسجيل التقرير الموقع اليومي بنجاح!' : 'Daily site update logged!');
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={updateToEdit ? 'تعديل التقرير الموقع اليومي' : 'تسجيل تقرير موقعي يومي (Daily Site Update)'}
      subtitle={`تابع لمشروع: ${project.name}`}
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            المهندس المسؤول عن التقرير *
          </label>
          <select
            value={formData.engineerId}
            onChange={(e) => setFormData({ ...formData, engineerId: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
          >
            {siteEngineers.map(eng => (
              <option key={eng.id} value={eng.id}>{eng.name} ({eng.roleAr})</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            ملخص الأعمال المنفذة اليوم (Work Summary) *
          </label>
          <textarea
            rows={3}
            required
            placeholder="مثال: تم الانتهاء من التأسيس الكهربائي بالدور الأرضي ومراجعة عينات الرخام الموردة للموقع..."
            value={formData.summary}
            onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs font-bold mb-1">
            <label className="text-[var(--text-muted)]">نسبة إنجاز الأعمال اليومية المعلنة:</label>
            <span className="font-mono text-[#5A0718] dark:text-[#F3EEE4]">{formData.progress}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={formData.progress}
            onChange={(e) => setFormData({ ...formData, progress: Number(e.target.value) })}
            className="w-full accent-[#5A0718] cursor-pointer"
          />
        </div>

        {/* Work Activities Subsection */}
        <div className="pt-3 border-t border-[var(--border-subtle)] space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-[var(--text-main)]">الأنشطة والمهام الفرعية الموقعية (Work Activities):</label>
            <button
              type="button"
              onClick={handleAddActivityRow}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-semibold text-[#5A0718] dark:text-[#F3EEE4] bg-[#5A0718]/10 hover:bg-[#5A0718]/20"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>إضافة نشاط</span>
            </button>
          </div>

          <div className="space-y-2 max-h-48 overflow-y-auto">
            {activitiesList.map((act, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] grid grid-cols-12 gap-2 items-center text-xs">
                <div className="col-span-3">
                  <select
                    value={act.trade}
                    onChange={(e) => {
                      const val = e.target.value;
                      setActivitiesList(prev => prev.map((item, i) => i === idx ? { ...item, trade: val } : item));
                    }}
                    className="w-full px-2 py-1 text-xs bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded"
                  >
                    <option value="Electrical">كهرباء</option>
                    <option value="Plumbing">سباكة</option>
                    <option value="HVAC">تكييف</option>
                    <option value="Finishing">تشطيبات ورخام</option>
                    <option value="Painting">دهانات</option>
                  </select>
                </div>

                <div className="col-span-6">
                  <input
                    type="text"
                    value={act.title}
                    onChange={(e) => {
                      const val = e.target.value;
                      setActivitiesList(prev => prev.map((item, i) => i === idx ? { ...item, title: val } : item));
                    }}
                    className="w-full px-2 py-1 text-xs bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded"
                  />
                </div>

                <div className="col-span-2 text-center">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={act.progress}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setActivitiesList(prev => prev.map((item, i) => i === idx ? { ...item, progress: val } : item));
                    }}
                    className="w-full px-1 py-1 text-xs text-center font-mono bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded"
                  />
                </div>

                <div className="col-span-1 text-center">
                  <button
                    type="button"
                    onClick={() => handleRemoveActivityRow(idx)}
                    className="p-1 text-rose-600 hover:bg-rose-500/10 rounded"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            ملاحظات المهندس والتشديدات الموقعية
          </label>
          <input
            type="text"
            placeholder="ملاحظات المتابعة والتعليمات الفنية للمقاولين..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] rounded-lg transition-colors cursor-pointer"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xs font-semibold text-[#F3EEE4] bg-[#5A0718] hover:bg-[#72091F] rounded-lg transition-colors shadow-sm cursor-pointer"
          >
            حفظ التقرير الموقع
          </button>
        </div>
      </form>
    </Modal>
  );
};
