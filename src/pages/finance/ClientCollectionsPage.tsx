import React, { useState } from 'react';
import {
  Wallet,
  Search,
  Filter,
  DollarSign,
  FileCheck,
  Building2,
  UserCheck,
  Clock,
  Eye,
  CheckCircle2
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { ClientCertificate, RoutePath } from '../../types';
import { ClientPaymentModal } from './ClientPaymentModal';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';

interface ClientCollectionsPageProps {
  onNavigate: (route: RoutePath) => void;
  onShowToast: (title: string, message?: string) => void;
}

export const ClientCollectionsPage: React.FC<ClientCollectionsPageProps> = ({ onNavigate, onShowToast }) => {
  const { t, language } = useLanguage();
  const { certificates, projects, clients } = useApp();

  const [query, setQuery] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('ALL');

  const [paymentModalTarget, setPaymentModalTarget] = useState<ClientCertificate | null>(null);
  const [historyTarget, setHistoryTarget] = useState<ClientCertificate | null>(null);

  const filteredCertificates = certificates.filter(c => {
    const matchesQuery =
      c.code.toLowerCase().includes(query.toLowerCase()) ||
      c.clientName.toLowerCase().includes(query.toLowerCase()) ||
      c.projectName.toLowerCase().includes(query.toLowerCase());

    const matchesProject = selectedProjectId === 'ALL' || c.projectId === selectedProjectId;

    return matchesQuery && matchesProject;
  });

  // Receivables Summary Calculations
  const totalCertificatesNet = certificates.reduce((sum, c) => sum + c.netAmount, 0);
  const totalCollected = certificates.reduce((sum, c) => sum + c.paidAmount, 0);
  const totalOutstanding = Math.max(0, totalCertificatesNet - totalCollected);

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#5A0718] dark:text-[#F3EEE4] tracking-tight flex items-center gap-2">
            <Wallet className="w-5 h-5 text-[#5A0718] dark:text-[#F3EEE4]" />
            <span>تحصيلات ودفعات العملاء (Client Collections & Receivables)</span>
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            سجل المبالغ المحصلة فعلياً والمبالغ المتبقية للشركة لدى العملاء (الذمم المستحقة)
          </p>
        </div>

        <button
          onClick={() => onNavigate('/certificates')}
          className="px-4 py-2.5 rounded-xl font-bold text-xs text-white bg-[#5A0718] hover:bg-[#72091F] transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
        >
          <FileCheck className="w-4 h-4" />
          <span>سجل مستخلصات العملاء</span>
        </button>
      </div>

      {/* Receivables Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xs">
          <div className="text-xs font-semibold text-[var(--text-muted)] mb-1">إجمالي المستخلصات المطلوبة</div>
          <div className="text-xl font-bold font-mono text-[var(--text-main)]">
            {totalCertificatesNet.toLocaleString()} ج.م
          </div>
          <div className="text-[10px] text-[var(--text-muted)] mt-1 font-mono">{certificates.length} مستخلص صادر</div>
        </div>

        <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-emerald-500/20 bg-emerald-500/5 shadow-xs">
          <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 mb-1">إجمالي المحصل فعلياً (Collected)</div>
          <div className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
            {totalCollected.toLocaleString()} ج.م
          </div>
          <div className="text-[10px] text-emerald-600 mt-1 font-semibold">مبالغ دخلت الخزينة والبنك ✅</div>
        </div>

        <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-amber-500/20 bg-amber-500/5 shadow-xs">
          <div className="text-xs font-semibold text-amber-700 dark:text-amber-300 mb-1">المتبقي لدى العملاء (Receivables)</div>
          <div className="text-xl font-bold font-mono text-amber-600 dark:text-amber-400">
            {totalOutstanding.toLocaleString()} ج.م
          </div>
          <div className="text-[10px] text-amber-600 mt-1 font-semibold">ذمم جاري تحصيلها</div>
        </div>
      </div>

      {/* Toolbar Search & Project Filter */}
      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="ابحث باسم العميل، المشروع، أو رقم المستخلص..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg text-[var(--text-main)] focus:outline-none focus:border-[#5A0718]"
          />
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute right-3 rtl:right-3 ltr:left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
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
        </div>
      </div>

      {/* Collections Table */}
      {filteredCertificates.length === 0 ? (
        <EmptyState
          title="لا توجد تحصيلات مسجلة"
          description="قم بفتح مستخلصات العملاء وتسجيل الدفعات المحصلة"
          actionLabel="عرض المستخلصات"
          onAction={() => onNavigate('/certificates')}
        />
      ) : (
        <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-muted)] font-semibold">
                  <th className="py-3 px-4">رقم المستخلص</th>
                  <th className="py-3 px-4">العميل والمشروع</th>
                  <th className="py-3 px-4">صافي قيمة المستخلص</th>
                  <th className="py-3 px-4">المبلغ المحصل</th>
                  <th className="py-3 px-4">المتبقي للشركة</th>
                  <th className="py-3 px-4">تاريخ الاستحقاق</th>
                  <th className="py-3 px-4">الحالة والتأكيد</th>
                  <th className="py-3 px-4">الإجراء</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {filteredCertificates.map((cert) => (
                  <tr key={cert.id} className="hover:bg-[var(--bg-surface-hover)] transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#5A0718] dark:text-[#F3EEE4]">
                      {cert.code}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-[var(--text-main)]">{cert.clientName}</div>
                      <div className="text-[10px] text-[var(--text-muted)] mt-0.5">{cert.projectName}</div>
                    </td>

                    <td className="py-3.5 px-4 font-mono font-bold text-sm text-[var(--text-main)]">
                      {cert.netAmount.toLocaleString()} ج.م
                    </td>

                    <td className="py-3.5 px-4 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      {cert.paidAmount.toLocaleString()} ج.م
                    </td>

                    <td className="py-3.5 px-4 font-mono font-bold text-amber-600 dark:text-amber-400">
                      {cert.remainingAmount.toLocaleString()} ج.م
                    </td>

                    <td className="py-3.5 px-4 font-mono text-[var(--text-muted)]">
                      {cert.dueDate}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        cert.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' :
                        cert.status === 'Partially Paid' ? 'bg-blue-500/10 text-blue-600' :
                        'bg-amber-500/10 text-amber-600'
                      }`}>
                        {cert.statusAr}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        {cert.remainingAmount > 0 && (
                          <button
                            onClick={() => setPaymentModalTarget(cert)}
                            className="px-3 py-1 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer flex items-center gap-1 shadow-xs"
                          >
                            <Wallet className="w-3.5 h-3.5" />
                            <span>تحصيل دفعة</span>
                          </button>
                        )}

                        {cert.paymentHistory && cert.paymentHistory.length > 0 && (
                          <button
                            onClick={() => setHistoryTarget(cert)}
                            className="px-2.5 py-1 rounded-lg text-xs font-semibold text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]"
                          >
                            سجل الدفعات ({cert.paymentHistory.length})
                          </button>
                        )}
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
      <ClientPaymentModal
        isOpen={!!paymentModalTarget}
        onClose={() => setPaymentModalTarget(null)}
        certificate={paymentModalTarget}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      {historyTarget && (
        <Modal
          isOpen={!!historyTarget}
          onClose={() => setHistoryTarget(null)}
          title={`سجل الدفعات والتحصيلات للمستخلص (${historyTarget.code})`}
          subtitle={`العميل: ${historyTarget.clientName} • المتبقي: ${historyTarget.remainingAmount.toLocaleString()} ج.م`}
        >
          <div className="space-y-3">
            <div className="bg-[var(--bg-base)] rounded-xl border border-[var(--border-subtle)] overflow-hidden">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                    <th className="py-2 px-3">التاريخ</th>
                    <th className="py-2 px-3">المبلغ المحصل</th>
                    <th className="py-2 px-3">وسيلة الدفع</th>
                    <th className="py-2 px-3">الخزينة / الحساب</th>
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
    </div>
  );
};
