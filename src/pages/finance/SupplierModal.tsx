import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/ui/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { Supplier, SupplierCategory } from '../../types';

interface SupplierModalProps {
  isOpen: boolean;
  onClose: () => void;
  supplierToEdit?: Supplier | null;
  onSuccess: (msg: string) => void;
}

export const SupplierModal: React.FC<SupplierModalProps> = ({
  isOpen,
  onClose,
  supplierToEdit,
  onSuccess
}) => {
  const { t, language } = useLanguage();
  const { addSupplier, updateSupplier } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    contactPerson: '',
    phone: '',
    email: '',
    category: 'Electrical' as SupplierCategory,
    categoryAr: 'توريدات كهربائية وتمديدات',
    notes: ''
  });

  useEffect(() => {
    if (supplierToEdit) {
      setFormData({
        name: supplierToEdit.name,
        contactPerson: supplierToEdit.contactPerson,
        phone: supplierToEdit.phone,
        email: supplierToEdit.email,
        category: supplierToEdit.category,
        categoryAr: supplierToEdit.categoryAr,
        notes: supplierToEdit.notes || ''
      });
    } else {
      setFormData({
        name: '',
        contactPerson: '',
        phone: '+20 100 ',
        email: '',
        category: 'Electrical',
        categoryAr: 'توريدات كهربائية وتمديدات',
        notes: ''
      });
    }
  }, [supplierToEdit, isOpen]);

  const handleCategoryChange = (cat: SupplierCategory) => {
    const catArMap: Record<SupplierCategory, string> = {
      'Electrical': 'توريدات كهربائية وتمديدات',
      'Plumbing': 'سباكة وأطقم حمامات',
      'Marble & Tiles': 'رخام وبورسلين وسيراميك',
      'HVAC': 'أنظمة تكييف وتهوية',
      'Finishing': 'دهانات ومواد تشطيب',
      'General Supplies': 'توريدات عامة ومعدات'
    };
    setFormData({
      ...formData,
      category: cat,
      categoryAr: catArMap[cat]
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (supplierToEdit) {
      updateSupplier({
        ...supplierToEdit,
        ...formData
      });
      onSuccess(language === 'ar' ? 'تم تحديث بيانات المورد' : 'Supplier updated');
    } else {
      addSupplier({
        ...formData
      });
      onSuccess(language === 'ar' ? 'تم إضافة المورد لسجل التوريدات!' : 'Supplier added!');
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={supplierToEdit ? 'تعديل بيانات مورد' : 'إضافة مورد جديد للدليل (Add Supplier)'}
      subtitle="سجل التوريدات والمقاولين المعتمدين لمشروعات اللوكس نِست"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            اسم الشركة / المورد *
          </label>
          <input
            type="text"
            required
            placeholder="مثال: شركة الأهرام للتوريدات الكهربائية والكابلات"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              مسؤول التواصل (Contact Person)
            </label>
            <input
              type="text"
              placeholder="مثال: المهندس مدحت الأهرامي"
              value={formData.contactPerson}
              onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              تصنيف التوريد (Category)
            </label>
            <select
              value={formData.category}
              onChange={(e) => handleCategoryChange(e.target.value as SupplierCategory)}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            >
              <option value="Electrical">توريدات كهربائية وتمديدات</option>
              <option value="Plumbing">سباكة وأطقم حمامات</option>
              <option value="Marble & Tiles">رخام وبورسلين وسيراميك</option>
              <option value="HVAC">أنظمة تكييف وتهوية</option>
              <option value="Finishing">دهانات ومواد تشطيب</option>
              <option value="General Supplies">توريدات عامة ومعدات</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              رقم الهاتف (مصر +20) *
            </label>
            <input
              type="text"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-3 py-2 text-xs font-mono bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              البريد الإلكتروني
            </label>
            <input
              type="email"
              placeholder="sales@company.eg"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3 py-2 text-xs font-mono bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            ملاحظات وشروط التعامل
          </label>
          <input
            type="text"
            placeholder="مثال: مورد معتمد للأنظمة الدفينة مع ضمان 10 سنوات..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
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
            حفظ المورد
          </button>
        </div>
      </form>
    </Modal>
  );
};
