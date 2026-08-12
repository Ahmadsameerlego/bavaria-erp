import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/ui/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { ContractorPayment } from '../../types';

interface ContractorDueModalProps {
  isOpen: boolean;
  onClose: () => void;
  cpToEdit?: ContractorPayment | null;
  defaultProjectId?: string;
  onSuccess: (msg: string) => void;
}

export const ContractorDueModal: React.FC<ContractorDueModalProps> = ({
  isOpen,
  onClose,
  cpToEdit,
  defaultProjectId,
  onSuccess
}) => {
  const { t, language } = useLanguage();
  const { projects, employees, stages, addContractorPayment, updateContractorPayment } = useApp();

  const [formData, setFormData] = useState({
    projectId: defaultProjectId || projects[0]?.id || '',
    stageId: '',
    workerId: employees[0]?.id || '',
    workDescription: '',
    completionPercent: 70,
    agreedAmount: 80000
  });

  const projectStages = stages.filter(s => s.projectId === formData.projectId);

  useEffect(() => {
    if (cpToEdit) {
      setFormData({
        projectId: cpToEdit.projectId,
        stageId: cpToEdit.stageId || '',
        workerId: cpToEdit.workerId,
        workDescription: cpToEdit.workDescription,
        completionPercent: cpToEdit.completionPercent,
        agreedAmount: cpToEdit.agreedAmount
      });
    } else {
      const proj = projects.find(p => p.id === (defaultProjectId || projects[0]?.id));
      const pStages = stages.filter(s => s.projectId === proj?.id);
      const worker = employees[0];

      setFormData({
        projectId: proj?.id || '',
        stageId: pStages[0]?.id || '',
        workerId: worker?.id || '',
        workDescription: `أعمال التأسيسات والتجميع بالموقع (${pStages[0]?.name || 'المرحلة الحالية'})`,
        completionPercent: pStages[0]?.progress || 70,
        agreedAmount: 80000
      });
    }
  }, [cpToEdit, isOpen, defaultProjectId, employees, projects, stages]);

  const handleProjectChange = (projId: string) => {
    const pStages = stages.filter(s => s.projectId === projId);
    setFormData({
      ...formData,
      projectId: projId,
      stageId: pStages[0]?.id || '',
      completionPercent: pStages[0]?.progress || 70
    });
  };

  const handleStageChange = (stgId: string) => {
    const stg = stages.find(s => s.id === stgId);
    setFormData({
      ...formData,
      stageId: stgId,
      completionPercent: stg ? stg.progress : formData.completionPercent,
      workDescription: stg ? `مستحقات أعمال مرحلة ${stg.name}` : formData.workDescription
    });
  };

  const calculatedDue = Math.round(formData.agreedAmount * (formData.completionPercent / 100));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.workDescription.trim() || formData.agreedAmount <= 0) return;

    const project = projects.find(p => p.id === formData.projectId);
    const stage = stages.find(s => s.id === formData.stageId);
    const worker = employees.find(e => e.id === formData.workerId);

    if (cpToEdit) {
      updateContractorPayment({
        ...cpToEdit,
        ...formData,
        projectName: project ? project.name : cpToEdit.projectName,
        stageName: stage ? stage.name : cpToEdit.stageName,
        workerName: worker ? worker.name : cpToEdit.workerName,
        workerRole: worker ? worker.roleAr : cpToEdit.workerRole,
        dueAmount: calculatedDue,
        remainingAmount: Math.max(0, calculatedDue - cpToEdit.paidAmount)
      });
      onSuccess(language === 'ar' ? 'تم تحديث مستحقات الصنايعي/المقاول' : 'Contractor due updated');
    } else {
      addContractorPayment({
        projectId: formData.projectId,
        projectName: project ? project.name : '',
        stageId: formData.stageId,
        stageName: stage ? stage.name : '',
        workerId: formData.workerId,
        workerName: worker ? worker.name : '',
        workerRole: worker ? worker.roleAr : '',
        workDescription: formData.workDescription,
        completionPercent: Number(formData.completionPercent),
        agreedAmount: Number(formData.agreedAmount),
        dueAmount: calculatedDue
      });
      onSuccess(language === 'ar' ? 'تم تسجيل إذن مستحقات الصنايعي ورفعه للاعتماد!' : 'Contractor payment due created!');
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={cpToEdit ? 'تعديل مستحقات مقاول/صنايعي' : 'تسجيل إذن مستحقات صنايعي / مقاول (Contractor Due)'}
      subtitle="حساب المستحقات المالية بناءً على الإنجاز الفعلي وقيمة الاتفاقية"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              المشروع *
            </label>
            <select
              value={formData.projectId}
              onChange={(e) => handleProjectChange(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            >
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.code})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              الصنايعي / المقاول المستحق *
            </label>
            <select
              value={formData.workerId}
              onChange={(e) => setFormData({ ...formData, workerId: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            >
              {employees.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.name} ({emp.roleAr})</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              المرحلة الميدانية (Stage)
            </label>
            <select
              value={formData.stageId}
              onChange={(e) => handleStageChange(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            >
              <option value="">بدون ربط بمرحلة</option>
              {projectStages.map(stg => (
                <option key={stg.id} value={stg.id}>{stg.name} (إنجاز {stg.progress}%)</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              نسبة الإنجاز المحسوبة (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={formData.completionPercent}
              onChange={(e) => setFormData({ ...formData, completionPercent: Number(e.target.value) })}
              className="w-full px-3 py-2 text-xs font-mono font-bold bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            وصف وبيان الأعمال المنفذة *
          </label>
          <input
            type="text"
            required
            placeholder="مثال: أعمال تجميع الخراطيم وتأسيس العلب واللوحات الفرعية للدور الأول"
            value={formData.workDescription}
            onChange={(e) => setFormData({ ...formData, workDescription: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              إجمالي قيمة الاتفاقية الكلية (Agreed Amount) *
            </label>
            <input
              type="number"
              required
              min="1"
              value={formData.agreedAmount}
              onChange={(e) => setFormData({ ...formData, agreedAmount: Number(e.target.value) })}
              className="w-full px-3 py-2 text-xs font-mono font-bold bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              المبلغ المستحق حالياً (Earned Due)
            </label>
            <div className="w-full px-3 py-2 text-xs font-mono font-bold bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-lg text-emerald-600 dark:text-emerald-400">
              {calculatedDue.toLocaleString()} ج.م ({formData.completionPercent}%)
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] rounded-lg cursor-pointer"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xs font-semibold text-[#F3EEE4] bg-[#5A0718] hover:bg-[#72091F] rounded-lg shadow-sm cursor-pointer"
          >
            رفع الإذن للاعتماد
          </button>
        </div>
      </form>
    </Modal>
  );
};
