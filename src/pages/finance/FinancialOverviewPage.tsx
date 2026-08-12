import React, { useState } from 'react';
import {
  PieChart,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Building2,
  Filter,
  Search,
  ArrowRight,
  ArrowLeft,
  FileText,
  ShoppingBag,
  Receipt,
  ExternalLink,
  ShieldCheck,
  FileCheck,
  Wallet,
  HardHat
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { RoutePath } from '../../types';

interface FinancialOverviewPageProps {
  onNavigate: (route: RoutePath) => void;
  onShowToast: (title: string, message?: string) => void;
  onSelectProjectFinance?: (projectId: string) => void;
}

export const FinancialOverviewPage: React.FC<FinancialOverviewPageProps> = ({
  onNavigate,
  onShowToast,
  onSelectProjectFinance
}) => {
  const { t, language, dir } = useLanguage();
  const { projects, purchaseRequests, purchases, expenseRequests, certificates, contractorPayments, getProjectFinancials } = useApp();

  const [selectedProjectId, setSelectedProjectId] = useState<string>('ALL');

  // Overall Financial Metrics
  const projectsList = selectedProjectId === 'ALL'
    ? projects
    : projects.filter(p => p.id === selectedProjectId);

  const totalBudgets = projectsList.reduce((sum, p) => sum + (p.contractValue || p.initialBudget || 0), 0);

  const allFinancials = projectsList.map(p => getProjectFinancials(p.id));

  const totalCollected = allFinancials.reduce((sum, f) => sum + f.collectedAmount, 0);
  const totalReceivables = allFinancials.reduce((sum, f) => sum + f.outstandingReceivables, 0);
  const totalActualCosts = allFinancials.reduce((sum, f) => sum + f.actualCost, 0);
  const totalCommittedCosts = allFinancials.reduce((sum, f) => sum + f.committedCost, 0);
  const totalRemainingBudget = Math.max(0, totalBudgets - (totalActualCosts + totalCommittedCosts));
  const overallUsedPercent = totalBudgets > 0 ? Math.round(((totalActualCosts + totalCommittedCosts) / totalBudgets) * 100) : 0;

  const pendingPRsCount = purchaseRequests.filter(r => r.status === 'Pending Approval').length;
  const pendingExpensesCount = expenseRequests.filter(e => e.status === 'Pending Approval').length;
  const pendingContractorCount = contractorPayments.filter(cp => cp.status === 'Pending Approval').length;

  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#008B8B] dark:text-[#F3EEE4] tracking-tight flex items-center gap-2">
            <PieChart className="w-5 h-5 text-[#008B8B] dark:text-[#F3EEE4]" />
            <span>الملخص المالي والميزانيات (Financial Overview & Control)</span>
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            متابعة الميزانيات، التكاليف الفعلية، الالتزامات المالية، تحصيلات العملاء، ومستحقات المقاولين
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onNavigate('/certificates')}
            className="px-3 py-2 rounded-xl text-xs font-bold text-white bg-[#008B8B] hover:bg-[#0F766E] transition-all cursor-pointer flex items-center gap-1.5"
          >
            <FileCheck className="w-4 h-4" />
            <span>المستخلصات والتحصيلات</span>
          </button>
          <button
            onClick={() => onNavigate('/contractor-payments')}
            className="px-3 py-2 rounded-xl text-xs font-bold text-white bg-amber-700 hover:bg-amber-800 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <HardHat className="w-4 h-4" />
            <span>مستحقات المقاولين</span>
          </button>
        </div>
      </div>

      {/* Financial Summary Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-4">
        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xs">
          <div className="text-[11px] font-semibold text-[var(--text-muted)] mb-1">إجمالي العقود (Contracts)</div>
          <div className="text-lg font-bold font-mono text-[var(--text-main)]">
            {totalBudgets.toLocaleString()} ج.م
          </div>
          <div className="text-[10px] text-[var(--text-muted)] mt-1 font-mono">{projectsList.length} مشروع مسجل</div>
        </div>

        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-emerald-500/20 bg-emerald-500/5 shadow-xs">
          <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 mb-1">محصل من العملاء (Collected)</div>
          <div className="text-lg font-bold font-mono text-emerald-700 dark:text-emerald-400">
            {totalCollected.toLocaleString()} ج.م
          </div>
          <div className="text-[10px] text-emerald-600 mt-1 font-semibold">دخلت الخزينة والبنك ✅</div>
        </div>

        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-blue-500/20 bg-blue-500/5 shadow-xs">
          <div className="text-[11px] font-semibold text-blue-700 dark:text-blue-300 mb-1">ذمم لدى العملاء (Receivables)</div>
          <div className="text-lg font-bold font-mono text-blue-600 dark:text-blue-400">
            {totalReceivables.toLocaleString()} ج.م
          </div>
          <div className="text-[10px] text-blue-600 mt-1 font-semibold">مستخلصات جاري تحصيلها</div>
        </div>

        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-amber-500/20 bg-amber-500/5 shadow-xs">
          <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-300 mb-1">التكلفة الفعلية (Actual Cost)</div>
          <div className="text-lg font-bold font-mono text-amber-700 dark:text-amber-400">
            {totalActualCosts.toLocaleString()} ج.م
          </div>
          <div className="text-[10px] text-amber-600 mt-1 font-semibold">مصروفات ومشتريات وعمالة مدفوعة</div>
        </div>

        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xs">
          <div className="text-[11px] font-semibold text-[var(--text-muted)] mb-1">الالتزامات (Committed)</div>
          <div className="text-lg font-bold font-mono text-[#008B8B] dark:text-[#F3EEE4]">
            {totalCommittedCosts.toLocaleString()} ج.م
          </div>
          <div className="text-[10px] text-[var(--text-muted)] mt-1 font-mono">أوامر ومستحقات غير مسددة</div>
        </div>

        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-rose-500/20 bg-rose-500/5 shadow-xs col-span-2 lg:col-span-1">
          <div className="text-[11px] font-semibold text-rose-700 dark:text-rose-300 mb-1">طلبات قيد الاعتماد</div>
          <div className="text-lg font-bold font-mono text-rose-600">
            {pendingPRsCount + pendingExpensesCount + pendingContractorCount} طلبات
          </div>
          <div className="text-[10px] text-rose-600 mt-1 font-semibold">تطلب موافقة المدير</div>
        </div>
      </div>

      {/* Budget vs Actual & Collections Comparison Table */}
      <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
          <div>
            <h3 className="text-sm font-bold text-[var(--text-main)]">مقارنة الميزانيات والتحصيلات بالتكاليف الفعلية لكل مشروع</h3>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">تحديث لحظي شامل لمتحصلات العملاء وتكاليف المشتريات ومستحقات العمالة والمقاولين</p>
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
            <select
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              className="px-3 py-1.5 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            >
              <option value="ALL">جميع المشاريع</option>
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-muted)] font-semibold">
                <th className="py-3 px-4">المشروع والعميل</th>
                <th className="py-3 px-4">قيمة العقد</th>
                <th className="py-3 px-4">المحصل من العميل</th>
                <th className="py-3 px-4">المتبقي لدى العميل</th>
                <th className="py-3 px-4">التكلفة الفعلية (Actual)</th>
                <th className="py-3 px-4">الالتزامات (Committed)</th>
                <th className="py-3 px-4">استهلاك الميزانية</th>
                <th className="py-3 px-4">الإجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {projectsList.map(prj => {
                const fin = getProjectFinancials(prj.id);

                return (
                  <tr key={prj.id} className="hover:bg-[var(--bg-surface-hover)] transition-colors">
                    <td className="py-3.5 px-4 font-bold text-[var(--text-main)]">
                      <div>{prj.name}</div>
                      <div className="text-[10px] text-[var(--text-muted)] font-mono">{prj.code} • {prj.clientName}</div>
                    </td>

                    <td className="py-3.5 px-4 font-mono font-bold text-[var(--text-main)]">
                      {fin.contractValue.toLocaleString()} ج.م
                    </td>

                    <td className="py-3.5 px-4 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      {fin.collectedAmount.toLocaleString()} ج.م
                    </td>

                    <td className="py-3.5 px-4 font-mono text-blue-600 dark:text-blue-400">
                      {fin.outstandingReceivables.toLocaleString()} ج.م
                    </td>

                    <td className="py-3.5 px-4 font-mono font-bold text-amber-600 dark:text-amber-400">
                      {fin.actualCost.toLocaleString()} ج.م
                    </td>

                    <td className="py-3.5 px-4 font-mono text-[#008B8B] dark:text-[#F3EEE4]">
                      {fin.committedCost.toLocaleString()} ج.م
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="w-32 space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-mono font-bold">
                          <span>{fin.budgetUsedPercent}%</span>
                        </div>
                        <div className="w-full bg-black/10 dark:bg-white/10 h-1.5 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              fin.budgetUsedPercent > 85 ? 'bg-rose-600' : 'bg-[#008B8B] dark:bg-[#F3EEE4]'
                            }`}
                            style={{ width: `${fin.budgetUsedPercent}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => onNavigate(`/projects?id=${prj.id}` as RoutePath)}
                        className="px-3 py-1 rounded-lg text-xs font-bold text-[#008B8B] dark:text-[#F3EEE4] bg-[#008B8B]/10 hover:bg-[#008B8B]/20 transition-all cursor-pointer flex items-center gap-1"
                      >
                        <span>صفحة المشروع</span>
                        <ArrowIcon className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
