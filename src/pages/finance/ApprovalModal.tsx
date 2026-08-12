import React, { useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { PurchaseRequest, ExpenseRequest, ContractorPayment } from '../../types';
import { CheckCircle2, XCircle, AlertCircle, DollarSign, UserCheck, Building2 } from 'lucide-react';

interface ApprovalModalProps {
  isOpen: boolean;
  onClose: () => void;
  purchaseRequest?: PurchaseRequest | null;
  expenseRequest?: ExpenseRequest | null;
  contractorPayment?: ContractorPayment | null;
  onSuccess: (msg: string) => void;
}

export const ApprovalModal: React.FC<ApprovalModalProps> = ({
  isOpen,
  onClose,
  purchaseRequest,
  expenseRequest,
  contractorPayment,
  onSuccess
}) => {
  const { t, language } = useLanguage();
  const {
    approvePurchaseRequest,
    rejectPurchaseRequest,
    approveExpenseRequest,
    rejectExpenseRequest,
    approveContractorPayment,
    rejectContractorPayment
  } = useApp();

  const [isRejecting, setIsRejecting] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');

  const isPR = !!purchaseRequest;
  const isExp = !!expenseRequest;
  const isCP = !!contractorPayment;
  const targetObj = purchaseRequest || expenseRequest || contractorPayment;

  if (!targetObj) return null;

  const code = isPR
    ? (targetObj as PurchaseRequest).code
    : isExp
    ? (targetObj as ExpenseRequest).code
    : (targetObj as ContractorPayment).code;

  const amount = isPR
    ? (targetObj as PurchaseRequest).estimatedAmount
    : isExp
    ? (targetObj as ExpenseRequest).amount
    : (targetObj as ContractorPayment).dueAmount;

  const requester = isPR
    ? (targetObj as PurchaseRequest).requestedByName
    : isExp
    ? (targetObj as ExpenseRequest).requestedByName
    : (targetObj as ContractorPayment).workerName;

  const description = isPR
    ? (targetObj as PurchaseRequest).description
    : isExp
    ? (targetObj as ExpenseRequest).description
    : (targetObj as ContractorPayment).workDescription;

  const projectName = targetObj.projectName;

  const handleApprove = () => {
    if (isPR) {
      approvePurchaseRequest(targetObj.id, 'المهندس سفيان الشريف');
      onSuccess(language === 'ar' ? `تم اعتماد طلب الشراء ${code} بنجاح!` : `Purchase request ${code} approved!`);
    } else if (isExp) {
      approveExpenseRequest(targetObj.id, 'المهندس سفيان الشريف');
      onSuccess(language === 'ar' ? `تم اعتماد طلب الصرف ${code} بنجاح!` : `Expense request ${code} approved!`);
    } else if (isCP) {
      approveContractorPayment(targetObj.id, 'المهندس سفيان الشريف');
      onSuccess(language === 'ar' ? `تم اعتماد إذن مستحقات المقاول ${code} بنجاح!` : `Contractor payment due ${code} approved!`);
    }
    onClose();
  };

  const handleConfirmReject = () => {
    if (!rejectionReason.trim()) return;
    if (isPR) {
      rejectPurchaseRequest(targetObj.id, rejectionReason);
      onSuccess(language === 'ar' ? `تم رفض طلب الشراء ${code}` : `Purchase request ${code} rejected`);
    } else if (isExp) {
      rejectExpenseRequest(targetObj.id, rejectionReason);
      onSuccess(language === 'ar' ? `تم رفض طلب الصرف ${code}` : `Expense request ${code} rejected`);
    } else if (isCP) {
      rejectContractorPayment(targetObj.id, rejectionReason);
      onSuccess(language === 'ar' ? `تم رفض إذن مستحقات المقاول ${code}` : `Contractor payment due ${code} rejected`);
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`مراجعة واعتماد إداري (${code})`}
      subtitle="اتخاذ قرار الموافقة والاعتماد أو الرفض مع تدوين السبب"
    >
      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2.5 text-xs">
          <div className="flex items-center justify-between font-bold">
            <span className="text-[var(--text-muted)]">كود الطلب:</span>
            <span className="font-mono text-[#008B8B] dark:text-[#F3EEE4]">{code}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[var(--text-muted)]">المشروع المعماري:</span>
            <span className="font-semibold text-[var(--text-main)]">{projectName}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[var(--text-muted)]">مقدم الطلب / المستحق:</span>
            <span className="font-semibold text-[var(--text-main)]">{requester}</span>
          </div>

          <div className="flex items-center justify-between font-mono font-bold text-sm text-emerald-600">
            <span>المبلغ التقديري المستحق:</span>
            <span>{amount.toLocaleString()} ج.م</span>
          </div>

          <div className="pt-2 border-t border-[var(--border-subtle)] text-[var(--text-main)]">
            <span className="text-[var(--text-muted)] block mb-1">بيان البنود والأعمال:</span>
            <p className="p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] italic">
              {description}
            </p>
          </div>
        </div>

        {!isRejecting ? (
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => setIsRejecting(true)}
              className="px-4 py-2 text-xs font-bold text-rose-600 bg-rose-500/10 hover:bg-rose-500/20 rounded-lg cursor-pointer flex items-center gap-1"
            >
              <XCircle className="w-3.5 h-3.5" />
              <span>رفض الطلب</span>
            </button>

            <button
              type="button"
              onClick={handleApprove}
              className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors shadow-sm cursor-pointer flex items-center gap-1"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>اعتماد وموافقة الإدارة</span>
            </button>
          </div>
        ) : (
          <div className="space-y-3 pt-3 border-t border-[var(--border-subtle)] animate-fade-in">
            <label className="block text-xs font-semibold text-rose-600 mb-1">
              سبب رفض الطلب (إجباري للتسجيل بالسجلات) *
            </label>
            <textarea
              required
              rows={3}
              placeholder="اكتب سبب الرفض بالتفصيل ليظهر لمقدم الطلب..."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              className="w-full p-2.5 text-xs bg-[var(--bg-surface)] border border-rose-300 dark:border-rose-800 rounded-lg focus:outline-none focus:border-rose-600"
            />

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsRejecting(false)}
                className="px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] rounded-lg cursor-pointer"
              >
                تراجع
              </button>
              <button
                type="button"
                disabled={!rejectionReason.trim()}
                onClick={handleConfirmReject}
                className="px-4 py-1.5 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 disabled:opacity-50 rounded-lg shadow-sm cursor-pointer"
              >
                تأكيد رفض الطلب
              </button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
