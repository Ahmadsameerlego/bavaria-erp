import React, { useState } from 'react';
import {
  Receipt,
  Search,
  Plus,
  Filter,
  CheckCircle2,
  XCircle,
  Edit2,
  Trash2,
  DollarSign,
  FileCheck
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { ExpenseRequest, RoutePath } from '../../types';
import { ExpenseRequestModal } from './ExpenseRequestModal';
import { ApprovalModal } from './ApprovalModal';
import { PaymentRecordModal } from './PaymentRecordModal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { EmptyState } from '../../components/ui/EmptyState';

interface ExpensesPageProps {
  onNavigate: (route: RoutePath) => void;
  onShowToast: (title: string, message?: string) => void;
}

export const ExpensesPage: React.FC<ExpensesPageProps> = ({ onNavigate, onShowToast }) => {
  const { t, language } = useLanguage();
  const { expenseRequests, projects, deleteExpenseRequest } = useApp();

  const [query, setQuery] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [expenseToEdit, setExpenseToEdit] = useState<ExpenseRequest | null>(null);

  const [approvalModalTarget, setApprovalModalTarget] = useState<ExpenseRequest | null>(null);
  const [paymentModalTarget, setPaymentModalTarget] = useState<ExpenseRequest | null>(null);
  const [expenseToDelete, setExpenseToDelete] = useState<ExpenseRequest | null>(null);

  const filteredExpenses = expenseRequests.filter(e => {
    const matchesQuery =
      e.code.toLowerCase().includes(query.toLowerCase()) ||
      e.description.toLowerCase().includes(query.toLowerCase()) ||
      e.projectName.toLowerCase().includes(query.toLowerCase()) ||
      e.requestedByName.toLowerCase().includes(query.toLowerCase());

    const matchesProject = selectedProjectId === 'ALL' || e.projectId === selectedProjectId;
    const matchesStatus = selectedStatus === 'ALL' || e.status === selectedStatus;

    return matchesQuery && matchesProject && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#5A0718] dark:text-[#F3EEE4] tracking-tight flex items-center gap-2">
            <Receipt className="w-5 h-5 text-[#5A0718] dark:text-[#F3EEE4]" />
            <span>طلبات الصرف والنثريات الموقعية (Expense Requests)</span>
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            سجل طلبات صرف النثريات، الانتقالات، ومستلزمات التشغيل الموقعية واعتتمادها وتأثيرها المالي
          </p>
        </div>

        <button
          onClick={() => {
            setExpenseToEdit(null);
            setIsFormModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs text-[#F3EEE4] bg-[#5A0718] hover:bg-[#72091F] transition-all shadow-md cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>إنشاء طلب صرف نثريات</span>
        </button>
      </div>

      {/* Toolbar Search & Filters */}
      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="ابحث برقم الإذن، البيان، أو المشروع..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg text-[var(--text-main)] focus:outline-none focus:border-[#5A0718]"
          />
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute right-3 rtl:right-3 ltr:left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
          <select
            value={selectedProjectId}
            onChange={(e) => setSelectedProjectId(e.target.value)}
            className="px-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
          >
            <option value="ALL">جميع المشاريع</option>
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
          >
            <option value="ALL">جميع الحالات</option>
            <option value="Pending Approval">Pending Approval (قيد الاعتماد)</option>
            <option value="Approved">Approved (معتمد)</option>
            <option value="Paid">Paid (مدفوع بالمشروع)</option>
            <option value="Rejected">Rejected (مرفوض)</option>
          </select>
        </div>
      </div>

      {/* Expenses Table */}
      {filteredExpenses.length === 0 ? (
        <EmptyState
          title="لم يتم العثور على طلبات صرف"
          description="قم بإنشاء طلب صرف نثريات أو انتقالات جديدة"
          actionLabel="إنشاء طلب صرف"
          onAction={() => {
            setExpenseToEdit(null);
            setIsFormModalOpen(true);
          }}
        />
      ) : (
        <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-muted)] font-semibold">
                  <th className="py-3 px-4">رقم الإذن</th>
                  <th className="py-3 px-4">المشروع وبيان المصروفات</th>
                  <th className="py-3 px-4">طالب الصرف</th>
                  <th className="py-3 px-4">المبلغ المطلوبة</th>
                  <th className="py-3 px-4">الحالة والاعتماد</th>
                  <th className="py-3 px-4">الإجراء والسداد</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {filteredExpenses.map((exp) => (
                  <tr key={exp.id} className="hover:bg-[var(--bg-surface-hover)] transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#5A0718] dark:text-[#F3EEE4]">
                      {exp.code}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-[var(--text-main)]">{exp.description}</div>
                      <div className="text-[10px] text-[var(--text-muted)] font-semibold mt-0.5">
                        {exp.projectName} • <span className="font-mono">{exp.categoryAr}</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-[var(--text-main)]">
                      <div>{exp.requestedByName}</div>
                      <div className="text-[10px] text-[var(--text-muted)] font-mono">{exp.date}</div>
                    </td>

                    <td className="py-3.5 px-4 font-mono font-bold text-sm text-[var(--text-main)]">
                      {exp.amount.toLocaleString()} ج.م
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        exp.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' :
                        exp.status === 'Approved' ? 'bg-blue-500/10 text-blue-600' :
                        exp.status === 'Rejected' ? 'bg-rose-500/10 text-rose-600' :
                        'bg-amber-500/10 text-amber-600'
                      }`}>
                        {exp.statusAr}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        {exp.status === 'Pending Approval' && (
                          <button
                            onClick={() => setApprovalModalTarget(exp)}
                            className="px-3 py-1 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer"
                          >
                            مراجعة والاعتماد
                          </button>
                        )}

                        {exp.status === 'Approved' && (
                          <button
                            onClick={() => setPaymentModalTarget(exp)}
                            className="px-3.5 py-1 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer shadow-xs"
                          >
                            تسجيل السداد
                          </button>
                        )}

                        {exp.status === 'Paid' && (
                          <span className="text-[11px] font-mono text-emerald-600 font-bold">مصروف بالمشروع ✅</span>
                        )}

                        <button
                          onClick={() => {
                            setExpenseToEdit(exp);
                            setIsFormModalOpen(true);
                          }}
                          className="p-1 text-[var(--text-muted)] hover:text-[#5A0718]"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setExpenseToDelete(exp)}
                          className="p-1 text-rose-600 hover:bg-rose-500/10 rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modals */}
      <ExpenseRequestModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        expenseToEdit={expenseToEdit}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      <ApprovalModal
        isOpen={!!approvalModalTarget}
        onClose={() => setApprovalModalTarget(null)}
        expenseRequest={approvalModalTarget}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      <PaymentRecordModal
        isOpen={!!paymentModalTarget}
        onClose={() => setPaymentModalTarget(null)}
        expenseRequest={paymentModalTarget}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      <ConfirmDialog
        isOpen={!!expenseToDelete}
        onClose={() => setExpenseToDelete(null)}
        onConfirm={() => {
          if (expenseToDelete) {
            deleteExpenseRequest(expenseToDelete.id);
            onShowToast(language === 'ar' ? 'تم حذف طلب الصرف' : 'Expense deleted');
            setExpenseToDelete(null);
          }
        }}
        title="تأكيد حذف طلب صرف"
        message={`هل أنت تأكد من رغبتك في حذف إذن الصرف "${expenseToDelete?.code}"؟`}
        confirmLabel="حذف إذن الصرف"
        variant="danger"
      />
    </div>
  );
};
