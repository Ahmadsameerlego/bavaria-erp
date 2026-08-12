import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/ui/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { PurchaseRequest } from '../../types';

interface PurchaseRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  requestToEdit?: PurchaseRequest | null;
  defaultProjectId?: string;
  onSuccess: (msg: string) => void;
}

export const PurchaseRequestModal: React.FC<PurchaseRequestModalProps> = ({
  isOpen,
  onClose,
  requestToEdit,
  defaultProjectId,
  onSuccess
}) => {
  const { t, language } = useLanguage();
  const { projects, suppliers, employees, addPurchaseRequest, updatePurchaseRequest } = useApp();

  const [formData, setFormData] = useState({
    projectId: defaultProjectId || projects[0]?.id || '',
    category: 'معدات وكابلات كهربائية',
    description: '',
    quantity: 1,
    estimatedAmount: 35000,
    requiredDate: '',
    supplierId: suppliers[0]?.id || '',
    notes: '',
    requestedById: employees[0]?.id || 'emp-1',
    requestedByName: employees[0]?.name || 'م. كريم الشناوي'
  });

  useEffect(() => {
    if (requestToEdit) {
      setFormData({
        projectId: requestToEdit.projectId,
        category: requestToEdit.category,
        description: requestToEdit.description,
        quantity: requestToEdit.quantity,
        estimatedAmount: requestToEdit.estimatedAmount,
        requiredDate: requestToEdit.requiredDate,
        supplierId: requestToEdit.supplierId || suppliers[0]?.id || '',
        notes: requestToEdit.notes || '',
        requestedById: requestToEdit.requestedById,
        requestedByName: requestToEdit.requestedByName
      });
    } else {
      setFormData({
        projectId: defaultProjectId || projects[0]?.id || '',
        category: 'معدات وكابلات كهربائية',
        description: '',
        quantity: 1,
        estimatedAmount: 35000,
        requiredDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
        supplierId: suppliers[0]?.id || '',
        notes: '',
        requestedById: employees[0]?.id || 'emp-1',
        requestedByName: employees[0]?.name || 'م. كريم الشناوي'
      });
    }
  }, [requestToEdit, isOpen, defaultProjectId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description.trim()) return;

    const project = projects.find(p => p.id === formData.projectId);
    const supplier = suppliers.find(s => s.id === formData.supplierId);
    const requester = employees.find(e => e.id === formData.requestedById);

    if (requestToEdit) {
      updatePurchaseRequest({
        ...requestToEdit,
        ...formData,
        projectName: project ? project.name : requestToEdit.projectName,
        supplierName: supplier ? supplier.name : requestToEdit.supplierName,
        requestedByName: requester ? requester.name : formData.requestedByName
      });
      onSuccess(language === 'ar' ? 'تم تحديث طلب الشراء' : 'Purchase request updated');
    } else {
      addPurchaseRequest({
        projectId: formData.projectId,
        projectName: project ? project.name : '',
        requestedById: formData.requestedById,
        requestedByName: requester ? requester.name : formData.requestedByName,
        category: formData.category,
        description: formData.description,
        quantity: Number(formData.quantity),
        estimatedAmount: Number(formData.estimatedAmount),
        requiredDate: formData.requiredDate,
        supplierId: formData.supplierId,
        supplierName: supplier ? supplier.name : '',
        notes: formData.notes
      });
      onSuccess(language === 'ar' ? 'تم إنشاء ورفع طلب الشراء قيد الاعتماد!' : 'Purchase request created!');
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={requestToEdit ? 'تعديل طلب شراء مالي' : 'إنشاء طلب شراء جديد (Create Purchase Request)'}
      subtitle="إيقاع الشراء يمر عبر الاعتماد الإداري ثم تحويله لأمر شراء مسدد"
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
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            >
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.code})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              صاحب الطلب (Requested By)
            </label>
            <select
              value={formData.requestedById}
              onChange={(e) => setFormData({ ...formData, requestedById: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            >
              {employees.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.name} ({emp.roleAr})</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            وصف المواد أو المعدات المطلوبة *
          </label>
          <input
            type="text"
            required
            placeholder="مثال: توريد أسلاك السويدي الكهربائية 6 مم للدور الأول"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              فئة المواد / التصنيف
            </label>
            <input
              type="text"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              الكمية المطلوبة
            </label>
            <input
              type="number"
              min="1"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              التكلفة التقديرية (ج.م) *
            </label>
            <input
              type="number"
              required
              min="1"
              value={formData.estimatedAmount}
              onChange={(e) => setFormData({ ...formData, estimatedAmount: Number(e.target.value) })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              المورد المقترح (اختر المورد)
            </label>
            <select
              value={formData.supplierId}
              onChange={(e) => setFormData({ ...formData, supplierId: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            >
              {suppliers.map(sup => (
                <option key={sup.id} value={sup.id}>{sup.name} ({sup.categoryAr})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              تاريخ الاحتياج بالموقع
            </label>
            <input
              type="date"
              value={formData.requiredDate}
              onChange={(e) => setFormData({ ...formData, requiredDate: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            ملاحظات أو مبررات طلب الشراء
          </label>
          <input
            type="text"
            placeholder="مبررات الاحتياج بالموقع أو مواصفات خاصة..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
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
            رفع الطلب للاعتماد
          </button>
        </div>
      </form>
    </Modal>
  );
};
