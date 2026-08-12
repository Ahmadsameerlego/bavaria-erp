import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/ui/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { Project, ProjectStatus } from '../../types';

interface ProjectFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectToEdit?: Project | null;
  onSuccess: (msg: string) => void;
}

export const ProjectFormModal: React.FC<ProjectFormModalProps> = ({
  isOpen,
  onClose,
  projectToEdit,
  onSuccess
}) => {
  const { t, language } = useLanguage();
  const { clients, engineers, addProject, updateProject } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    nameEn: '',
    clientId: '',
    clientName: '',
    clientNameEn: '',
    category: 'Interior Design' as Project['category'],
    categoryAr: 'تصميم داخلي وتنفيذي',
    projectType: 'Luxury Residential',
    location: '',
    contractValue: 5000000,
    initialBudget: 4000000,
    startDate: '',
    expectedCompletion: '',
    status: 'In Progress' as ProjectStatus,
    statusAr: 'قيد التنفيذ',
    description: '',
    responsibleEngineerId: '',
    responsibleEngineerName: ''
  });

  useEffect(() => {
    if (clients.length > 0 && !formData.clientId) {
      setFormData(prev => ({
        ...prev,
        clientId: clients[0].id,
        clientName: clients[0].name,
        clientNameEn: clients[0].nameEn
      }));
    }

    if (engineers.length > 0 && !formData.responsibleEngineerId) {
      setFormData(prev => ({
        ...prev,
        responsibleEngineerId: engineers[0].id,
        responsibleEngineerName: engineers[0].name
      }));
    }
  }, [clients, engineers]);

  useEffect(() => {
    if (projectToEdit) {
      setFormData({
        name: projectToEdit.name,
        nameEn: projectToEdit.nameEn,
        clientId: projectToEdit.clientId,
        clientName: projectToEdit.clientName,
        clientNameEn: projectToEdit.clientNameEn,
        category: projectToEdit.category,
        categoryAr: projectToEdit.categoryAr,
        projectType: projectToEdit.projectType || 'Luxury Residential',
        location: projectToEdit.location,
        contractValue: projectToEdit.contractValue,
        initialBudget: projectToEdit.initialBudget,
        startDate: projectToEdit.startDate,
        expectedCompletion: projectToEdit.expectedCompletion,
        status: projectToEdit.status,
        statusAr: projectToEdit.statusAr,
        description: projectToEdit.description,
        responsibleEngineerId: projectToEdit.responsibleEngineerId,
        responsibleEngineerName: projectToEdit.responsibleEngineerName
      });
    }
  }, [projectToEdit, isOpen]);

  const handleClientSelect = (clientId: string) => {
    const selected = clients.find(c => c.id === clientId);
    if (selected) {
      setFormData({
        ...formData,
        clientId: selected.id,
        clientName: selected.name,
        clientNameEn: selected.nameEn
      });
    }
  };

  const handleEngineerSelect = (engId: string) => {
    const selected = engineers.find(e => e.id === engId);
    if (selected) {
      setFormData({
        ...formData,
        responsibleEngineerId: selected.id,
        responsibleEngineerName: selected.name
      });
    }
  };

  const handleStatusSelect = (statusVal: ProjectStatus) => {
    const statusArMap: Record<ProjectStatus, string> = {
      'Planning': 'قيد التخطيط',
      'Design': 'قيد التصميم المعماري',
      'In Progress': 'قيد التنفيذ',
      'On Hold': 'معلق مؤقتاً',
      'Completed': 'مكتمل ومسلم',
      'Cancelled': 'ملغى'
    };
    setFormData({
      ...formData,
      status: statusVal,
      statusAr: statusArMap[statusVal]
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (projectToEdit) {
      updateProject({
        ...projectToEdit,
        ...formData
      });
      onSuccess(language === 'ar' ? 'تم تحديث بيانات المشروع بنجاح!' : 'Project updated successfully!');
    } else {
      addProject(formData);
      onSuccess(t('successProjectMsg'));
    }
    onClose();
  };

  const modalFooter = (
    <>
      <button
        type="button"
        onClick={onClose}
        className="px-4 py-2 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] rounded-lg transition-colors cursor-pointer"
      >
        {t('cancel')}
      </button>
      <button
        type="submit"
        form="project-form-element"
        className="px-5 py-2 text-xs font-semibold text-[#F3EEE4] bg-[#008B8B] hover:bg-[#0F766E] rounded-lg transition-colors shadow-sm cursor-pointer"
      >
        {t('save')}
      </button>
    </>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={projectToEdit ? 'تعديل السجل الهندسي للمشروع' : t('createProjectTitle')}
      subtitle="تأمين بيانات العقد والميزانية والتنفيذ وتعيين المهندس المسؤول"
      maxWidth="xl"
      footer={modalFooter}
    >
      <form id="project-form-element" onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              اسم المشروع (عربي) *
            </label>
            <input
              type="text"
              required
              placeholder="مثال: فيلّا النور السكنية - التجمع الخامس"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              الاسم بالإنجليزي (English Name)
            </label>
            <input
              type="text"
              placeholder="Villa Al Noor Residence"
              value={formData.nameEn}
              onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              العميل المرتبط *
            </label>
            <select
              value={formData.clientId}
              onChange={(e) => handleClientSelect(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            >
              {clients.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.typeAr})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              التصنيف المعماري
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as Project['category'] })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            >
              <option value="Interior Design">{t('catInteriorDesign')}</option>
              <option value="Architecture">{t('catArchitecture')}</option>
              <option value="Decoration">{t('catDecoration')}</option>
              <option value="Turnkey Construction">{t('catTurnkey')}</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              قيمة العقد الإجمالية (ج.م) *
            </label>
            <input
              type="number"
              required
              placeholder="18,200,000"
              value={formData.contractValue}
              onChange={(e) => setFormData({ ...formData, contractValue: Number(e.target.value) })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              الميزانية التقديرية المبدئية (Initial Budget) *
            </label>
            <input
              type="number"
              required
              placeholder="14,500,000"
              value={formData.initialBudget}
              onChange={(e) => setFormData({ ...formData, initialBudget: Number(e.target.value) })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              المهندس المسؤول
            </label>
            <select
              value={formData.responsibleEngineerId}
              onChange={(e) => handleEngineerSelect(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            >
              {engineers.map(eng => (
                <option key={eng.id} value={eng.id}>
                  {eng.name} ({eng.roleAr})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              حالة المشروع
            </label>
            <select
              value={formData.status}
              onChange={(e) => handleStatusSelect(e.target.value as ProjectStatus)}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            >
              <option value="Planning">Planning (قيد التخطيط)</option>
              <option value="Design">Design (قيد التصميم)</option>
              <option value="In Progress">In Progress (قيد التنفيذ)</option>
              <option value="On Hold">On Hold (معلق مؤقتاً)</option>
              <option value="Completed">Completed (مكتمل ومسلم)</option>
              <option value="Cancelled">Cancelled (ملغى)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              الموقع والمعلم
            </label>
            <input
              type="text"
              placeholder="القاهرة - التجمع الخامس"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              تاريخ بدء المشروع
            </label>
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              تاريخ التسليم المتوقع
            </label>
            <input
              type="date"
              value={formData.expectedCompletion}
              onChange={(e) => setFormData({ ...formData, expectedCompletion: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            وصف نطاق العمل المعماري (Scope of Work)
          </label>
          <textarea
            rows={3}
            placeholder="شرح مختصر لمواصفات التصميم والخدمات المطلوبة..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
          />
        </div>
      </form>
    </Modal>
  );
};
