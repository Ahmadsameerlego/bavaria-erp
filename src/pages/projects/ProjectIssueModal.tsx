import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/ui/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { ProjectIssue, IssuePriority, IssueStatus } from '../../types';

interface ProjectIssueModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string;
  issueToEdit?: ProjectIssue | null;
  onSuccess: (msg: string) => void;
}

export const ProjectIssueModal: React.FC<ProjectIssueModalProps> = ({
  isOpen,
  onClose,
  projectId,
  issueToEdit,
  onSuccess
}) => {
  const { t, language } = useLanguage();
  const { projects, employees, addProjectIssue, updateProjectIssue } = useApp();

  const project = projects.find(p => p.id === projectId) || projects[0];

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'High' as IssuePriority,
    priorityAr: 'عالية (High)',
    status: 'Open' as IssueStatus,
    statusAr: 'قيد المتابعة (Open)',
    assignedToId: employees[0]?.id || '',
    assignedToName: employees[0]?.name || 'م. كريم الشناوي'
  });

  useEffect(() => {
    if (issueToEdit) {
      setFormData({
        title: issueToEdit.title,
        description: issueToEdit.description,
        priority: issueToEdit.priority,
        priorityAr: issueToEdit.priorityAr,
        status: issueToEdit.status,
        statusAr: issueToEdit.statusAr,
        assignedToId: issueToEdit.assignedToId || employees[0]?.id || '',
        assignedToName: issueToEdit.assignedToName
      });
    } else {
      setFormData({
        title: '',
        description: '',
        priority: 'High',
        priorityAr: 'عالية (High)',
        status: 'Open',
        statusAr: 'قيد المتابعة (Open)',
        assignedToId: employees[0]?.id || '',
        assignedToName: employees[0]?.name || 'م. كريم الشناوي'
      });
    }
  }, [issueToEdit, isOpen, employees]);

  const handlePrioritySelect = (pVal: IssuePriority) => {
    const pMap: Record<IssuePriority, string> = {
      'Low': 'منخفضة (Low)',
      'Medium': 'متوسطة (Medium)',
      'High': 'عالية (High)',
      'Critical': 'حرجة للغاية (Critical)'
    };
    setFormData(prev => ({ ...prev, priority: pVal, priorityAr: pMap[pVal] }));
  };

  const handleStatusSelect = (sVal: IssueStatus) => {
    const sMap: Record<IssueStatus, string> = {
      'Open': 'قيد المتابعة (Open)',
      'In Progress': 'قيد المعالجة (In Progress)',
      'Resolved': 'تم الحل وإغلاق الملاحظة (Resolved)'
    };
    setFormData(prev => ({ ...prev, status: sVal, statusAr: sMap[sVal] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    const assignedWorker = employees.find(e => e.id === formData.assignedToId);

    if (issueToEdit) {
      updateProjectIssue({
        ...issueToEdit,
        ...formData,
        assignedToName: assignedWorker ? assignedWorker.name : formData.assignedToName
      });
      onSuccess(language === 'ar' ? 'تم تحديث الملاحظة الموقعية' : 'Issue updated');
    } else {
      addProjectIssue({
        projectId: project.id,
        projectName: project.name,
        title: formData.title,
        description: formData.description,
        priority: formData.priority,
        priorityAr: formData.priorityAr,
        status: formData.status,
        statusAr: formData.statusAr,
        assignedToId: formData.assignedToId,
        assignedToName: assignedWorker ? assignedWorker.name : formData.assignedToName
      });
      onSuccess(language === 'ar' ? 'تم تسجيل الملاحظة الموقعية بنجاح!' : 'New site issue recorded!');
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={issueToEdit ? 'تعديل الملاحظة / المشكلة الموقعية' : 'تسجيل ملاحظة / مشكلة موقعية (Log Site Issue)'}
      subtitle={`تابع لمشروع: ${project.name}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            عنوان الملاحظة / العائق الموقعي *
          </label>
          <input
            type="text"
            required
            placeholder="مثال: تأخر توريد أسلاك السويدي الكهربائية للموقع"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              درجة الأهمية / الأولوية (Priority)
            </label>
            <select
              value={formData.priority}
              onChange={(e) => handlePrioritySelect(e.target.value as IssuePriority)}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            >
              <option value="Critical">حرجة للغاية (Critical)</option>
              <option value="High">عالية (High)</option>
              <option value="Medium">متوسطة (Medium)</option>
              <option value="Low">منخفضة (Low)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              حالة المشكلة
            </label>
            <select
              value={formData.status}
              onChange={(e) => handleStatusSelect(e.target.value as IssueStatus)}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            >
              <option value="Open">قيد المتابعة (Open)</option>
              <option value="In Progress">قيد المعالجة (In Progress)</option>
              <option value="Resolved">تم الحل والإغلاق (Resolved)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            إسناد المتابعة والحل إلى *
          </label>
          <select
            value={formData.assignedToId}
            onChange={(e) => setFormData({ ...formData, assignedToId: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
          >
            {employees.map(emp => (
              <option key={emp.id} value={emp.id}>{emp.name} ({emp.roleAr})</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            وصف تفاصيل المشكلة وتأثيرها على سير العمل
          </label>
          <textarea
            rows={3}
            placeholder="شرح العائق أو تأخر المواد الموردة والأثر المتوقع..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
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
            className="px-5 py-2 text-xs font-semibold text-[#F3EEE4] bg-[#008B8B] hover:bg-[#0F766E] rounded-lg transition-colors shadow-sm cursor-pointer"
          >
            حفظ المشكلة
          </button>
        </div>
      </form>
    </Modal>
  );
};
