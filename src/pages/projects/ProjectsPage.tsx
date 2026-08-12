import React, { useState } from 'react';
import {
  Building2,
  Search,
  Plus,
  Edit2,
  Trash2,
  Archive,
  ExternalLink,
  Filter,
  UserCheck,
  MapPin,
  Calendar,
  Layers
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { Project, ProjectStatus, RoutePath } from '../../types';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { ProjectFormModal } from './ProjectFormModal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { EmptyState } from '../../components/ui/EmptyState';

interface ProjectsPageProps {
  onNavigate: (route: RoutePath) => void;
  onShowToast: (title: string, message?: string) => void;
  onSelectProjectDetails: (projectId: string) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onNavigate,
  onShowToast,
  onSelectProjectDetails
}) => {
  const { t, language } = useLanguage();
  const { projects, deleteProject, archiveProject } = useApp();

  const [query, setQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [projectToEdit, setProjectToEdit] = useState<Project | null>(null);

  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
  const [projectToArchive, setProjectToArchive] = useState<Project | null>(null);

  const filteredProjects = projects.filter(p => {
    const matchesQuery =
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.code.toLowerCase().includes(query.toLowerCase()) ||
      p.clientName.toLowerCase().includes(query.toLowerCase()) ||
      p.location.toLowerCase().includes(query.toLowerCase());

    const matchesStatus = filterStatus === 'ALL' || p.status === filterStatus;

    return matchesQuery && matchesStatus;
  });

  const handleDeleteConfirm = () => {
    if (projectToDelete) {
      deleteProject(projectToDelete.id);
      onShowToast(
        language === 'ar' ? 'تم حذف المشروع' : 'Project deleted',
        language === 'ar' ? `تم إزالة ${projectToDelete.name} بنجاح` : `${projectToDelete.nameEn} deleted`
      );
      setProjectToDelete(null);
    }
  };

  const handleArchiveConfirm = () => {
    if (projectToArchive) {
      archiveProject(projectToArchive.id);
      onShowToast(
        language === 'ar' ? 'تم أرشفة المشروع' : 'Project archived',
        language === 'ar' ? `تم نقل ${projectToArchive.name} للأرشيف` : `${projectToArchive.nameEn} archived`
      );
      setProjectToArchive(null);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#008B8B] dark:text-[#F3EEE4] tracking-tight flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#008B8B] dark:text-[#F3EEE4]" />
            <span>المشاريع الهندسية والمعمارية ({projects.length})</span>
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            متابعة ومراقبة سجلات المشاريع، المراحل، ونسب الإنجاز الفردية
          </p>
        </div>

        <button
          onClick={() => {
            setProjectToEdit(null);
            setIsFormModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs text-[#F3EEE4] bg-[#008B8B] hover:bg-[#0F766E] transition-all shadow-md active:scale-95 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t('newProject')}</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="ابحث باسم المشروع، الكود، العميل، أو الموقع..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg text-[var(--text-main)] focus:outline-none focus:border-[#008B8B]"
          />
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute right-3 rtl:right-3 ltr:left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
          >
            <option value="ALL">جميع الحالات</option>
            <option value="Planning">Planning (قيد التخطيط)</option>
            <option value="Design">Design (قيد التصميم)</option>
            <option value="In Progress">In Progress (قيد التنفيذ)</option>
            <option value="On Hold">On Hold (معلق مؤقتاً)</option>
            <option value="Completed">Completed (مكتمل ومسلم)</option>
            <option value="Cancelled">Cancelled (ملغى)</option>
          </select>
        </div>
      </div>

      {/* Projects List Grid */}
      {filteredProjects.length === 0 ? (
        <EmptyState
          title="لم يتم العثور على مشاريع"
          description="جرّب تعديل خيارات البحث أو قم بإضافة مشروع جديد"
          actionLabel={t('newProject')}
          onAction={() => {
            setProjectToEdit(null);
            setIsFormModalOpen(true);
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((prj) => (
            <div
              key={prj.id}
              className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#008B8B]/40 shadow-xs transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header Badge & Code */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs font-bold text-[var(--text-muted)]">{prj.code}</span>
                  <StatusBadge status={language === 'ar' ? prj.statusAr : prj.status} variant="project" size="sm" />
                </div>

                {/* Project Name & Category */}
                <h3
                  onClick={() => onSelectProjectDetails(prj.id)}
                  className="text-base font-bold text-[var(--text-main)] hover:text-[#008B8B] transition-colors cursor-pointer line-clamp-1"
                >
                  {language === 'ar' ? prj.name : prj.nameEn}
                </h3>

                <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)] mt-1">
                  <span>{prj.categoryAr}</span>
                  <span>•</span>
                  <span>{prj.location}</span>
                </div>

                {/* Client Info */}
                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mt-3">
                  <UserCheck className="w-3.5 h-3.5 text-[#008B8B] dark:text-[#F3EEE4]" />
                  <span className="truncate">{language === 'ar' ? prj.clientName : prj.clientNameEn}</span>
                </div>

                {/* Contract Value & Progress */}
                <div className="my-4 p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[var(--text-muted)]">قيمة العقد:</span>
                    <span className="font-mono text-[var(--text-main)]">{prj.contractValue.toLocaleString()} ج.م</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[var(--text-muted)]">نسبة الإنجاز:</span>
                    <span className="font-mono text-[#008B8B] dark:text-[#F3EEE4]">{prj.progress}%</span>
                  </div>
                  <div className="w-full bg-black/10 dark:bg-white/10 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#008B8B] dark:bg-[#F3EEE4] h-full rounded-full" style={{ width: `${prj.progress}%` }} />
                  </div>
                </div>
              </div>

              {/* Footer Actions & Team */}
              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
                {/* Team Avatars */}
                <div className="flex -space-x-1.5 rtl:space-x-reverse">
                  {prj.assignedTeam.slice(0, 3).map((tm, idx) => (
                    <img
                      key={idx}
                      src={tm.avatar}
                      alt={tm.name}
                      title={`${tm.name} (${tm.roleAr})`}
                      className="w-7 h-7 rounded-full object-cover border-2 border-[var(--bg-surface)]"
                    />
                  ))}
                  {prj.assignedTeam.length > 3 && (
                    <div className="w-7 h-7 rounded-full bg-[#008B8B] text-[#F3EEE4] text-[10px] font-bold flex items-center justify-center border-2 border-[var(--bg-surface)]">
                      +{prj.assignedTeam.length - 3}
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onSelectProjectDetails(prj.id)}
                    className="p-1.5 rounded-lg text-[#008B8B] dark:text-[#F3EEE4] bg-[#008B8B]/10 hover:bg-[#008B8B]/20 transition-colors"
                    title="فتح تفاصيل المشروع"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setProjectToEdit(prj);
                      setIsFormModalOpen(true);
                    }}
                    className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[#008B8B] hover:bg-[var(--bg-surface-hover)]"
                    title="تعديل"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setProjectToArchive(prj)}
                    className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-amber-600 hover:bg-amber-500/10"
                    title="أرشفة"
                  >
                    <Archive className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setProjectToDelete(prj)}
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
      <ProjectFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        projectToEdit={projectToEdit}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      <ConfirmDialog
        isOpen={!!projectToArchive}
        onClose={() => setProjectToArchive(null)}
        onConfirm={handleArchiveConfirm}
        title="تأكيد أرشفة المشروع"
        message={`هل أنت تأكد من نقل المشروع "${projectToArchive?.name}" إلى الأرشيف؟`}
        confirmLabel="أرشفة"
        variant="info"
      />

      <ConfirmDialog
        isOpen={!!projectToDelete}
        onClose={() => setProjectToDelete(null)}
        onConfirm={handleDeleteConfirm}
        title="تأكيد حذف المشروع"
        message={`هل أنت تأكد من رغبتك في حذف المشروع "${projectToDelete?.name}" بجميع مراحله وتصاميمه؟`}
        confirmLabel="حذف المشروع"
        variant="danger"
      />
    </div>
  );
};
