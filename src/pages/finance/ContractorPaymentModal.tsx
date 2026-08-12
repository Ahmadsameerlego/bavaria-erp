import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/ui/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { ContractorPayment, PaymentMethod, TreasurySource } from '../../types';

interface ContractorPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  contractorPayment?: ContractorPayment | null;
  onSuccess: (msg: string) => void;
}

export const ContractorPaymentModal: React.FC<ContractorPaymentModalProps> = ({
  isOpen,
  onClose,
  contractorPayment,
  onSuccess
}) => {
  const { t, language } = useLanguage();
  const { recordContractorPayment } = useApp();

  const [formData, setFormData] = useState({
    amount: contractorPayment ? contractorPayment.remainingAmount : 0,
    paymentMethod: 'Cash' as PaymentMethod,
    treasurySource: 'Main Cash' as TreasurySource,
    notes: ''
  });

  useEffect(() => {
    if (contractorPayment) {
      setFormData({
        amount: contractorPayment.remainingAmount,
        paymentMethod: 'Cash',
        treasurySource: 'Main Cash',
        notes: `سداد دفعة مالية للصنايعي/المقاول عن ${contractorPayment.code}`
      });
    }
  }, [contractorPayment, isOpen]);

  if (!contractorPayment) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.amount <= 0 || formData.amount > contractorPayment.remainingAmount) return;

    recordContractorPayment({
      contractorPaymentId: contractorPayment.id,
      projectId: contractorPayment.projectId,
      amount: Number(formData.amount),
      paymentMethod: formData.paymentMethod,
      paymentMethodAr: formData.paymentMethod === 'Cash' ? 'نقداً (Cash)' : 'تحويل بنكي (Bank)',
      treasurySource: formData.treasurySource,
      treasurySourceAr: formData.treasurySource === 'Main Cash' ? 'الخزينة الرئيسية' : 'حساب البنك CIB',
      notes: formData.notes
    });

    onSuccess(
      language === 'ar'
        ? `تم سداد مبلغ ${formData.amount.toLocaleString()} ج.م للمقاول وتحديث تكلفة المشروع الفعلية (Actual Cost)!`
        : `Payment of ${formData.amount} EGP paid to contractor!`
    );
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`إثبات وسداد مستحقات صنايعي (${contractorPayment.code})`}
      subtitle={`الصنايعي: ${contractorPayment.workerName} • المشروع: ${contractorPayment.projectName}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Due Gauge */}
        <div className="p-3.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-1.5 text-xs">
          <div className="flex items-center justify-between font-bold">
            <span>المستحق بناءً على إنجاز {contractorPayment.completionPercent}%:</span>
            <span className="font-mono text-emerald-600">{contractorPayment.dueAmount.toLocaleString()} ج.م</span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
            <span>المسدد سابقاً: <strong className="text-[var(--text-main)] font-mono">{contractorPayment.paidAmount.toLocaleString()} ج.م</strong></span>
            <span>المتبقي المطلوب: <strong className="text-[#5A0718] dark:text-[#F3EEE4] font-mono">{contractorPayment.remainingAmount.toLocaleString()} ج.م</strong></span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            المبلغ المسدد نقداً/بنكياً (ج.م) * (الحد الأقصى {contractorPayment.remainingAmount.toLocaleString()} ج.م)
          </label>
          <input
            type="number"
            required
            min="1"
            max={contractorPayment.remainingAmount}
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
            className="w-full px-3 py-2 text-xs font-mono font-bold bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              طريقة الصرف والسداد
            </label>
            <select
              value={formData.paymentMethod}
              onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value as PaymentMethod })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            >
              <option value="Cash">نقداً (Cash)</option>
              <option value="Bank Transfer">تحويل بنكي (Bank Transfer)</option>
              <option value="Cheque">شيك مصرفي (Cheque)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              الخزينة / المصدر المالي
            </label>
            <select
              value={formData.treasurySource}
              onChange={(e) => setFormData({ ...formData, treasurySource: e.target.value as TreasurySource })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            >
              <option value="Main Cash">الخزينة الرئيسية للمكتب</option>
              <option value="CIB Bank Account">حساب البنك التجاري الدولي CIB</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            ملاحظات وتفاصيل الصرف
          </label>
          <input
            type="text"
            placeholder="ملاحظات الصرف للصنايعي..."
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
            className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors shadow-sm cursor-pointer"
          >
            تأكيد الصرف وزيادة التكلفة الفعلية
          </button>
        </div>
      </form>
    </Modal>
  );
};
