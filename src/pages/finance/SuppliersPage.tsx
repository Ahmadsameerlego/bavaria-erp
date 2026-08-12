import React, { useState } from 'react';
import {
  Truck,
  Search,
  Plus,
  Filter,
  Phone,
  Mail,
  Edit2,
  Trash2,
  Building2,
  UserCheck,
  Tag
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { Supplier, RoutePath } from '../../types';
import { SupplierModal } from './SupplierModal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { EmptyState } from '../../components/ui/EmptyState';

interface SuppliersPageProps {
  onNavigate: (route: RoutePath) => void;
  onShowToast: (title: string, message?: string) => void;
}

export const SuppliersPage: React.FC<SuppliersPageProps> = ({ onNavigate, onShowToast }) => {
  const { t, language } = useLanguage();
  const { suppliers, deleteSupplier } = useApp();

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [supplierToEdit, setSupplierToEdit] = useState<Supplier | null>(null);
  const [supplierToDelete, setSupplierToDelete] = useState<Supplier | null>(null);

  const filteredSuppliers = suppliers.filter(s => {
    const matchesQuery =
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.contactPerson.toLowerCase().includes(query.toLowerCase()) ||
      s.phone.includes(query);

    const matchesCategory = selectedCategory === 'ALL' || s.category === selectedCategory;

    return matchesQuery && matchesCategory;
  });

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#5A0718] dark:text-[#F3EEE4] tracking-tight flex items-center gap-2">
            <Truck className="w-5 h-5 text-[#5A0718] dark:text-[#F3EEE4]" />
            <span>دليل الموردين والمقاولين (Suppliers Directory)</span>
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            سجل الموردين والشركات المعتمدة لتوريد الرخام، الكابلات، والسباكة والتكييف
          </p>
        </div>

        <button
          onClick={() => {
            setSupplierToEdit(null);
            setIsFormModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs text-[#F3EEE4] bg-[#5A0718] hover:bg-[#72091F] transition-all shadow-md cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>إضافة مورد جديد</span>
        </button>
      </div>

      {/* Toolbar Search & Filter */}
      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="ابحث باسم المورد، مسؤول التواصل، أو الهاتف..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg text-[var(--text-main)] focus:outline-none focus:border-[#5A0718]"
          />
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute right-3 rtl:right-3 ltr:left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
          >
            <option value="ALL">جميع التخصصات والتصنيفات</option>
            <option value="Electrical">توريدات كهربائية وتمديدات</option>
            <option value="Plumbing">سباكة وأطقم حمامات</option>
            <option value="Marble & Tiles">رخام وبورسلين وسيراميك</option>
            <option value="HVAC">أنظمة تكييف وتهوية</option>
            <option value="Finishing">دهانات ومواد تشطيب</option>
          </select>
        </div>
      </div>

      {/* Suppliers Directory Cards */}
      {filteredSuppliers.length === 0 ? (
        <EmptyState
          title="لم يتم العثور على موردين"
          description="جرّب تعديل خيارات البحث أو قم بتسجيل مورد جديد"
          actionLabel="إضافة مورد جديد"
          onAction={() => {
            setSupplierToEdit(null);
            setIsFormModalOpen(true);
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSuppliers.map((sup) => (
            <div
              key={sup.id}
              className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#5A0718]/40 shadow-xs transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between border-b border-[var(--border-subtle)] pb-3 mb-3">
                  <div>
                    <h3 className="text-sm font-bold text-[#5A0718] dark:text-[#F3EEE4]">{sup.name}</h3>
                    <div className="text-[11px] font-semibold text-[var(--text-muted)] mt-0.5 flex items-center gap-1">
                      <Tag className="w-3 h-3 text-amber-500" />
                      <span>{sup.categoryAr}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setSupplierToEdit(sup);
                        setIsFormModalOpen(true);
                      }}
                      className="p-1 text-[var(--text-muted)] hover:text-[#5A0718]"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setSupplierToDelete(sup)}
                      className="p-1 text-rose-600 hover:bg-rose-500/10 rounded"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-[var(--text-main)] mb-3">
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                    <span>المسؤول: <strong>{sup.contactPerson}</strong></span>
                  </div>

                  <div className="flex items-center gap-2 font-mono dir-ltr justify-end">
                    <Phone className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                    <span>{sup.phone}</span>
                  </div>

                  {sup.email && (
                    <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                      <Mail className="w-3.5 h-3.5" />
                      <span className="truncate">{sup.email}</span>
                    </div>
                  )}
                </div>

                {sup.notes && (
                  <div className="p-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)] leading-relaxed">
                    {sup.notes}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modals */}
      <SupplierModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        supplierToEdit={supplierToEdit}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      <ConfirmDialog
        isOpen={!!supplierToDelete}
        onClose={() => setSupplierToDelete(null)}
        onConfirm={() => {
          if (supplierToDelete) {
            deleteSupplier(supplierToDelete.id);
            onShowToast(language === 'ar' ? 'تم حذف المورد' : 'Supplier deleted');
            setSupplierToDelete(null);
          }
        }}
        title="تأكيد حذف مورد"
        message={`هل أنت تأكد من رغبتك في حذف المورد "${supplierToDelete?.name}"؟`}
        confirmLabel="حذف المورد"
        variant="danger"
      />
    </div>
  );
};
