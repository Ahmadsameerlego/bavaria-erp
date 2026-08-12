import React, { useState } from 'react';
import {
  MapPin,
  Search,
  UserCheck,
  LogOut,
  ShieldCheck,
  Clock,
  Building2,
  Filter,
  Navigation,
  Calendar,
  Layers
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { AttendanceRecord, RoutePath } from '../../types';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { CheckInModal } from '../../components/quickActions/CheckInModal';
import { EmptyState } from '../../components/ui/EmptyState';

interface AttendancePageProps {
  onNavigate: (route: RoutePath) => void;
  onShowToast: (title: string, message?: string) => void;
}

export const AttendancePage: React.FC<AttendancePageProps> = ({ onNavigate, onShowToast }) => {
  const { t, language } = useLanguage();
  const { attendance, projects, checkOutWorker } = useApp();

  const [activeTab, setActiveTab] = useState<'site' | 'office'>('site');
  const [query, setQuery] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('ALL');
  const [isCheckInOpen, setIsCheckInOpen] = useState(false);

  const siteAttendance = attendance.filter(att => {
    const matchesQuery =
      att.employeeName.toLowerCase().includes(query.toLowerCase()) ||
      (att.projectName && att.projectName.toLowerCase().includes(query.toLowerCase())) ||
      att.location.toLowerCase().includes(query.toLowerCase());

    const matchesProject = selectedProjectId === 'ALL' || att.projectId === selectedProjectId;

    return matchesQuery && matchesProject && att.type === 'Site';
  });

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#008B8B] dark:text-[#F3EEE4] tracking-tight flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-[#008B8B] dark:text-[#F3EEE4]" />
            <span>سجل الحضور والانصراف والبصمة الجغرافية</span>
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            إثبات حضور الفنيين والعمال بمواقع المشاريع بالبصمة الجغرافية المحمية
          </p>
        </div>

        <button
          onClick={() => setIsCheckInOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-md active:scale-95 cursor-pointer shrink-0"
        >
          <MapPin className="w-4 h-4" />
          <span>إثبات حضور بالموقع (Check-in)</span>
        </button>
      </div>

      {/* Tabs Switcher: Site Attendance vs Office Attendance */}
      <div className="flex border-b border-[var(--border-subtle)] gap-2">
        <button
          onClick={() => setActiveTab('site')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
            activeTab === 'site'
              ? 'bg-[#008B8B] text-[#F3EEE4]'
              : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>حضور المواقع والمشاريع (Site Attendance)</span>
        </button>

        <button
          onClick={() => setActiveTab('office')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
            activeTab === 'office'
              ? 'bg-[#008B8B] text-[#F3EEE4]'
              : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>حضور المقر الرئيسي (Office Attendance)</span>
        </button>
      </div>

      {activeTab === 'site' ? (
        <>
          {/* Toolbar Search & Project Filter */}
          <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full sm:w-80">
              <input
                type="text"
                placeholder="ابحث باسم العامل، المشروع، أو الموقع..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg text-[var(--text-main)] focus:outline-none focus:border-[#008B8B]"
              />
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute right-3 rtl:right-3 ltr:left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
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
            </div>
          </div>

          {/* Site Attendance List */}
          {siteAttendance.length === 0 ? (
            <EmptyState
              title="لا توجد سجلات حضور بالبصمة الجغرافية لهذا اليوم"
              description="قم بإثبات حضور العاملين بموقع المشروع"
              actionLabel="إثبات حضور بالموقع"
              onAction={() => setIsCheckInOpen(true)}
            />
          ) : (
            <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-muted)] font-semibold">
                      <th className="py-3 px-4">الكادر / العامل</th>
                      <th className="py-3 px-4">المشروع والموقع</th>
                      <th className="py-3 px-4">البصمة الجغرافية (GPS)</th>
                      <th className="py-3 px-4">وقت الحضور</th>
                      <th className="py-3 px-4">وقت الانصراف</th>
                      <th className="py-3 px-4">الحالة</th>
                      <th className="py-3 px-4">الإجراء</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    {siteAttendance.map((rec) => (
                      <tr key={rec.id} className="hover:bg-[var(--bg-surface-hover)] transition-colors">
                        <td className="py-3.5 px-4 font-bold text-[var(--text-main)]">
                          <div className="flex items-center gap-3">
                            <img src={rec.employeeAvatar} alt={rec.employeeName} className="w-8 h-8 rounded-lg object-cover border border-[#008B8B]/20" />
                            <div>
                              <div className="text-xs font-bold text-[var(--text-main)]">{rec.employeeName}</div>
                              <div className="text-[10px] text-[var(--text-muted)]">{rec.employeeRole}</div>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-[var(--text-main)]">{rec.projectName}</div>
                          <div className="text-[10px] text-[var(--text-muted)] flex items-center gap-1 font-mono mt-0.5">
                            <MapPin className="w-3 h-3 text-[#008B8B] dark:text-[#F3EEE4]" />
                            <span>{rec.location}</span>
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold font-mono">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>Verified ({rec.coordinates})</span>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                          {rec.checkInTime}
                        </td>

                        <td className="py-3.5 px-4 font-mono text-[var(--text-muted)]">
                          {rec.checkOutTime || 'قيد العمل بالموقع...'}
                        </td>

                        <td className="py-3.5 px-4">
                          <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            rec.status === 'Checked Out'
                              ? 'bg-gray-500/10 text-[var(--text-muted)]'
                              : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                          }`}>
                            {rec.statusAr}
                          </span>
                        </td>

                        <td className="py-3.5 px-4">
                          {rec.status !== 'Checked Out' ? (
                            <button
                              onClick={() => {
                                checkOutWorker(rec.id);
                                onShowToast(language === 'ar' ? 'تم إثبات انصراف العامل' : 'Worker checked out');
                              }}
                              className="px-3 py-1.5 rounded-lg text-xs font-bold text-rose-600 bg-rose-500/10 hover:bg-rose-500/20 transition-colors cursor-pointer flex items-center gap-1"
                            >
                              <LogOut className="w-3.5 h-3.5" />
                              <span>انصراف</span>
                            </button>
                          ) : (
                            <span className="text-[11px] text-[var(--text-muted)]">منصرف</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      ) : (
        /* Office Attendance Tab Mock View */
        <div className="p-8 bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] text-center space-y-3">
          <Building2 className="w-12 h-12 text-[#008B8B] dark:text-[#F3EEE4] mx-auto opacity-70" />
          <h3 className="text-base font-bold text-[var(--text-main)]">سجل حضور المقر الرئيسي والقطاع الإداري</h3>
          <p className="text-xs text-[var(--text-muted)] max-w-md mx-auto leading-relaxed">
            حضور المهندسين والمصممين بمقر الشركة الرئيسي بالمعادي. البصمة الجغرافية الرئيسية موقعية بالمشاريع في Sprint 2.
          </p>
        </div>
      )}

      {/* Check In Modal */}
      <CheckInModal
        isOpen={isCheckInOpen}
        onClose={() => setIsCheckInOpen(false)}
        projectId={projects[0]?.id || 'prj-1'}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />
    </div>
  );
};
