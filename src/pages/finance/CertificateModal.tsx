import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/ui/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { ClientCertificate } from '../../types';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  certToEdit?: ClientCertificate | null;
  defaultProjectId?: string;
  onSuccess: (msg: string) => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  certToEdit,
  defaultProjectId,
  onSuccess
}) => {
  const { t, language } = useLanguage();
  const { projects, clients, stages, addCertificate, updateCertificate } = useApp();

  const [formData, setFormData] = useState({
    projectId: defaultProjectId || projects[0]?.id || '',
    clientId: clients[0]?.id || '',
    stageId: '',
    description: '',
    completionPercent: 70,
    grossAmount: 250000,
    deductions: 0,
    issueDate: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0]
  });

  const projectStages = stages.filter(s => s.projectId === formData.projectId);

  useEffect(() => {
    if (certToEdit) {
      setFormData({
        projectId: certToEdit.projectId,
        clientId: certToEdit.clientId,
        stageId: certToEdit.stageId || '',
        description: certToEdit.description,
        completionPercent: certToEdit.completionPercent,
        grossAmount: certToEdit.grossAmount,
        deductions: certToEdit.deductions || 0,
        issueDate: certToEdit.issueDate,
        dueDate: certToEdit.dueDate
      });
    } else {
      const selectedProj = projects.find(p => p.id === (defaultProjectId || projects[0]?.id));
      const client = clients.find(c => c.id === selectedProj?.clientId) || clients[0];
      const pStages = stages.filter(s => s.projectId === selectedProj?.id);

      setFormData({
        projectId: selectedProj?.id || '',
        clientId: client?.id || '',
        stageId: pStages[0]?.id || '',
        description: `مستخلص جاري عن أعمال الإنجاز بالموقع (${pStages[0]?.name || 'المرحلة الحالية'})`,
        completionPercent: pStages[0]?.progress || 70,
        grossAmount: 250000,
        deductions: 0,
        issueDate: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0]
      });
    }
  }, [certToEdit, isOpen, defaultProjectId]);

  const handleProjectChange = (projId: string) => {
    const proj = projects.find(p => p.id === projId);
    const client = clients.find(c => c.id === proj?.clientId);
    const pStages = stages.filter(s => s.projectId === projId);

    setFormData({
      ...formData,
      projectId: projId,
      clientId: client ? client.id : formData.clientId,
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
      description: stg ? `مستخلص جاري عن إنجاز ${stg.name}` : formData.description
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description.trim() || formData.grossAmount <= 0) return;

    const project = projects.find(p => p.id === formData.projectId);
    const client = clients.find(c => c.id === formData.clientId);
    const stage = stages.find(s => s.id === formData.stageId);

    const netAmount = Math.max(0, formData.grossAmount - (formData.deductions || 0));

    if (certToEdit) {
      updateCertificate({
        ...certToEdit,
        ...formData,
        projectName: project ? project.name : certToEdit.projectName,
        clientName: client ? client.name : certToEdit.clientName,
        stageName: stage ? stage.name : certToEdit.stageName,
        netAmount,
        remainingAmount: Math.max(0, netAmount - certToEdit.paidAmount)
      });
      onSuccess(language === 'ar' ? 'تم تحديث مستخلص العميل' : 'Certificate updated');
    } else {
      addCertificate({
        projectId: formData.projectId,
        projectName: project ? project.name : '',
        clientId: formData.clientId,
        clientName: client ? client.name : '',
        stageId: formData.stageId,
        stageName: stage ? stage.name : '',
        description: formData.description,
        completionPercent: Number(formData.completionPercent),
        grossAmount: Number(formData.grossAmount),
        deductions: Number(formData.deductions || 0),
        issueDate: formData.issueDate,
        dueDate: formData.dueDate
      });
      onSuccess(language === 'ar' ? 'تم إنشاء المستخلص ورفعه للعميل بنجاح!' : 'Client claim created!');
    }
    onClose();
  };

  const calculatedNet = Math.max(0, formData.grossAmount - (formData.deductions || 0));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={certToEdit ? 'تعديل مستخلص مالية عميل' : 'إصدار مستخلص جاري للعميل (Create Client Claim)'}
      subtitle="إصدار مستخلص مالي بناءً على نسبة الإنجاز والمراحل المعمارية المنفذة"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              المشروع المعماري *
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
              العميل المستهدف
            </label>
            <select
              value={formData.clientId}
              onChange={(e) => setFormData({ ...formData, clientId: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            >
              {clients.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              المرحلة الميدانية المرتبطة (Project Stage)
            </label>
            <select
              value={formData.stageId}
              onChange={(e) => handleStageChange(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            >
              <option value="">بدون ربط بمرحلة محددة</option>
              {projectStages.map(stg => (
                <option key={stg.id} value={stg.id}>{stg.name} (إنجاز {stg.progress}%)</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              نسبة الإنجاز المعتمدة بالمستخلص (%)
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
            بيان ووصف المستخلص *
          </label>
          <input
            type="text"
            required
            placeholder="مثال: مستخلص جاري #001 عن إنجاز 70% من أعمال تأسيس شبكات الكهرباء والسباكة"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              إجمالي قيمة الأعمال (Gross Amount) *
            </label>
            <input
              type="number"
              required
              min="1"
              value={formData.grossAmount}
              onChange={(e) => setFormData({ ...formData, grossAmount: Number(e.target.value) })}
              className="w-full px-3 py-2 text-xs font-mono font-bold bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              الاستقطاعات / الخصومات (ج.م)
            </label>
            <input
              type="number"
              min="0"
              value={formData.deductions}
              onChange={(e) => setFormData({ ...formData, deductions: Number(e.target.value) })}
              className="w-full px-3 py-2 text-xs font-mono bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              صافي قيمة المستخلص (Net Amount)
            </label>
            <div className="w-full px-3 py-2 text-xs font-mono font-bold bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-lg text-emerald-600 dark:text-emerald-400">
              {calculatedNet.toLocaleString()} ج.م
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              تاريخ إصدار المستخلص
            </label>
            <input
              type="date"
              value={formData.issueDate}
              onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              تاريخ استحقاق الدفع
            </label>
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            />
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
            حفظ وإصدار المستخلص
          </button>
        </div>
      </form>
    </Modal>
  );
};
