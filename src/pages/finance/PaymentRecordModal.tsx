import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/ui/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { Purchase, ExpenseRequest, PaymentMethod, TreasurySource } from '../../types';
import { DollarSign, Landmark, CreditCard, Wallet } from 'lucide-react';

interface PaymentRecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  purchase?: Purchase | null;
  expenseRequest?: ExpenseRequest | null;
  onSuccess: (msg: string) => void;
}

export const PaymentRecordModal: React.FC<PaymentRecordModalProps> = ({
  isOpen,
  onClose,
  purchase,
  expenseRequest,
  onSuccess
}) => {
  const { t, language } = useLanguage();
  const { recordPayment } = useApp();

  const isPO = !!purchase;
  const targetObj = purchase || expenseRequest;

  const [formData, setFormData] = useState({
    amount: targetObj ? (isPO ? (targetObj as Purchase).totalAmount : (targetObj as ExpenseRequest).amount) : 0,
    paymentMethod: 'Cash' as PaymentMethod,
    treasurySource: 'Main Cash' as TreasurySource,
    notes: ''
  });

  useEffect(() => {
    if (targetObj) {
      setFormData({
        amount: isPO ? (targetObj as Purchase).totalAmount : (targetObj as ExpenseRequest).amount,
        paymentMethod: 'Cash',
        treasurySource: 'Main Cash',
        notes: `سداد الدفعة المستحقة عن ${isPO ? (targetObj as Purchase).code : (targetObj as ExpenseRequest).code}`
      });
    }
  }, [targetObj, isPO, isOpen]);

  if (!targetObj) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.amount <= 0) return;

    recordPayment({
      purchaseId: isPO ? (targetObj as Purchase).id : undefined,
      expenseId: !isPO ? (targetObj as ExpenseRequest).id : undefined,
      projectId: targetObj.projectId,
      amount: Number(formData.amount),
      paymentMethod: formData.paymentMethod,
      paymentMethodAr: formData.paymentMethod === 'Cash' ? 'نقداً (Cash)' : 'تحويل بنكي (Bank)',
      treasurySource: formData.treasurySource,
      treasurySourceAr: formData.treasurySource === 'Main Cash' ? 'الخزينة الرئيسية' : 'حساب البنك CIB',
      notes: formData.notes
    });

    onSuccess(
      language === 'ar'
        ? `تم تسجيل السداد المالي وقدره ${formData.amount.toLocaleString()} ج.م وتحديث تكلفة المشروع الفعلية!`
        : `Payment recorded for ${formData.amount} EGP!`
    );
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`إثبات وتسجيل سداد مالي (${isPO ? (targetObj as Purchase).code : (targetObj as ExpenseRequest).code})`}
      subtitle="تسجيل العملية المالية وتحديث التكلفة الفعلية المباشرة للمشروع"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Target Info */}
        <div className="p-3.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-between text-xs font-bold">
          <div>المستفيد / المشروع: <span className="text-[var(--text-main)]">{targetObj.projectName}</span></div>
          <div className="font-mono text-emerald-600 text-sm">المبلغ المستحق: {formData.amount.toLocaleString()} ج.م</div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            المبلغ المسدد فعلياً (ج.م) *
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              طريقة الدفع (Payment Method)
            </label>
            <select
              value={formData.paymentMethod}
              onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value as PaymentMethod })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            >
              <option value="Cash">نقداً (Cash)</option>
              <option value="Bank Transfer">تحويل بنكي (Bank Transfer)</option>
              <option value="Cheque">شيك خطي (Cheque)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              مصدر الصرف والفرع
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
            ملاحظات ورقم إيصال السداد
          </label>
          <input
            type="text"
            placeholder="رقم العملية البنكية أو ملاحظات الصرف..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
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
            className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors shadow-sm cursor-pointer"
          >
            تأكيد تسجيل السداد والمصر في التكلفة
          </button>
        </div>
      </form>
    </Modal>
  );
};
