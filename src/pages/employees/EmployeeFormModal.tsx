import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/ui/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { Employee, WorkerType } from '../../types';

interface EmployeeFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  employeeToEdit?: Employee | null;
  onSuccess: (msg: string) => void;
}

export const EmployeeFormModal: React.FC<EmployeeFormModalProps> = ({
  isOpen,
  onClose,
  employeeToEdit,
  onSuccess
}) => {
  const { t, language } = useLanguage();
  const { projects, addEmployee, updateEmployee } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    nameEn: '',
    role: '',
    roleAr: '',
    phone: '',
    email: '',
    workerType: 'Technician' as WorkerType,
    workerTypeAr: 'فني متخصص',
    trade: 'Electrical',
    currentProjectId: ''
  });

  useEffect(() => {
    if (employeeToEdit) {
      setFormData({
        name: employeeToEdit.name,
        nameEn: employeeToEdit.nameEn,
        role: employeeToEdit.role,
        roleAr: employeeToEdit.roleAr,
        phone: employeeToEdit.phone,
        email: employeeToEdit.email,
        workerType: employeeToEdit.workerType,
        workerTypeAr: employeeToEdit.workerTypeAr,
        trade: employeeToEdit.trade || 'Electrical',
        currentProjectId: employeeToEdit.currentProjectId || ''
      });
    } else {
      setFormData({
        name: '',
        nameEn: '',
        role: 'فني موقع متخصص',
        roleAr: 'فني موقع متخصص',
        phone: '+20 100 000 0000',
        email: '',
        workerType: 'Technician',
        workerTypeAr: 'فني متخصص',
        trade: 'Electrical',
        currentProjectId: ''
      });
    }
  }, [employeeToEdit, isOpen]);

  const handleWorkerTypeChange = (val: WorkerType) => {
    const map: Record<WorkerType, string> = {
      'Site Engineer': 'مهندس موقع',
      'Technician': 'فني متخصص',
      'Worker': 'عامل موقع',
      'Craftsman': 'حرفي ماهِر'
    };
    setFormData(prev => ({ ...prev, workerType: val, workerTypeAr: map[val] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    const project = projects.find(p => p.id === formData.currentProjectId);

    if (employeeToEdit) {
      updateEmployee({
        ...employeeToEdit,
        ...formData,
        currentProjectName: project ? project.name : null
      });
      onSuccess(language === 'ar' ? 'تم تحديث بيانات الكادر بنجاح!' : 'Worker profile updated!');
    } else {
      addEmployee({
        name: formData.name,
        nameEn: formData.nameEn || formData.name,
        role: formData.roleAr,
        roleAr: formData.roleAr,
        phone: formData.phone,
        email: formData.email || `${formData.name.split(' ')[0].toLowerCase()}@bavaria-id.com`,
        workerType: formData.workerType,
        workerTypeAr: formData.workerTypeAr,
        trade: formData.trade,
        currentProjectId: formData.currentProjectId || null,
        currentProjectName: project ? project.name : null
      });
      onSuccess(language === 'ar' ? 'تم تسجيل الفني/العامل في قاعدة البيانات!' : 'New worker registered!');
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={employeeToEdit ? 'تعديل سجل الفني / العامل' : 'تسجيل كادر فني أو عامل جديد'}
      subtitle="إدخال واستكمال بيانات العمالة والمهندسين وتعيين التخصص"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              اسم العامل / الفني (عربي) *
            </label>
            <input
              type="text"
              required
              placeholder="مثال: علي مصطفى السيد"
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
              placeholder="Ali Mostafa El-Sayed"
              value={formData.nameEn}
              onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              فئة الكادر (Worker Type)
            </label>
            <select
              value={formData.workerType}
              onChange={(e) => handleWorkerTypeChange(e.target.value as WorkerType)}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            >
              <option value="Site Engineer">مهندس موقع (Site Engineer)</option>
              <option value="Technician">فني متخصص (Technician)</option>
              <option value="Craftsman">حرفي ماهِر (Craftsman)</option>
              <option value="Worker">عامل موقع (Worker)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              التخصص الفني (Trade)
            </label>
            <select
              value={formData.trade}
              onChange={(e) => setFormData({ ...formData, trade: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            >
              <option value="Electrical">كهرباء وحساسات</option>
              <option value="Plumbing">سباكة وصرف</option>
              <option value="HVAC">تكييف HVAC</option>
              <option value="Finishing">تشطيبات ورخام</option>
              <option value="Painting">دهانات وديكورات</option>
              <option value="General Supervision">إشراف موقعي عام</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              المسمى الوظيفي الدقيق
            </label>
            <input
              type="text"
              placeholder="مثال: معلم تكييف وتمديدات دائرية"
              value={formData.roleAr}
              onChange={(e) => setFormData({ ...formData, roleAr: e.target.value, role: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              رقم الهاتف / الجوال *
            </label>
            <input
              type="tel"
              required
              placeholder="+20 100 000 0000"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            إسناد مبدئي لمشروع
          </label>
          <select
            value={formData.currentProjectId}
            onChange={(e) => setFormData({ ...formData, currentProjectId: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
          >
            <option value="">غير مسند حالياً (متاح للعمل)</option>
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.name} ({p.code})</option>
            ))}
          </select>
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
            حفظ السجل
          </button>
        </div>
      </form>
    </Modal>
  );
};
