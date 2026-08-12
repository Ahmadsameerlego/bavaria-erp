import React, { useState } from 'react';
import {
  Building2,
  PenTool,
  HardHat,
  CheckSquare,
  Clock,
  Plus,
  ArrowUpRight,
  TrendingUp,
  Activity,
  Layers,
  ChevronRight,
  ChevronLeft,
  UserPlus,
  FilePlus,
  MapPin,
  AlertTriangle,
  ClipboardList,
  ShieldCheck,
  Coins,
  Wallet,
  ArrowDownLeft,
  CheckCircle2,
  ExternalLink,
  PieChart
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { RoutePath } from '../../types';
import { NewProjectModal } from '../../components/quickActions/NewProjectModal';
import { NewClientModal } from '../../components/quickActions/NewClientModal';
import { NewTaskModal } from '../../components/quickActions/NewTaskModal';

interface DashboardPageProps {
  onNavigate: (route: RoutePath) => void;
  onShowToast: (title: string, message?: string) => void;
  onSelectProjectDetails?: (projectId: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate, onShowToast, onSelectProjectDetails }) => {
  const { t, language, dir } = useLanguage();
  const {
    projects,
    designTasks,
    activities,
    attendance,
    siteUpdates,
    projectIssues,
    purchaseRequests,
    purchases,
    expenseRequests,
    contractorPayments,
    getProjectFinancials,
    approvePurchaseRequest,
    approveExpenseRequest,
    approveContractorPayment
  } = useApp();

  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);

  // Compute Executive KPIs
  const activeProjectsCount = projects.filter(p => !p.archived).length;
  const inDesignCount = projects.filter(p => p.status === 'Design').length;
  const executionCount = projects.filter(p => p.status === 'In Progress' || p.status === 'Planning').length;

  const avgProgress = activeProjectsCount > 0
    ? Math.round(projects.reduce((acc, p) => acc + p.progress, 0) / activeProjectsCount)
    : 0;

  // Aggregate Company Financials across all active projects
  let companyContractValue = 0;
  let companyCollected = 0;
  let companyOutstanding = 0;
  let companyActualCost = 0;

  projects.forEach(p => {
    const fin = getProjectFinancials(p.id);
    companyContractValue += fin.contractValue;
    companyCollected += fin.collectedAmount;
    companyOutstanding += fin.outstandingReceivables;
    companyActualCost += fin.actualCost;
  });

  // Pending Approvals
  const pendingPRs = purchaseRequests.filter(r => r.status === 'Pending Approval');
  const pendingExpenses = expenseRequests.filter(e => e.status === 'Pending Approval');
  const pendingContractorDues = contractorPayments.filter(c => c.status === 'Pending Approval');
  const totalPendingApprovalsCount = pendingPRs.length + pendingExpenses.length + pendingContractorDues.length;

  const openIssuesList = projectIssues.filter(i => i.status !== 'Resolved');

  const ArrowIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Welcome Banner & Executive Title */}
      <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#5A0718] via-[#4A0513] to-[#30030D] text-[#F3EEE4] shadow-xl relative overflow-hidden border border-[#72091F]/30">
        <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#72091F]/30 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#C59B27]/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold tracking-wide uppercase mb-3 backdrop-blur-xs border border-white/10 text-[#F3EEE4]">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span>LUXNEST ERP — Executive Management Overview</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-[#F3EEE4]">
              لوحة القيادة الإدارية والمالية الشاملة
            </h2>
            <p className="text-xs sm:text-sm text-white/80 mt-2 max-w-xl leading-relaxed">
              "الشركة واقفة فين دلوقتي؟" — رؤية متكاملة لنسب الإنجاز، التحصيلات، التدفقات النقدية، والتكاليف الميدانية الحقيقية.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={() => setIsProjectModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F3EEE4] text-[#5A0718] font-bold text-xs hover:bg-white transition-all shadow-md active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>{t('newProject')}</span>
            </button>
            <button
              onClick={() => setIsClientModalOpen(true)}
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#F3EEE4] font-semibold text-xs transition-colors border border-white/20 backdrop-blur-xs cursor-pointer"
            >
              <UserPlus className="w-4 h-4 text-white" />
              <span>{t('newClient')}</span>
            </button>
            <button
              onClick={() => onNavigate('/reports')}
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-600/80 hover:bg-emerald-600 text-white font-semibold text-xs transition-colors border border-emerald-400/30 backdrop-blur-xs cursor-pointer"
            >
              <PieChart className="w-4 h-4 text-white" />
              <span>التقارير الإدارية</span>
            </button>
          </div>
        </div>
      </div>

      {/* EXECUTIVE KPI METRICS (9 Useful Indicators) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {/* Active Projects */}
        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xs">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs font-semibold">المشاريع النشطة</span>
            <div className="w-8 h-8 rounded-lg bg-[#5A0718]/10 text-[#5A0718] dark:text-[#F3EEE4] flex items-center justify-center">
              <Building2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[var(--text-main)] font-mono">{activeProjectsCount}</div>
          <div className="text-[10px] text-emerald-600 font-medium mt-1">مشروع جاري</div>
        </div>

        {/* Projects in Design */}
        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xs">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs font-semibold">مرحلة التصميم 3D</span>
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-600 flex items-center justify-center">
              <PenTool className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[var(--text-main)] font-mono">{inDesignCount}</div>
          <div className="text-[10px] text-blue-600 font-medium mt-1">قيد المراجعة والرندر</div>
        </div>

        {/* Projects in Execution */}
        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xs">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs font-semibold">مرحلة التنفيذ بالموقع</span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <HardHat className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[var(--text-main)] font-mono">{executionCount}</div>
          <div className="text-[10px] text-amber-600 font-medium mt-1">موقع عمل مباشر</div>
        </div>

        {/* Overall Project Progress */}
        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xs">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs font-semibold">متوسط إنجاز المشاريع</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-emerald-600 font-mono">{avgProgress}%</div>
          <div className="text-[10px] text-emerald-600 font-medium mt-1">معدل تنفيذ إجمالي</div>
        </div>

        {/* Pending Approvals Count */}
        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xs">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs font-semibold">طلبات تنتظر اعتمادك</span>
            <div className="w-8 h-8 rounded-lg bg-rose-500/10 text-rose-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-rose-600 font-mono">{totalPendingApprovalsCount}</div>
          <div className="text-[10px] text-rose-600 font-medium mt-1">شراء ومصروفات وصنايعية</div>
        </div>
      </div>

      {/* FINANCIAL SUMMARY CARDS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Contract Value */}
        <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
            <span>إجمالي عقود المشاريع (Contract Value)</span>
            <Coins className="w-4 h-4 text-[#5A0718] dark:text-[#F3EEE4]" />
          </div>
          <div className="text-xl font-bold text-[var(--text-main)] font-mono">{companyContractValue.toLocaleString()} ج.م</div>
          <div className="text-[10px] text-[var(--text-muted)]">إجمالي المبيعات المعتمدة</div>
        </div>

        {/* Total Collected */}
        <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
            <span>إجمالي المحصل الفعلي (Collected)</span>
            <ArrowDownLeft className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-xl font-bold text-emerald-600 font-mono">{companyCollected.toLocaleString()} ج.م</div>
          <div className="text-[10px] text-emerald-600 font-medium">سيولة دخلت الخزينة/البنك</div>
        </div>

        {/* Outstanding Receivables */}
        <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
            <span>المتبقي لدى العملاء (Receivables)</span>
            <Wallet className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-xl font-bold text-blue-600 font-mono">{companyOutstanding.toLocaleString()} ج.م</div>
          <div className="text-[10px] text-blue-600 font-medium">مستحقات مستخلصات صادرة</div>
        </div>

        {/* Actual Costs */}
        <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
            <span>التكاليف الفعلية (Actual Cost)</span>
            <ArrowUpRight className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-xl font-bold text-amber-600 font-mono">{companyActualCost.toLocaleString()} ج.م</div>
          <div className="text-[10px] text-amber-600 font-medium">مشتريات ومصروفات وصنايعية</div>
        </div>
      </div>

      {/* EXECUTIVE SECTIONS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT COLUMN (2 COLS): Project Progress & Pending Approvals */}
        <div className="lg:col-span-2 space-y-6">
          {/* Project Progress Table */}
          <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-[var(--text-main)]">نسب إنجاز وحالة المشاريع الحالية</h3>
                <p className="text-[11px] text-[var(--text-muted)] mt-0.5">ملخص الموقف التنفيذي والمالي لمشروعات الشركة</p>
              </div>
              <button
                onClick={() => onNavigate('/projects')}
                className="flex items-center gap-1 text-xs font-bold text-[#5A0718] dark:text-[#F3EEE4] hover:underline"
              >
                <span>جميع المشاريع</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)] font-semibold bg-[var(--bg-base)]">
                    <th className="py-2.5 px-3">المشروع</th>
                    <th className="py-2.5 px-3">العميل</th>
                    <th className="py-2.5 px-3">الإنجاز %</th>
                    <th className="py-2.5 px-3">قيمة العقد</th>
                    <th className="py-2.5 px-3">التكلفة الفعلية</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {projects.map((prj) => {
                    const fin = getProjectFinancials(prj.id);
                    return (
                      <tr
                        key={prj.id}
                        onClick={() => {
                          if (onSelectProjectDetails) {
                            onSelectProjectDetails(prj.id);
                          } else {
                            onNavigate('/projects');
                          }
                        }}
                        className="hover:bg-[var(--bg-surface-hover)] transition-colors cursor-pointer"
                      >
                        <td className="py-3 px-3 font-bold text-[var(--text-main)]">
                          <div>{prj.name}</div>
                          <div className="text-[10px] text-[var(--text-muted)] font-mono">{prj.code}</div>
                        </td>
                        <td className="py-3 px-3 text-[var(--text-muted)]">{prj.clientName}</td>
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-black/10 dark:bg-white/10 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-[#5A0718] dark:bg-[#F3EEE4] h-full rounded-full" style={{ width: `${prj.progress}%` }} />
                            </div>
                            <span className="font-mono text-[11px] font-bold text-[#5A0718] dark:text-[#F3EEE4]">{prj.progress}%</span>
                          </div>
                        </td>
                        <td className="py-3 px-3 font-mono font-bold">{fin.contractValue.toLocaleString()} ج.م</td>
                        <td className="py-3 px-3 font-mono font-bold text-amber-600">{fin.actualCost.toLocaleString()} ج.م</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pending Actions & Approvals Widget */}
          <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-600" />
                <h3 className="text-sm font-bold text-[var(--text-main)]">طلبات واعتمادات تنتظر موافقة الإدارة ({totalPendingApprovalsCount})</h3>
              </div>
              <span className="text-xs text-[var(--text-muted)] font-mono">اعتماد بنقرة واحدة</span>
            </div>

            {totalPendingApprovalsCount === 0 ? (
              <div className="text-center py-6 text-xs text-[var(--text-muted)]">
                لا توجد طلبات معلقة تنتظر الاعتماد الآن.
              </div>
            ) : (
              <div className="space-y-3">
                {/* Pending PRs */}
                {pendingPRs.map(pr => (
                  <div key={pr.id} className="p-3.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-[var(--text-main)]">طلب شراء: {pr.description}</div>
                      <div className="text-[10px] text-[var(--text-muted)] font-mono">المشروع: {pr.projectName} • المبلغ: {pr.estimatedAmount.toLocaleString()} ج.م</div>
                    </div>
                    <button
                      onClick={() => {
                        approvePurchaseRequest(pr.id);
                        onShowToast('تم اعتماد طلب الشراء بنجاح');
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors cursor-pointer"
                    >
                      اعتماد الطلب ✓
                    </button>
                  </div>
                ))}

                {/* Pending Expenses */}
                {pendingExpenses.map(exp => (
                  <div key={exp.id} className="p-3.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-[var(--text-main)]">طلب مصروف: {exp.description}</div>
                      <div className="text-[10px] text-[var(--text-muted)] font-mono">المشروع: {exp.projectName} • المبلغ: {exp.amount.toLocaleString()} ج.م</div>
                    </div>
                    <button
                      onClick={() => {
                        approveExpenseRequest(exp.id);
                        onShowToast('تم اعتماد إذن المصروف بنجاح');
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors cursor-pointer"
                    >
                      اعتماد المصروف ✓
                    </button>
                  </div>
                ))}

                {/* Pending Contractor Dues */}
                {pendingContractorDues.map(due => (
                  <div key={due.id} className="p-3.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-[var(--text-main)]">مستحق مقاول: {due.workerName} ({due.stageName || 'عام'})</div>
                      <div className="text-[10px] text-[var(--text-muted)] font-mono">المشروع: {due.projectName} • الصافي: {due.dueAmount.toLocaleString()} ج.م</div>
                    </div>
                    <button
                      onClick={() => {
                        approveContractorPayment(due.id);
                        onShowToast('تم اعتماد مستحق المقاول بنجاح');
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors cursor-pointer"
                    >
                      اعتماد المستحق ✓
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN (1 COL): Recent Activity & Open Issues */}
        <div className="space-y-6">
          {/* Open Issues Snapshot */}
          <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                <h3 className="text-sm font-bold text-[var(--text-main)]">المشاكل والعوائق المفتوحة ({openIssuesList.length})</h3>
              </div>
            </div>

            {openIssuesList.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)] text-center py-4">لا توجد عواؤق مسجلة بالمواقع.</p>
            ) : (
              <div className="space-y-3">
                {openIssuesList.slice(0, 4).map(iss => (
                  <div key={iss.id} className="p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-1 text-xs">
                    <div className="flex items-center justify-between font-bold">
                      <span className="text-[var(--text-main)] truncate max-w-[170px]">{iss.title}</span>
                      <span className="text-[10px] font-mono text-rose-600 bg-rose-500/10 px-2 py-0.5 rounded">{iss.priorityAr}</span>
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)]">المشروع: {iss.projectName}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent System Activity Feed */}
          <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#5A0718] dark:text-[#F3EEE4]" />
                <h3 className="text-sm font-bold text-[var(--text-main)]">سجل الأنشطة والأحداث الحديثة</h3>
              </div>
            </div>

            <div className="space-y-3">
              {activities.slice(0, 5).map(act => (
                <div key={act.id} className="p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-1 text-xs">
                  <div className="font-bold text-[var(--text-main)]">{act.user}</div>
                  <div className="text-[11px] text-[var(--text-muted)]">{act.action}</div>
                  <div className="text-[10px] font-mono text-right text-[var(--text-muted)]">{act.timestamp}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* QUICK ACTION MODALS */}
      <NewProjectModal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      <NewClientModal
        isOpen={isClientModalOpen}
        onClose={() => setIsClientModalOpen(false)}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />
    </div>
  );
};
