import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/ui/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { Client, ClientType } from '../../types';

interface ClientFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  clientToEdit?: Client | null;
  onSuccess: (msg: string) => void;
}

export const ClientFormModal: React.FC<ClientFormModalProps> = ({
  isOpen,
  onClose,
  clientToEdit,
  onSuccess
}) => {
  const { t, language } = useLanguage();
  const { addClient, updateClient } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    nameEn: '',
    companyName: '',
    phone: '',
    email: '',
    address: '',
    type: 'VIP Corporate' as ClientType,
    typeAr: 'شركات كبرى VIP',
    notes: ''
  });

  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  useEffect(() => {
    if (clientToEdit) {
      setFormData({
        name: clientToEdit.name,
        nameEn: clientToEdit.nameEn,
        companyName: clientToEdit.companyName || '',
        phone: clientToEdit.phone,
        email: clientToEdit.email,
        address: clientToEdit.address || '',
        type: clientToEdit.type,
        typeAr: clientToEdit.typeAr,
        notes: clientToEdit.notes || ''
      });
    } else {
      setFormData({
        name: '',
        nameEn: '',
        companyName: '',
        phone: '',
        email: '',
        address: '',
        type: 'VIP Corporate',
        typeAr: 'شركات كبرى VIP',
        notes: ''
      });
    }
    setErrors({});
  }, [clientToEdit, isOpen]);

  const handleTypeChange = (val: ClientType) => {
    const typeArMap: Record<ClientType, string> = {
      'VIP Corporate': 'شركات كبرى VIP',
      'Private Resident': 'عميل سكني خاص',
      'Commercial Developer': 'تطوير تجاري'
    };
    setFormData({
      ...formData,
      type: val,
      typeAr: typeArMap[val]
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setErrors({ name: language === 'ar' ? 'اسم العميل مطلوب' : 'Client name is required' });
      return;
    }

    if (clientToEdit) {
      updateClient({
        ...clientToEdit,
        ...formData
      });
      onSuccess(language === 'ar' ? 'تم تحديث بيانات العميل بنجاح!' : 'Client profile updated successfully!');
    } else {
      addClient(formData);
      onSuccess(t('successClientMsg'));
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
        form="client-form-element"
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
      title={clientToEdit ? 'تعديل سجل العميل' : t('createClientTitle')}
      subtitle="إدخال واستكمال بيانات العميل وحفظها في المنظومة"
      footer={modalFooter}
    >
      <form id="client-form-element" onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              اسم العميل (عربي) *
            </label>
            <input
              type="text"
              required
              placeholder="مثال: المهندس أحمد فؤاد الشريف"
              value={formData.name}
              onChange={(e) => {
                setFormData({ ...formData, name: e.target.value });
                if (errors.name) setErrors({});
              }}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
            {errors.name && <p className="text-[11px] text-rose-500 mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              الاسم بالإنجليزي (English Name)
            </label>
            <input
              type="text"
              placeholder="Eng. Ahmed El-Sherif"
              value={formData.nameEn}
              onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              تصنيف العميل
            </label>
            <select
              value={formData.type}
              onChange={(e) => handleTypeChange(e.target.value as ClientType)}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            >
              <option value="VIP Corporate">شركات كبرى VIP</option>
              <option value="Private Resident">عميل سكني خاص</option>
              <option value="Commercial Developer">تطوير تجاري</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              اسم الشركة / الجهة التابعة (إن وجد)
            </label>
            <input
              type="text"
              placeholder="مجموعة الشريف الاستثمارية"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              رقم الهاتف / الجوال
            </label>
            <input
              type="tel"
              placeholder="+20 100 000 0000"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              {t('emailLabel')}
            </label>
            <input
              type="email"
              placeholder="client@domain.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            العنوان والموقع
          </label>
          <input
            type="text"
            placeholder="القاهرة - التجمع الخامس - شارع التسعين"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            ملاحظات وتفضيلات العميل
          </label>
          <textarea
            rows={3}
            placeholder="تفضيلات الطراز المعماري، المواد المفضلة، أو ملاحظات خاصة..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
          />
        </div>
      </form>
    </Modal>
  );
};
