import React, { useState } from 'react';
import {
  Users,
  Search,
  Plus,
  Edit2,
  Trash2,
  Filter,
  Phone,
  Mail,
  Building2,
  UserCheck,
  Briefcase,
  CheckCircle2
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { Employee, WorkerType, RoutePath } from '../../types';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { EmployeeFormModal } from './EmployeeFormModal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { EmptyState } from '../../components/ui/EmptyState';

interface EmployeesPageProps {
  onNavigate: (route: RoutePath) => void;
  onShowToast: (title: string, message?: string) => void;
}

export const EmployeesPage: React.FC<EmployeesPageProps> = ({ onNavigate, onShowToast }) => {
  const { t, language } = useLanguage();
  const { employees, projects, deleteEmployee, unassignWorkerFromProject } = useApp();

  const [query, setQuery] = useState('');
  const [filterWorkerType, setFilterWorkerType] = useState<string>('ALL');

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [employeeToEdit, setEmployeeToEdit] = useState<Employee | null>(null);

  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(null);

  const filteredEmployees = employees.filter(e => {
    const matchesQuery =
      e.name.toLowerCase().includes(query.toLowerCase()) ||
      e.roleAr.toLowerCase().includes(query.toLowerCase()) ||
      e.phone.includes(query) ||
      (e.currentProjectName && e.currentProjectName.toLowerCase().includes(query.toLowerCase()));

    const matchesType = filterWorkerType === 'ALL' || e.workerType === filterWorkerType;

    return matchesQuery && matchesType;
  });

  const handleDeleteConfirm = () => {
    if (employeeToDelete) {
      deleteEmployee(employeeToDelete.id);
      onShowToast(
        language === 'ar' ? 'تم حذف سجل الكادر' : 'Worker profile deleted',
        language === 'ar' ? `تم إزالة ${employeeToDelete.name} من قاعدة البيانات` : `${employeeToDelete.nameEn} deleted`
      );
      setEmployeeToDelete(null);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#008B8B] dark:text-[#F3EEE4] tracking-tight flex items-center gap-2">
            <Users className="w-5 h-5 text-[#008B8B] dark:text-[#F3EEE4]" />
            <span>فريق العمل والكوادر الموقعية ({employees.length})</span>
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            دليل الكوادر الهندسية، الفنيين، الحرفيين، وعمال التنفيذ الميداني
          </p>
        </div>

        <button
          onClick={() => {
            setEmployeeToEdit(null);
            setIsFormModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs text-[#F3EEE4] bg-[#008B8B] hover:bg-[#0F766E] transition-all shadow-md active:scale-95 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>تسجيل كادر فني جديد</span>
        </button>
      </div>

      {/* Toolbar Filter and Search */}
      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="ابحث باسم الفني، الهاتف، أو التخصص..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg text-[var(--text-main)] focus:outline-none focus:border-[#008B8B]"
          />
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute right-3 rtl:right-3 ltr:left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
          <select
            value={filterWorkerType}
            onChange={(e) => setFilterWorkerType(e.target.value)}
            className="px-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
          >
            <option value="ALL">جميع الفئات</option>
            <option value="Site Engineer">مهندسين موقع</option>
            <option value="Technician">فنيين متخصصين</option>
            <option value="Craftsman">حرفيين ماهرين</option>
            <option value="Worker">عمال موقع</option>
          </select>
        </div>
      </div>

      {/* Employees Grid */}
      {filteredEmployees.length === 0 ? (
        <EmptyState
          title="لم يتم العثور على كوادر تنطبق عليها خيارات البحث"
          description="قم بتعديل البحث أو سجل فني/عامل جديد في المنظومة"
          actionLabel="تسجيل كادر جديد"
          onAction={() => {
            setEmployeeToEdit(null);
            setIsFormModalOpen(true);
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredEmployees.map((emp) => (
            <div
              key={emp.id}
              className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#008B8B]/40 shadow-xs transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start gap-3 mb-3">
                  <img
                    src={emp.avatar}
                    alt={emp.name}
                    className="w-12 h-12 rounded-xl object-cover border border-[#008B8B]/30 shrink-0"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-[var(--text-main)]">
                      {language === 'ar' ? emp.name : emp.nameEn}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] font-semibold mt-0.5">
                      {emp.roleAr}
                    </p>
                    <span className="inline-block text-[10px] font-bold text-[#008B8B] dark:text-[#F3EEE4] bg-[#008B8B]/10 px-2 py-0.5 rounded mt-1">
                      {emp.workerTypeAr}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-[var(--text-muted)] my-3 font-mono">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#008B8B] dark:text-[#F3EEE4]" />
                    <span>{emp.phone}</span>
                  </div>
                </div>

                {/* Assignment & Attendance Status */}
                <div className="p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--text-muted)] font-semibold">حالة العمل:</span>
                    {emp.status === 'Checked In' ? (
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>حاضر بالموقع 🟢</span>
                      </span>
                    ) : emp.status === 'Assigned' ? (
                      <span className="font-bold text-blue-600 dark:text-blue-400">مسند للمشروع</span>
                    ) : (
                      <span className="font-bold text-[var(--text-muted)]">متاح للعمل</span>
                    )}
                  </div>

                  {emp.currentProjectName && (
                    <div className="text-[11px] text-[var(--text-main)] flex items-center gap-1 truncate pt-1 border-t border-[var(--border-subtle)]">
                      <Building2 className="w-3.5 h-3.5 text-[#008B8B] dark:text-[#F3EEE4] shrink-0" />
                      <span className="truncate">{emp.currentProjectName}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-3 mt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
                {emp.currentProjectId ? (
                  <button
                    onClick={() => {
                      unassignWorkerFromProject(emp.id);
                      onShowToast(language === 'ar' ? 'تم إلغاء إسناد العامل' : 'Worker unassigned');
                    }}
                    className="text-[11px] font-bold text-amber-600 hover:underline"
                  >
                    إلغاء الإسناد
                  </button>
                ) : (
                  <span className="text-[11px] text-[var(--text-muted)]">جاهز للإسناد</span>
                )}

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      setEmployeeToEdit(emp);
                      setIsFormModalOpen(true);
                    }}
                    className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[#008B8B] hover:bg-[var(--bg-surface-hover)]"
                    title="تعديل"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setEmployeeToDelete(emp)}
                    className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-500/10"
                    title="حذف"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modals */}
      <EmployeeFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        employeeToEdit={employeeToEdit}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      <ConfirmDialog
        isOpen={!!employeeToDelete}
        onClose={() => setEmployeeToDelete(null)}
        onConfirm={handleDeleteConfirm}
        title="تأكيد حذف كادر"
        message={`هل أنت تأكد من رغبتك في حذف سجل العامل "${employeeToDelete?.name}" من المنظومة؟`}
        confirmLabel="حذف السجل"
        variant="danger"
      />
    </div>
  );
};
