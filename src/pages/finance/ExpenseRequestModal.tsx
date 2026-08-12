import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/ui/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { ExpenseRequest, ExpenseCategory } from '../../types';

interface ExpenseRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  expenseToEdit?: ExpenseRequest | null;
  defaultProjectId?: string;
  onSuccess: (msg: string) => void;
}

export const ExpenseRequestModal: React.FC<ExpenseRequestModalProps> = ({
  isOpen,
  onClose,
  expenseToEdit,
  defaultProjectId,
  onSuccess
}) => {
  const { t, language } = useLanguage();
  const { projects, employees, addExpenseRequest, updateExpenseRequest } = useApp();

  const [formData, setFormData] = useState({
    projectId: defaultProjectId || projects[0]?.id || '',
    category: 'Transportation' as ExpenseCategory,
    description: '',
    amount: 2500,
    notes: '',
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800',
    requestedById: employees[0]?.id || 'emp-1',
    requestedByName: employees[0]?.name || 'م. كريم الشناوي'
  });

  useEffect(() => {
    if (expenseToEdit) {
      setFormData({
        projectId: expenseToEdit.projectId,
        category: expenseToEdit.category,
        description: expenseToEdit.description,
        amount: expenseToEdit.amount,
        notes: expenseToEdit.notes || '',
        receiptUrl: expenseToEdit.receiptUrl || '',
        requestedById: expenseToEdit.requestedById,
        requestedByName: expenseToEdit.requestedByName
      });
    } else {
      setFormData({
        projectId: defaultProjectId || projects[0]?.id || '',
        category: 'Transportation',
        description: '',
        amount: 2500,
        notes: '',
        receiptUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800',
        requestedById: employees[0]?.id || 'emp-1',
        requestedByName: employees[0]?.name || 'م. كريم الشناوي'
      });
    }
  }, [expenseToEdit, isOpen, defaultProjectId, employees, projects]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description.trim() || formData.amount <= 0) return;

    const project = projects.find(p => p.id === formData.projectId);
    const requester = employees.find(e => e.id === formData.requestedById);

    if (expenseToEdit) {
      updateExpenseRequest({
        ...expenseToEdit,
        ...formData,
        projectName: project ? project.name : expenseToEdit.projectName,
        requestedByName: requester ? requester.name : formData.requestedByName
      });
      onSuccess(language === 'ar' ? 'تم تحديث طلب الصرف' : 'Expense request updated');
    } else {
      const categoryArMap: Record<ExpenseCategory, string> = {
        'Transportation': 'انتقالات ونقل عينات',
        'Site Hospitality': 'ضيافة وإعاشة الموقع',
        'Small Tools': 'أدوات ومستلزمات حفر دقيقة',
        'Government Permits': 'تصاريح ورسوم موقعية',
        'Misc': 'مصاريف أخرى'
      };

      addExpenseRequest({
        projectId: formData.projectId,
        projectName: project ? project.name : '',
        requestedById: formData.requestedById,
        requestedByName: requester ? requester.name : formData.requestedByName,
        category: formData.category,
        categoryAr: categoryArMap[formData.category] || 'نثريات',
        description: formData.description,
        amount: Number(formData.amount),
        notes: formData.notes,
        receiptUrl: formData.receiptUrl
      });
      onSuccess(language === 'ar' ? 'تم إنشاء ورفع طلب الصرف للاعتماد!' : 'Expense request created!');
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={expenseToEdit ? 'تعديل طلب صرف نثريات' : 'إنشاء طلب صرف / نثريات موقعية (Create Expense Request)'}
      subtitle="إثبات مصاريف الانتقالات والشحن ونثريات التشغيل الموقعية"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              المشروع المستهدف *
            </label>
            <select
              value={formData.projectId}
              onChange={(e) => setFormData({ ...formData, projectId: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            >
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.code})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              صاحب طلب الصرف (Requested By)
            </label>
            <select
              value={formData.requestedById}
              onChange={(e) => setFormData({ ...formData, requestedById: e.target.value })}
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
              بند وباب المصروفات (Category)
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as ExpenseCategory })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            >
              <option value="Transportation">انتقالات ونقل عينات</option>
              <option value="Site Hospitality">ضيافة وإعاشة الموقع</option>
              <option value="Small Tools">أدوات ومستلزمات حفر دقيقة</option>
              <option value="Government Permits">تصاريح ورسوم موقعية</option>
              <option value="Misc">مصاريف أخرى</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              قيمة المبلغ المطلوب (ج.م) *
            </label>
            <input
              type="number"
              required
              min="1"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
              className="w-full px-3 py-2 text-xs font-mono font-bold bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            وصف وبيان مصاريف الصرف *
          </label>
          <input
            type="text"
            required
            placeholder="مثال: مصاريف شحن ونقل عينات الرخام والمعدات لموقع التجمع الخامس"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            رابط الفاتورة / الإيصال المرفق (Demo Receipt URL)
          </label>
          <input
            type="text"
            value={formData.receiptUrl}
            onChange={(e) => setFormData({ ...formData, receiptUrl: e.target.value })}
            className="w-full px-3 py-2 text-xs font-mono bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
          />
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
            رفع طلب الصرف للاعتماد
          </button>
        </div>
      </form>
    </Modal>
  );
};
