import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/ui/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { ClientCertificate, PaymentMethod, TreasurySource } from '../../types';

interface ClientPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  certificate?: ClientCertificate | null;
  onSuccess: (msg: string) => void;
}

export const ClientPaymentModal: React.FC<ClientPaymentModalProps> = ({
  isOpen,
  onClose,
  certificate,
  onSuccess
}) => {
  const { t, language } = useLanguage();
  const { recordClientPayment } = useApp();

  const [formData, setFormData] = useState({
    amount: certificate ? certificate.remainingAmount : 0,
    paymentMethod: 'Bank Transfer' as PaymentMethod,
    destinationAccount: 'CIB Bank Account' as TreasurySource,
    notes: ''
  });

  useEffect(() => {
    if (certificate) {
      setFormData({
        amount: certificate.remainingAmount,
        paymentMethod: 'Bank Transfer',
        destinationAccount: 'CIB Bank Account',
        notes: `تحصيل دفعة مالية تحت حساب مستخلص ${certificate.code}`
      });
    }
  }, [certificate, isOpen]);

  if (!certificate) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.amount <= 0 || formData.amount > certificate.remainingAmount) return;

    recordClientPayment({
      certificateId: certificate.id,
      projectId: certificate.projectId,
      amount: Number(formData.amount),
      paymentMethod: formData.paymentMethod,
      paymentMethodAr: formData.paymentMethod === 'Bank Transfer' ? 'تحويل بنكي (Bank)' : 'نقداً (Cash)',
      destinationAccount: formData.destinationAccount,
      destinationAccountAr: formData.destinationAccount === 'CIB Bank Account' ? 'حساب البنك CIB' : 'الخزينة الرئيسية',
      notes: formData.notes
    });

    onSuccess(
      language === 'ar'
        ? `تم إثبات تحصيل مبلغ ${formData.amount.toLocaleString()} ج.م من العميل وتحديث رصيد المستخلص!`
        : `Client payment of ${formData.amount} EGP recorded!`
    );
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`إثبات تحصيل دفعة من العميل (${certificate.code})`}
      subtitle={`العميل: ${certificate.clientName} • المشروع: ${certificate.projectName}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Certificate Net Gauge */}
        <div className="p-3.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-1.5 text-xs">
          <div className="flex items-center justify-between font-bold">
            <span>صافي المستخلص الكلي:</span>
            <span className="font-mono text-emerald-600">{certificate.netAmount.toLocaleString()} ج.م</span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
            <span>المحصل سابقاً: <strong className="text-[var(--text-main)] font-mono">{certificate.paidAmount.toLocaleString()} ج.م</strong></span>
            <span>المتبقي المطلوب: <strong className="text-[#008B8B] dark:text-[#F3EEE4] font-mono">{certificate.remainingAmount.toLocaleString()} ج.م</strong></span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            المبلغ المحصل فعلياً (ج.م) * (الحد الأقصى المتبقي {certificate.remainingAmount.toLocaleString()} ج.م)
          </label>
          <input
            type="number"
            required
            min="1"
            max={certificate.remainingAmount}
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
            className="w-full px-3 py-2 text-xs font-mono font-bold bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              وسيلة الدفع والتحصيل
            </label>
            <select
              value={formData.paymentMethod}
              onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value as PaymentMethod })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            >
              <option value="Bank Transfer">تحويل بنكي (Bank Transfer)</option>
              <option value="Cash">نقداً (Cash)</option>
              <option value="Cheque">شيك مصرفي (Cheque)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              الحساب / الخزينة المستلمة
            </label>
            <select
              value={formData.destinationAccount}
              onChange={(e) => setFormData({ ...formData, destinationAccount: e.target.value as TreasurySource })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            >
              <option value="CIB Bank Account">حساب البنك التجاري الدولي CIB</option>
              <option value="Main Cash">الخزينة الرئيسية للمكتب</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            ملاحظات ورقم التحصيل أو الشيك
          </label>
          <input
            type="text"
            placeholder="رقم العملية البنكية أو ملاحظات التحصيل..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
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
            تأكيد تسجيل التحصيل
          </button>
        </div>
      </form>
    </Modal>
  );
};
