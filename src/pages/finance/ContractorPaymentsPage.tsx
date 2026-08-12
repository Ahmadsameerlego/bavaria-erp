import React, { useState } from 'react';
import {
  HardHat,
  Search,
  Plus,
  Filter,
  CheckCircle2,
  XCircle,
  DollarSign,
  Wallet,
  Eye,
  Edit2,
  Trash2,
  Building2,
  Users,
  Calendar,
  Clock
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { ContractorPayment, RoutePath } from '../../types';
import { ContractorDueModal } from './ContractorDueModal';
import { ContractorPaymentModal } from './ContractorPaymentModal';
import { ApprovalModal } from './ApprovalModal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';

interface ContractorPaymentsPageProps {
  onNavigate: (route: RoutePath) => void;
  onShowToast: (title: string, message?: string) => void;
}

export const ContractorPaymentsPage: React.FC<ContractorPaymentsPageProps> = ({ onNavigate, onShowToast }) => {
  const { t, language } = useLanguage();
  const { contractorPayments, projects, employees, deleteContractorPayment, approveContractorPayment, rejectContractorPayment } = useApp();

  const [query, setQuery] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('ALL');
  const [selectedWorkerId, setSelectedWorkerId] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [cpToEdit, setCpToEdit] = useState<ContractorPayment | null>(null);

  const [approvalTarget, setApprovalTarget] = useState<ContractorPayment | null>(null);
  const [paymentModalTarget, setPaymentModalTarget] = useState<ContractorPayment | null>(null);
  const [historyTarget, setHistoryTarget] = useState<ContractorPayment | null>(null);
  const [cpToDelete, setCpToDelete] = useState<ContractorPayment | null>(null);

  const filteredPayments = contractorPayments.filter(cp => {
    const matchesQuery =
      cp.code.toLowerCase().includes(query.toLowerCase()) ||
      cp.workerName.toLowerCase().includes(query.toLowerCase()) ||
      cp.workDescription.toLowerCase().includes(query.toLowerCase()) ||
      cp.projectName.toLowerCase().includes(query.toLowerCase());

    const matchesProject = selectedProjectId === 'ALL' || cp.projectId === selectedProjectId;
    const matchesWorker = selectedWorkerId === 'ALL' || cp.workerId === selectedWorkerId;
    const matchesStatus = selectedStatus === 'ALL' || cp.status === selectedStatus;

    return matchesQuery && matchesProject && matchesWorker && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#008B8B] dark:text-[#F3EEE4] tracking-tight flex items-center gap-2">
            <HardHat className="w-5 h-5 text-[#008B8B] dark:text-[#F3EEE4]" />
            <span>مستحقات وسداد المقاولين والصنايعية (Contractor Dues & Payments)</span>
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            سجل إذونات الدفع ومستحقات العمالة الميدانية والمقاولين بناءً على نسبة إنجاز المراحل
          </p>
        </div>

        <button
          onClick={() => {
            setCpToEdit(null);
            setIsFormModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs text-[#F3EEE4] bg-[#008B8B] hover:bg-[#0F766E] transition-all shadow-md cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>تسجيل مستحقات صنايعي جديد</span>
        </button>
      </div>

      {/* Toolbar Search & Filters */}
      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="ابحث باسم الصنايعي، البيان، رقم الإذن، أو المشروع..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg text-[var(--text-main)] focus:outline-none focus:border-[#008B8B]"
          />
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute right-3 rtl:right-3 ltr:left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
          <select
            value={selectedProjectId}
            onChange={(e) => setSelectedProjectId(e.target.value)}
            className="px-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
          >
            <option value="ALL">جميع المشاريع</option>
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          <select
            value={selectedWorkerId}
            onChange={(e) => setSelectedWorkerId(e.target.value)}
            className="px-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
          >
            <option value="ALL">جميع العمالة والصنايعية</option>
            {employees.map(e => (
              <option key={e.id} value={e.id}>{e.name}</option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
          >
            <option value="ALL">جميع الحالات</option>
            <option value="Pending Approval">Pending (قيد الاعتماد)</option>
            <option value="Approved">Approved (معتمد وفي انتظار الصرف)</option>
            <option value="Partially Paid">Partially Paid (مسدد جزئياً)</option>
            <option value="Paid">Paid (مسدد بالكامل)</option>
          </select>
        </div>
      </div>

      {/* Contractor Payments Table */}
      {filteredPayments.length === 0 ? (
        <EmptyState
          title="لم يتم العثور على أذونات مستحقات"
          description="قم بتسجيل إذن مستحقات جديد للصنايعية والمقاولين بناءً على الإنجاز الفعلي"
          actionLabel="تسجيل إذن مستحقات"
          onAction={() => {
            setCpToEdit(null);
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
                  <th className="py-3 px-4">الصنايعي والمشروع</th>
                  <th className="py-3 px-4">الأعمال والإنجاز</th>
                  <th className="py-3 px-4">قيمة الاتفاقية والمستحق</th>
                  <th className="py-3 px-4">المسدد والمتبقي</th>
                  <th className="py-3 px-4">الحالة والاعتماد</th>
                  <th className="py-3 px-4">الإجراء والصرف</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {filteredPayments.map((cp) => (
                  <tr key={cp.id} className="hover:bg-[var(--bg-surface-hover)] transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#008B8B] dark:text-[#F3EEE4]">
                      {cp.code}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-[var(--text-main)]">{cp.workerName}</div>
                      <div className="text-[10px] text-[var(--text-muted)] font-semibold mt-0.5">
                        {cp.workerRole} • {cp.projectName}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[var(--text-main)]">{cp.workDescription}</div>
                      <div className="text-[10px] text-[var(--text-muted)] font-mono mt-0.5">
                        {cp.stageName} ({cp.completionPercent}%)
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-mono">
                      <div className="text-[var(--text-muted)] text-[11px]">الاتفاقية: {cp.agreedAmount.toLocaleString()} ج.م</div>
                      <div className="text-emerald-600 dark:text-emerald-400 font-bold text-xs mt-0.5">المستحق: {cp.dueAmount.toLocaleString()} ج.م</div>
                    </td>

                    <td className="py-3.5 px-4 font-mono text-xs">
                      <div className="text-emerald-600 font-bold">مسدد: {cp.paidAmount.toLocaleString()} ج.م</div>
                      <div className="text-[#008B8B] dark:text-[#F3EEE4] font-bold mt-0.5">متبقي: {cp.remainingAmount.toLocaleString()} ج.م</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        cp.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' :
                        cp.status === 'Partially Paid' ? 'bg-blue-500/10 text-blue-600' :
                        cp.status === 'Approved' ? 'bg-purple-500/10 text-purple-600' :
                        cp.status === 'Rejected' ? 'bg-rose-500/10 text-rose-600' :
                        'bg-amber-500/10 text-amber-600'
                      }`}>
                        {cp.statusAr}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        {cp.status === 'Pending Approval' && (
                          <button
                            onClick={() => setApprovalTarget(cp)}
                            className="px-3 py-1 rounded-lg text-xs font-bold text-white bg-purple-600 hover:bg-purple-700 cursor-pointer"
                          >
                            مراجعة والاعتماد
                          </button>
                        )}

                        {(cp.status === 'Approved' || cp.status === 'Partially Paid') && (
                          <button
                            onClick={() => setPaymentModalTarget(cp)}
                            className="px-3 py-1 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer flex items-center gap-1 shadow-xs"
                          >
                            <Wallet className="w-3.5 h-3.5" />
                            <span>تسجيل سداد</span>
                          </button>
                        )}

                        {cp.paymentHistory && cp.paymentHistory.length > 0 && (
                          <button
                            onClick={() => setHistoryTarget(cp)}
                            className="p-1 text-[var(--text-muted)] hover:text-[#008B8B]"
                            title="سجل الدفعات"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        )}

                        <button
                          onClick={() => {
                            setCpToEdit(cp);
                            setIsFormModalOpen(true);
                          }}
                          className="p-1 text-[var(--text-muted)] hover:text-[#008B8B]"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setCpToDelete(cp)}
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
      <ContractorDueModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        cpToEdit={cpToEdit}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      {approvalTarget && (
        <ApprovalModal
          isOpen={!!approvalTarget}
          onClose={() => setApprovalTarget(null)}
          contractorPayment={approvalTarget}
          onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
        />
      )}

      <ContractorPaymentModal
        isOpen={!!paymentModalTarget}
        onClose={() => setPaymentModalTarget(null)}
        contractorPayment={paymentModalTarget}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      {historyTarget && (
        <Modal
          isOpen={!!historyTarget}
          onClose={() => setHistoryTarget(null)}
          title={`سجل الدفعات والمستحقات المسددة (${historyTarget.code})`}
          subtitle={`الصنايعي: ${historyTarget.workerName} • إجمالي المسدد: ${historyTarget.paidAmount.toLocaleString()} ج.م`}
        >
          <div className="space-y-3">
            <div className="bg-[var(--bg-base)] rounded-xl border border-[var(--border-subtle)] overflow-hidden">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                    <th className="py-2 px-3">التاريخ</th>
                    <th className="py-2 px-3">المبلغ المسدد</th>
                    <th className="py-2 px-3">وسيلة الدفع</th>
                    <th className="py-2 px-3">الخزينة / المصدر</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] font-mono">
                  {historyTarget.paymentHistory.map((ph, idx) => (
                    <tr key={idx}>
                      <td className="py-2.5 px-3">{ph.date}</td>
                      <td className="py-2.5 px-3 font-bold text-emerald-600">{ph.amount.toLocaleString()} ج.م</td>
                      <td className="py-2.5 px-3">{ph.paymentMethodAr}</td>
                      <td className="py-2.5 px-3">{ph.treasurySourceAr}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Modal>
      )}

      <ConfirmDialog
        isOpen={!!cpToDelete}
        onClose={() => setCpToDelete(null)}
        onConfirm={() => {
          if (cpToDelete) {
            deleteContractorPayment(cpToDelete.id);
            onShowToast(language === 'ar' ? 'تم حذف إذن مستحقات المقاول' : 'Contractor due deleted');
            setCpToDelete(null);
          }
        }}
        title="تأكيد حذف إذن مستحقات"
        message={`هل أنت تأكد من رغبتك في حذف إذن المستحقات "${cpToDelete?.code}"؟`}
        confirmLabel="حذف الإذن"
        variant="danger"
      />
    </div>
  );
};
