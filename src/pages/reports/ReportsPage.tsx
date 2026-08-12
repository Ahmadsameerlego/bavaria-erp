import React, { useState } from 'react';
import {
  BarChart3,
  Search,
  Filter,
  Download,
  Building2,
  FileSpreadsheet,
  PieChart,
  Users,
  CalendarCheck,
  CheckCircle2
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { RoutePath } from '../../types';

interface ReportsPageProps {
  onNavigate: (route: RoutePath) => void;
  onShowToast: (title: string, message?: string) => void;
}

export const ReportsPage: React.FC<ReportsPageProps> = ({ onNavigate, onShowToast }) => {
  const { t, language } = useLanguage();
  const { projects, employees, attendance, getProjectFinancials } = useApp();

  const [activeReportTab, setActiveReportTab] = useState<'projects' | 'financials' | 'attendance'>('projects');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('ALL');
  const [query, setQuery] = useState('');

  const filteredProjects = projects.filter(p => {
    const matchesProj = selectedProjectId === 'ALL' || p.id === selectedProjectId;
    const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase()) || p.clientName.toLowerCase().includes(query.toLowerCase());
    return matchesProj && matchesQuery;
  });

  const filteredAttendance = attendance.filter(a => {
    const matchesProj = selectedProjectId === 'ALL' || a.projectId === selectedProjectId;
    const matchesQuery = a.employeeName.toLowerCase().includes(query.toLowerCase()) || (a.projectName || '').toLowerCase().includes(query.toLowerCase());
    return matchesProj && matchesQuery;
  });

  // Export CSV Handler
  const handleExportCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,\uFEFF';

    if (activeReportTab === 'projects') {
      csvContent += 'كود المشروع,اسم المشروع,العميل,الحالة,نسبة الإنجاز %,قيمة العقد (ج.م),التكلفة الفعلية (ج.م)\n';
      filteredProjects.forEach(p => {
        const fin = getProjectFinancials(p.id);
        csvContent += `"${p.code}","${p.name}","${p.clientName}","${p.statusAr}","${p.progress}%","${p.contractValue}","${fin.actualCost}"\n`;
      });
    } else if (activeReportTab === 'financials') {
      csvContent += 'كود المشروع,المشروع,قيمة العقد (ج.م),المحصل (ج.م),المتبقي لدى العميل (ج.م),التكلفة الفعلية (ج.م),الالتزامات (ج.م)\n';
      filteredProjects.forEach(p => {
        const fin = getProjectFinancials(p.id);
        csvContent += `"${p.code}","${p.name}","${fin.contractValue}","${fin.collectedAmount}","${fin.outstandingReceivables}","${fin.actualCost}","${fin.committedCost}"\n`;
      });
    } else {
      csvContent += 'اسم الموظف,الوظيفة,المشروع,التاريخ,حضور,انصراف,الموقع\n';
      filteredAttendance.forEach(a => {
        csvContent += `"${a.employeeName}","${a.employeeRole}","${a.projectName}","${a.date}","${a.checkInTime}","${a.checkOutTime || 'حاضر'}","${a.location}"\n`;
      });
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `report_${activeReportTab}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    onShowToast(
      language === 'ar' ? 'تم تصدير التقرير وتحميل ملف CSV بنجاح!' : 'Report CSV exported successfully!'
    );
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#008B8B] dark:text-[#F3EEE4] tracking-tight flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#008B8B] dark:text-[#F3EEE4]" />
            <span>التقارير الإدارية والملخصات التشغيلية (Executive Reports)</span>
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            تقارير شاملة عن كفاءة المشاريع، الموقف المالي والتوريدات، وحضور الكوادر الميدانية
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-md cursor-pointer shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>تصدير التقرير (Export CSV)</span>
        </button>
      </div>

      {/* Report Tabs & Filter Toolbar */}
      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col md:flex-row items-center justify-between gap-4 shadow-xs">
        {/* Report Tab Switcher */}
        <div className="flex items-center gap-1 bg-[var(--bg-base)] p-1 rounded-xl border border-[var(--border-subtle)] w-full md:w-auto">
          <button
            onClick={() => setActiveReportTab('projects')}
            className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeReportTab === 'projects'
                ? 'bg-[#008B8B] text-[#F3EEE4] shadow-xs'
                : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>تقرير المشاريع</span>
          </button>

          <button
            onClick={() => setActiveReportTab('financials')}
            className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeReportTab === 'financials'
                ? 'bg-[#008B8B] text-[#F3EEE4] shadow-xs'
                : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
            }`}
          >
            <PieChart className="w-4 h-4" />
            <span>التقرير المالي</span>
          </button>

          <button
            onClick={() => setActiveReportTab('attendance')}
            className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeReportTab === 'attendance'
                ? 'bg-[#008B8B] text-[#F3EEE4] shadow-xs'
                : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
            }`}
          >
            <CalendarCheck className="w-4 h-4" />
            <span>حضور الكوادر</span>
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
            <select
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              className="w-full sm:w-56 px-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg font-semibold focus:outline-none focus:border-[#008B8B]"
            >
              <option value="ALL">جميع المشاريع</option>
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div className="relative w-full sm:w-52">
            <input
              type="text"
              placeholder="البحث بالتقرير..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg text-[var(--text-main)] focus:outline-none focus:border-[#008B8B]"
            />
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute right-3 rtl:right-3 ltr:left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* REPORT CONTENT TABLES */}
      {/* 1. Projects Report */}
      {activeReportTab === 'projects' && (
        <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-muted)] font-semibold">
                  <th className="py-3 px-4">كود المشروع</th>
                  <th className="py-3 px-4">اسم المشروع والعميل</th>
                  <th className="py-3 px-4">الحالة التنفيذية</th>
                  <th className="py-3 px-4">نسبة الإنجاز %</th>
                  <th className="py-3 px-4">قيمة العقد</th>
                  <th className="py-3 px-4">التكلفة الفعلية</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {filteredProjects.map(p => {
                  const fin = getProjectFinancials(p.id);
                  return (
                    <tr key={p.id} className="hover:bg-[var(--bg-surface-hover)]">
                      <td className="py-3.5 px-4 font-mono font-bold text-[#008B8B] dark:text-[#F3EEE4]">{p.code}</td>
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-[var(--text-main)]">{p.name}</div>
                        <div className="text-[10px] text-[var(--text-muted)]">{p.clientName}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600">
                          {p.statusAr}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-emerald-600">{p.progress}%</td>
                      <td className="py-3.5 px-4 font-mono font-bold">{p.contractValue.toLocaleString()} ج.م</td>
                      <td className="py-3.5 px-4 font-mono text-emerald-600 font-bold">{fin.actualCost.toLocaleString()} ج.م</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. Financial Report */}
      {activeReportTab === 'financials' && (
        <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-muted)] font-semibold">
                  <th className="py-3 px-4">المشروع المعماري</th>
                  <th className="py-3 px-4">قيمة العقد</th>
                  <th className="py-3 px-4">المحصل من العميل</th>
                  <th className="py-3 px-4">المتبقي لدى العميل</th>
                  <th className="py-3 px-4">التكلفة الفعلية</th>
                  <th className="py-3 px-4">الالتزامات (Committed)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {filteredProjects.map(p => {
                  const fin = getProjectFinancials(p.id);
                  return (
                    <tr key={p.id} className="hover:bg-[var(--bg-surface-hover)]">
                      <td className="py-3.5 px-4 font-bold text-[var(--text-main)]">
                        <div>{p.name}</div>
                        <div className="text-[10px] text-[var(--text-muted)] font-mono">{p.code}</div>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold">{fin.contractValue.toLocaleString()} ج.م</td>
                      <td className="py-3.5 px-4 font-mono font-bold text-emerald-600">{fin.collectedAmount.toLocaleString()} ج.م</td>
                      <td className="py-3.5 px-4 font-mono font-bold text-blue-600">{fin.outstandingReceivables.toLocaleString()} ج.م</td>
                      <td className="py-3.5 px-4 font-mono font-bold text-amber-600">{fin.actualCost.toLocaleString()} ج.م</td>
                      <td className="py-3.5 px-4 font-mono text-[#008B8B] dark:text-[#F3EEE4]">{fin.committedCost.toLocaleString()} ج.م</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. Attendance Report */}
      {activeReportTab === 'attendance' && (
        <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-muted)] font-semibold">
                  <th className="py-3 px-4">الموظف / الكادر</th>
                  <th className="py-3 px-4">الوظيفة</th>
                  <th className="py-3 px-4">المشروع</th>
                  <th className="py-3 px-4">التاريخ</th>
                  <th className="py-3 px-4">وقت الحضور</th>
                  <th className="py-3 px-4">وقت الانصراف</th>
                  <th className="py-3 px-4">الموقع الجغرافي</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {filteredAttendance.map(a => (
                  <tr key={a.id} className="hover:bg-[var(--bg-surface-hover)]">
                    <td className="py-3.5 px-4 font-bold text-[var(--text-main)]">{a.employeeName}</td>
                    <td className="py-3.5 px-4 text-[var(--text-muted)]">{a.employeeRole}</td>
                    <td className="py-3.5 px-4 font-semibold">{a.projectName}</td>
                    <td className="py-3.5 px-4 font-mono">{a.date}</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-emerald-600">{a.checkInTime}</td>
                    <td className="py-3.5 px-4 font-mono">{a.checkOutTime || 'حاضر بالموقع'}</td>
                    <td className="py-3.5 px-4 text-[10px] text-[var(--text-muted)]">{a.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
