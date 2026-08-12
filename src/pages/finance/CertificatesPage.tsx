import React, { useState } from 'react';
import {
  FileCheck,
  Search,
  Plus,
  Filter,
  CheckCircle2,
  DollarSign,
  Wallet,
  Eye,
  Edit2,
  Trash2,
  Building2,
  UserCheck,
  Calendar,
  Clock
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { ClientCertificate, RoutePath } from '../../types';
import { CertificateModal } from './CertificateModal';
import { ClientPaymentModal } from './ClientPaymentModal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';

interface CertificatesPageProps {
  onNavigate: (route: RoutePath) => void;
  onShowToast: (title: string, message?: string) => void;
}

export const CertificatesPage: React.FC<CertificatesPageProps> = ({ onNavigate, onShowToast }) => {
  const { t, language } = useLanguage();
  const { certificates, projects, clients, deleteCertificate, submitCertificate, approveCertificate } = useApp();

  const [query, setQuery] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [certToEdit, setCertToEdit] = useState<ClientCertificate | null>(null);

  const [paymentModalTarget, setPaymentModalTarget] = useState<ClientCertificate | null>(null);
  const [historyTarget, setHistoryTarget] = useState<ClientCertificate | null>(null);
  const [certToDelete, setCertToDelete] = useState<ClientCertificate | null>(null);

  const filteredCertificates = certificates.filter(c => {
    const matchesQuery =
      c.code.toLowerCase().includes(query.toLowerCase()) ||
      c.description.toLowerCase().includes(query.toLowerCase()) ||
      c.projectName.toLowerCase().includes(query.toLowerCase()) ||
      c.clientName.toLowerCase().includes(query.toLowerCase());

    const matchesProject = selectedProjectId === 'ALL' || c.projectId === selectedProjectId;
    const matchesStatus = selectedStatus === 'ALL' || c.status === selectedStatus;

    return matchesQuery && matchesProject && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#008B8B] dark:text-[#F3EEE4] tracking-tight flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-[#008B8B] dark:text-[#F3EEE4]" />
            <span>مستخلصات العملاء المطالب بها (Client Claims & Certificates)</span>
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            سجل المطالبات والمستخلصات الصادرة للعملاء بناءً على نسب الإنجاز والمراحل المعمارية
          </p>
        </div>

        <button
          onClick={() => {
            setCertToEdit(null);
            setIsFormModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs text-[#F3EEE4] bg-[#008B8B] hover:bg-[#0F766E] transition-all shadow-md cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>إصدار مستخلص جديد</span>
        </button>
      </div>

      {/* Toolbar Search & Filters */}
      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="ابحث برقم المستخلص، البيان، العميل، أو المشروع..."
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
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
          >
            <option value="ALL">جميع حالات المستخلصات</option>
            <option value="Submitted">Submitted (مرفوع للعميل)</option>
            <option value="Approved">Approved (معتمد من العميل)</option>
            <option value="Partially Paid">Partially Paid (مستلم جزئياً)</option>
            <option value="Paid">Paid (مسدد بالكامل)</option>
          </select>
        </div>
      </div>

      {/* Certificates Table */}
      {filteredCertificates.length === 0 ? (
        <EmptyState
          title="لم يتم العثور على مستخلصات"
          description="قم بإصدار مستخلص جديد بناءً على نسب الإنجاز والمراحل المنفذة بالموقع"
          actionLabel="إصدار مستخلص"
          onAction={() => {
            setCertToEdit(null);
            setIsFormModalOpen(true);
          }}
        />
      ) : (
        <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-muted)] font-semibold">
                  <th className="py-3 px-4">رقم المستخلص</th>
                  <th className="py-3 px-4">المشروع والبيان والمرحلة</th>
                  <th className="py-3 px-4">العميل والمواعيد</th>
                  <th className="py-3 px-4">إجمالي الصافي</th>
                  <th className="py-3 px-4">المحصل والمتبقي</th>
                  <th className="py-3 px-4">الحالة والتأكيد</th>
                  <th className="py-3 px-4">الإجراء والتحصيل</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {filteredCertificates.map((cert) => (
                  <tr key={cert.id} className="hover:bg-[var(--bg-surface-hover)] transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#008B8B] dark:text-[#F3EEE4]">
                      {cert.code}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-[var(--text-main)]">{cert.description}</div>
                      <div className="text-[10px] text-[var(--text-muted)] font-semibold mt-0.5">
                        {cert.projectName} • <span className="font-mono">{cert.stageName} ({cert.completionPercent}%)</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-[var(--text-main)]">
                      <div>{cert.clientName}</div>
                      <div className="text-[10px] text-[var(--text-muted)] font-mono">الاستحقاق: {cert.dueDate}</div>
                    </td>

                    <td className="py-3.5 px-4 font-mono font-bold text-sm text-[var(--text-main)]">
                      {cert.netAmount.toLocaleString()} ج.م
                    </td>

                    <td className="py-3.5 px-4 font-mono text-xs">
                      <div className="text-emerald-600 dark:text-emerald-400 font-bold">محصل: {cert.paidAmount.toLocaleString()} ج.م</div>
                      <div className="text-[#008B8B] dark:text-[#F3EEE4] font-bold mt-0.5">متبقي: {cert.remainingAmount.toLocaleString()} ج.م</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        cert.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' :
                        cert.status === 'Partially Paid' ? 'bg-blue-500/10 text-blue-600' :
                        cert.status === 'Approved' ? 'bg-purple-500/10 text-purple-600' :
                        'bg-amber-500/10 text-amber-600'
                      }`}>
                        {cert.statusAr}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        {cert.status === 'Submitted' && (
                          <button
                            onClick={() => {
                              approveCertificate(cert.id);
                              onShowToast(language === 'ar' ? 'تم اعتماد المستخلص من العميل' : 'Claim approved by client');
                            }}
                            className="px-3 py-1 rounded-lg text-xs font-bold text-white bg-purple-600 hover:bg-purple-700 cursor-pointer"
                          >
                            تأكيد اعتماد العميل
                          </button>
                        )}

                        {(cert.status === 'Approved' || cert.status === 'Partially Paid') && (
                          <button
                            onClick={() => setPaymentModalTarget(cert)}
                            className="px-3 py-1 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer flex items-center gap-1 shadow-xs"
                          >
                            <Wallet className="w-3.5 h-3.5" />
                            <span>تسجيل تحصيل</span>
                          </button>
                        )}

                        {cert.paymentHistory && cert.paymentHistory.length > 0 && (
                          <button
                            onClick={() => setHistoryTarget(cert)}
                            className="p-1 text-[var(--text-muted)] hover:text-[#008B8B]"
                            title="سجل التحصيلات"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        )}

                        <button
                          onClick={() => {
                            setCertToEdit(cert);
                            setIsFormModalOpen(true);
                          }}
                          className="p-1 text-[var(--text-muted)] hover:text-[#008B8B]"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setCertToDelete(cert)}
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
      <CertificateModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        certToEdit={certToEdit}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      <ClientPaymentModal
        isOpen={!!paymentModalTarget}
        onClose={() => setPaymentModalTarget(null)}
        certificate={paymentModalTarget}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      {/* History Drawer Modal */}
      {historyTarget && (
        <Modal
          isOpen={!!historyTarget}
          onClose={() => setHistoryTarget(null)}
          title={`سجل الدفعات والتحصيلات للمستخلص (${historyTarget.code})`}
          subtitle={`إجمالي المطالبة: ${historyTarget.netAmount.toLocaleString()} ج.م • العميل: ${historyTarget.clientName}`}
        >
          <div className="space-y-3">
            <div className="bg-[var(--bg-base)] rounded-xl border border-[var(--border-subtle)] overflow-hidden">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                    <th className="py-2 px-3">تاريخ التحصيل</th>
                    <th className="py-2 px-3">المبلغ المحصل</th>
                    <th className="py-2 px-3">وسيلة الدفع</th>
                    <th className="py-2 px-3">الحساب المستلم</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] font-mono">
                  {historyTarget.paymentHistory.map((ph, idx) => (
                    <tr key={idx}>
                      <td className="py-2.5 px-3">{ph.date}</td>
                      <td className="py-2.5 px-3 font-bold text-emerald-600">{ph.amount.toLocaleString()} ج.م</td>
                      <td className="py-2.5 px-3">{ph.paymentMethodAr}</td>
                      <td className="py-2.5 px-3">{ph.destinationAccountAr}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Modal>
      )}

      <ConfirmDialog
        isOpen={!!certToDelete}
        onClose={() => setCertToDelete(null)}
        onConfirm={() => {
          if (certToDelete) {
            deleteCertificate(certToDelete.id);
            onShowToast(language === 'ar' ? 'تم حذف المستخلص' : 'Certificate deleted');
            setCertToDelete(null);
          }
        }}
        title="تأكيد حذف مستخلص"
        message={`هل أنت تأكد من رغبتك في حذف المستخلص "${certToDelete?.code}"؟`}
        confirmLabel="حذف المستخلص"
        variant="danger"
      />
    </div>
  );
};
