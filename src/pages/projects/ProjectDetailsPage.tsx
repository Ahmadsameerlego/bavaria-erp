import React, { useState } from 'react';
import {
  Building2,
  Calendar,
  DollarSign,
  UserCheck,
  Users,
  PenTool,
  FileText,
  Plus,
  Edit2,
  Trash2,
  Eye,
  CheckCircle2,
  Layers,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  FilePlus,
  UserPlus,
  Check,
  X,
  Upload,
  ExternalLink,
  MapPin,
  Camera,
  AlertTriangle,
  ClipboardList,
  Clock,
  LogOut,
  CheckSquare,
  Wrench,
  Activity as ActivityIcon,
  PieChart
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import {
  Project,
  ProjectStage,
  ProjectTeamMember,
  DesignTask,
  DesignFile,
  Employee,
  SiteUpdate,
  ProjectIssue,
  SitePhoto,
  RoutePath
} from '../../types';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { ProjectFormModal } from './ProjectFormModal';
import { CheckInModal } from '../../components/quickActions/CheckInModal';
import { SiteUpdateModal } from './SiteUpdateModal';
import { ProjectIssueModal } from './ProjectIssueModal';
import { SitePhotoModal } from './SitePhotoModal';

interface ProjectDetailsPageProps {
  projectId: string;
  onNavigate: (route: RoutePath) => void;
  onShowToast: (title: string, message?: string) => void;
  onOpenPortalWithClient?: (clientId: string) => void;
}

export const ProjectDetailsPage: React.FC<ProjectDetailsPageProps> = ({
  projectId,
  onNavigate,
  onShowToast,
  onOpenPortalWithClient
}) => {
  const { t, language, dir } = useLanguage();
  const {
    projects,
    stages,
    designTasks,
    designFiles,
    engineers,
    designers,
    employees,
    attendance,
    siteUpdates,
    workActivities,
    sitePhotos,
    projectIssues,
    updateProject,
    addStage,
    updateStage,
    deleteStage,
    assignTeamMember,
    removeTeamMember,
    addDesignTask,
    updateDesignTask,
    deleteDesignTask,
    addDesignFile,
    updateDesignFile,
    deleteDesignFile,
    setCurrentVersion,
    setApprovedVersion,
    assignWorkerToProject,
    unassignWorkerFromProject,
    checkOutWorker,
    deleteSiteUpdate,
    deleteSitePhoto,
    deleteProjectIssue,
    resolveProjectIssue,
    getProjectFinancials
  } = useApp();

  const project = projects.find(p => p.id === projectId) || projects[0];

  const [activeTab, setActiveTab] = useState<
    | 'overview'
    | 'stages'
    | 'workforce'
    | 'attendance'
    | 'site_updates'
    | 'photos'
    | 'issues'
    | 'team'
    | 'design'
    | 'files'
  >('overview');

  // Modals state
  const [isEditProjectOpen, setIsEditProjectOpen] = useState(false);
  const [isAddStageOpen, setIsAddStageOpen] = useState(false);
  const [editingStage, setEditingStage] = useState<ProjectStage | null>(null);
  const [stageToDelete, setStageToDelete] = useState<ProjectStage | null>(null);

  const [isAssignTeamOpen, setIsAssignTeamOpen] = useState(false);
  const [isAssignWorkerModalOpen, setIsAssignWorkerModalOpen] = useState(false);

  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<DesignTask | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<DesignTask | null>(null);

  const [isAddFileOpen, setIsAddFileOpen] = useState(false);
  const [selectedTaskForNewVersion, setSelectedTaskForNewVersion] = useState<DesignTask | null>(null);
  const [previewFile, setPreviewFile] = useState<DesignFile | null>(null);
  const [fileToDelete, setFileToDelete] = useState<DesignFile | null>(null);

  // SPRINT 2 MODALS
  const [isCheckInOpen, setIsCheckInOpen] = useState(false);

  const [isSiteUpdateModalOpen, setIsSiteUpdateModalOpen] = useState(false);
  const [updateToEdit, setUpdateToEdit] = useState<SiteUpdate | null>(null);
  const [updateToDelete, setUpdateToDelete] = useState<SiteUpdate | null>(null);

  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [issueToEdit, setIssueToEdit] = useState<ProjectIssue | null>(null);
  const [issueToDelete, setIssueToDelete] = useState<ProjectIssue | null>(null);

  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [previewPhotoUrl, setPreviewPhotoUrl] = useState<string | null>(null);
  const [photoToDelete, setPhotoToDelete] = useState<SitePhoto | null>(null);

  // Form states
  const [stageForm, setStageForm] = useState({
    name: '',
    nameEn: '',
    status: 'In Progress' as ProjectStage['status'],
    statusAr: 'قيد التنفيذ',
    progress: 50,
    startDate: '',
    expectedEndDate: ''
  });

  const [taskForm, setTaskForm] = useState({
    name: '',
    assignedDesignerId: designers[0]?.id || '',
    dueDate: '',
    priority: 'High' as DesignTask['priority'],
    status: 'In Progress' as DesignTask['status'],
    statusAr: 'قيد التنفيذ',
    progress: 50,
    description: ''
  });

  const [fileForm, setFileForm] = useState({
    taskId: '',
    name: '',
    version: 'V1',
    fileType: '3D Render' as DesignFile['fileType'],
    url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800',
    isCurrent: true,
    isApproved: false,
    notes: ''
  });

  if (!project) {
    return (
      <div className="p-12 text-center text-xs text-[var(--text-muted)]">
        لم يتم العثور على سجل المشروع المطلوب.
      </div>
    );
  }

  // Filtered data for this project
  const projectStages = stages.filter(s => s.projectId === project.id);
  const projectDesignTasks = designTasks.filter(t => t.projectId === project.id);
  const projectDesignFiles = designFiles.filter(f => f.projectId === project.id);

  const projectWorkforce = employees.filter(
    e => e.currentProjectId === project.id || (e.status === 'Checked In' && attendance.some(a => a.projectId === project.id && a.employeeId === e.id))
  );

  const projectAttendance = attendance.filter(a => a.projectId === project.id);
  const projectTodayAttendance = projectAttendance.filter(a => a.date === new Date().toISOString().split('T')[0]);

  const projectSiteUpdates = siteUpdates.filter(u => u.projectId === project.id);
  const latestSiteUpdate = projectSiteUpdates[0] || null;

  const projectSitePhotos = sitePhotos.filter(p => p.projectId === project.id);
  const projectIssuesList = projectIssues.filter(i => i.projectId === project.id);
  const openIssuesCount = projectIssuesList.filter(i => i.status !== 'Resolved').length;

  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  // HANDLERS FOR STAGES
  const handleSaveStage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stageForm.name) return;

    const statusArMap: Record<ProjectStage['status'], string> = {
      'Not Started': 'لم تبدأ بعد',
      'In Progress': 'قيد التنفيذ',
      'Completed': 'مكتملة',
      'On Hold': 'معلقة'
    };

    if (editingStage) {
      updateStage({
        ...editingStage,
        ...stageForm,
        statusAr: statusArMap[stageForm.status]
      });
      onShowToast(language === 'ar' ? 'تم تحديث مرحلة المشروع والتناسب الكلي تلقائياً' : 'Stage updated');
      setEditingStage(null);
    } else {
      addStage({
        projectId: project.id,
        ...stageForm,
        statusAr: statusArMap[stageForm.status]
      });
      onShowToast(language === 'ar' ? 'تمت إضافة مرحلة جديدة وتحديث نسبة الإنجاز' : 'New stage added');
      setIsAddStageOpen(false);
    }
  };

  const handleSaveTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskForm.name) return;

    const priorityArMap: Record<DesignTask['priority'], string> = {
      'High': 'عالية',
      'Medium': 'متوسطة',
      'Low': 'منخفضة'
    };

    const statusArMap: Record<DesignTask['status'], string> = {
      'To Do': 'قيد الانتظار',
      'In Progress': 'قيد التنفيذ',
      'Review': 'قيد مراجعة المهندس',
      'Approved': 'معتمدة من المالك',
      'Completed': 'مكتملة'
    };

    if (editingTask) {
      updateDesignTask({
        ...editingTask,
        ...taskForm,
        priorityAr: priorityArMap[taskForm.priority],
        statusAr: statusArMap[taskForm.status]
      });
      onShowToast(language === 'ar' ? 'تم تحديث المهمة التصميمية' : 'Design task updated');
      setEditingTask(null);
    } else {
      addDesignTask({
        projectId: project.id,
        projectName: project.name,
        name: taskForm.name,
        nameEn: taskForm.name,
        assignedDesignerId: taskForm.assignedDesignerId,
        dueDate: taskForm.dueDate || project.expectedCompletion,
        priority: taskForm.priority,
        priorityAr: priorityArMap[taskForm.priority],
        status: taskForm.status,
        statusAr: statusArMap[taskForm.status],
        description: taskForm.description
      });
      onShowToast(language === 'ar' ? 'تمت إضافة مهمة تصميمية جديدة' : 'New design task added');
      setIsAddTaskOpen(false);
    }
  };

  const handleSaveFile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileForm.name || !fileForm.taskId) return;

    const typeArMap: Record<DesignFile['fileType'], string> = {
      '3D Render': 'رندر 3D ثلاثي الأبعاد',
      'CAD Drawing': 'مخطط زفيلي CAD',
      'Specification': 'كراسة المواصفات والخامات',
      'Moodboard': 'لوحة الإلهام والمفاهيم'
    };

    addDesignFile({
      taskId: fileForm.taskId,
      projectId: project.id,
      name: fileForm.name,
      version: fileForm.version,
      fileType: fileForm.fileType,
      fileTypeAr: typeArMap[fileForm.fileType],
      url: fileForm.url,
      previewImage: fileForm.url,
      isCurrent: fileForm.isCurrent,
      isApproved: fileForm.isApproved,
      notes: fileForm.notes
    });

    onShowToast(language === 'ar' ? `تم رفع ملف وإصدار جديد (${fileForm.version})` : 'Design file version added');
    setIsAddFileOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Top Back Navigation & Portal Trigger */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => onNavigate('/projects')}
          className="inline-flex items-center gap-2 text-xs font-bold text-[#5A0718] dark:text-[#F3EEE4] hover:underline cursor-pointer"
        >
          <ArrowIcon className="w-4 h-4" />
          <span>العودة لقائمة المشاريع والمعارض</span>
        </button>

        {onOpenPortalWithClient && (
          <button
            onClick={() => onOpenPortalWithClient(project.clientId)}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold text-[#5A0718] dark:text-[#F3EEE4] bg-[#5A0718]/10 hover:bg-[#5A0718]/20 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>معاينة منظور العميل (Client Portal View)</span>
          </button>
        )}
      </div>

      {/* Main Project Overview Header Card */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-lg text-right relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={language === 'ar' ? project.statusAr : project.status} variant="project" />
              <span className="font-mono text-xs text-[var(--text-muted)] font-bold">{project.code}</span>
              <span className="text-xs text-[var(--text-muted)]">•</span>
              <span className="text-xs text-[var(--text-muted)] font-semibold">{project.categoryAr}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#5A0718] dark:text-[#F3EEE4] tracking-tight">
              {language === 'ar' ? project.name : project.nameEn}
            </h1>

            <p className="text-xs sm:text-sm text-[var(--text-muted)] flex items-center gap-2 pt-1">
              <UserCheck className="w-4 h-4 text-[#5A0718] dark:text-[#F3EEE4]" />
              <span>العميل: <strong className="text-[var(--text-main)]">{language === 'ar' ? project.clientName : project.clientNameEn}</strong></span>
              <span className="font-mono text-xs text-[var(--text-muted)]">({project.location})</span>
            </p>
          </div>

          {/* Quick Actions and Edit Project Trigger */}
          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsCheckInOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors shadow-xs cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>إثبات حضور بالموقع</span>
              </button>

              <button
                onClick={() => setIsEditProjectOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-main)] hover:bg-[var(--bg-surface-hover)] transition-colors cursor-pointer"
              >
                <Edit2 className="w-3.5 h-3.5 text-[#5A0718] dark:text-[#F3EEE4]" />
                <span>تعديل السجل</span>
              </button>
            </div>

            {/* Overall Progress Gauge */}
            <div className="w-full sm:w-64 p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              <div className="flex items-center justify-between text-xs font-bold text-[var(--text-main)] mb-1.5">
                <span>نسبة الإنجاز المحسوبة:</span>
                <span className="font-mono text-[#5A0718] dark:text-[#F3EEE4]">{project.progress}%</span>
              </div>
              <div className="w-full bg-black/10 dark:bg-white/10 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#5A0718] dark:bg-[#F3EEE4] h-full rounded-full transition-all duration-700"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Financial & Timeline Metrics Banner */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-[var(--border-subtle)] text-xs">
          <div>
            <span className="text-[var(--text-muted)] block mb-1">قيمة العقد (Contract Value)</span>
            <span className="font-mono font-bold text-sm text-[var(--text-main)]">{project.contractValue.toLocaleString()} ج.م</span>
          </div>
          <div>
            <span className="text-[var(--text-muted)] block mb-1">الميزانية المبدئية (Initial Budget)</span>
            <span className="font-mono font-bold text-sm text-[var(--text-muted)]">{project.initialBudget.toLocaleString()} ج.م</span>
          </div>
          <div>
            <span className="text-[var(--text-muted)] block mb-1">المهندس المسؤول</span>
            <span className="font-semibold text-sm text-[var(--text-main)]">{project.responsibleEngineerName}</span>
          </div>
          <div>
            <span className="text-[var(--text-muted)] block mb-1">التسليم المتوقع</span>
            <span className="font-mono font-semibold text-sm text-rose-700 dark:text-rose-400">{project.expectedCompletion}</span>
          </div>
        </div>
      </div>

      {/* Tabs Navigation Header */}
      <div className="flex border-b border-[var(--border-subtle)] gap-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'overview'
              ? 'bg-[#5A0718] text-[#F3EEE4]'
              : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>نظرة عامة (Overview)</span>
        </button>

        <button
          onClick={() => setActiveTab('stages')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'stages'
              ? 'bg-[#5A0718] text-[#F3EEE4]'
              : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>المراحل التنفيذية ({projectStages.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('workforce')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'workforce'
              ? 'bg-[#5A0718] text-[#F3EEE4]'
              : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>عمالة الموقع (Workforce) ({projectWorkforce.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('attendance')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'attendance'
              ? 'bg-[#5A0718] text-[#F3EEE4]'
              : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>حضور الموقع (Check-ins) ({projectAttendance.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('site_updates')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'site_updates'
              ? 'bg-[#5A0718] text-[#F3EEE4]'
              : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
          }`}
        >
          <ClipboardList className="w-4 h-4" />
          <span>التقارير اليومية (Site Updates) ({projectSiteUpdates.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('photos')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'photos'
              ? 'bg-[#5A0718] text-[#F3EEE4]'
              : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
          }`}
        >
          <Camera className="w-4 h-4" />
          <span>صور التوثيق ({projectSitePhotos.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('issues')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'issues'
              ? 'bg-[#5A0718] text-[#F3EEE4]'
              : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
          }`}
        >
          <AlertTriangle className="w-4 h-4 text-amber-500" />
          <span>المشاكل والعوائق ({projectIssuesList.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('design')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'design'
              ? 'bg-[#5A0718] text-[#F3EEE4]'
              : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
          }`}
        >
          <PenTool className="w-4 h-4" />
          <span>المهام التصميمية ({projectDesignTasks.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('files')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'files'
              ? 'bg-[#5A0718] text-[#F3EEE4]'
              : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>الملفات والمعايير ({projectDesignFiles.length})</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: OVERVIEW — EXECUTION SNAPSHOT & FINANCIAL SUMMARY */}
      {/* ========================================================================= */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Concise Financial & Collection Summary Card (Sprint 4 Requirement) */}
            {(() => {
              const fin = getProjectFinancials(project.id);
              return (
                <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-strong)] p-6 shadow-md space-y-4">
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                    <div className="flex items-center gap-2">
                      <PieChart className="w-5 h-5 text-[#5A0718] dark:text-[#F3EEE4]" />
                      <h3 className="text-sm font-bold text-[var(--text-main)]">الملخص المالي والتحصيلات للمشروع (Financial & Collection Summary)</h3>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#5A0718] dark:text-[#F3EEE4] bg-[#5A0718]/10 px-2.5 py-1 rounded-full">
                      {fin.budgetUsedPercent}% الميزانية المستهلكة
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
                      <div className="text-[10px] font-semibold text-[var(--text-muted)] mb-1">قيمة العقد</div>
                      <div className="font-mono font-bold text-[var(--text-main)]">{fin.contractValue.toLocaleString()} ج.م</div>
                    </div>

                    <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                      <div className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 mb-1">المحصل من العميل</div>
                      <div className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{fin.collectedAmount.toLocaleString()} ج.م</div>
                    </div>

                    <div className="p-3 rounded-xl bg-blue-500/5 border border-blue-500/20">
                      <div className="text-[10px] font-semibold text-blue-700 dark:text-blue-300 mb-1">المتبقي لدى العميل</div>
                      <div className="font-mono font-bold text-blue-600 dark:text-blue-400">{fin.outstandingReceivables.toLocaleString()} ج.م</div>
                    </div>

                    <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/20">
                      <div className="text-[10px] font-semibold text-amber-700 dark:text-amber-300 mb-1">التكلفة الفعلية (Cost)</div>
                      <div className="font-mono font-bold text-amber-600 dark:text-amber-400">{fin.actualCost.toLocaleString()} ج.م</div>
                    </div>

                    <div className="p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
                      <div className="text-[10px] font-semibold text-[var(--text-muted)] mb-1">الالتزامات (Committed)</div>
                      <div className="font-mono font-bold text-[#5A0718] dark:text-[#F3EEE4]">{fin.committedCost.toLocaleString()} ج.م</div>
                    </div>
                  </div>

                  <div className="w-full bg-black/10 dark:bg-white/10 h-2 rounded-full overflow-hidden">
                    <div className="bg-[#5A0718] dark:bg-[#F3EEE4] h-full rounded-full" style={{ width: `${fin.budgetUsedPercent}%` }} />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <button
                      onClick={() => onNavigate(`/certificates?projectId=${project.id}` as RoutePath)}
                      className="py-2.5 px-3 rounded-xl text-xs font-bold text-white bg-[#5A0718] hover:bg-[#72091F] transition-all text-center cursor-pointer flex items-center justify-center gap-2 shadow-xs"
                    >
                      <span>[عرض التحصيلات ومستخلصات العميل ←]</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onNavigate(`/contractor-payments?projectId=${project.id}` as RoutePath)}
                      className="py-2.5 px-3 rounded-xl text-xs font-bold text-white bg-amber-700 hover:bg-amber-800 transition-all text-center cursor-pointer flex items-center justify-center gap-2 shadow-xs"
                    >
                      <span>[عرض مستحقات وتكاليف المقاولين ←]</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })()}

            {/* Description & Target */}
            <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 shadow-xs">
              <h3 className="text-sm font-bold text-[var(--text-main)] mb-3">نطاق العمل ووصف المشروع الميداني</h3>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">{project.description}</p>
            </div>

            {/* Latest Site Update Widget */}
            <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <div className="flex items-center gap-2">
                  <ClipboardList className="w-4 h-4 text-[#5A0718] dark:text-[#F3EEE4]" />
                  <h3 className="text-sm font-bold text-[var(--text-main)]">آخر تقرير موقعي يومي (Latest Daily Site Update)</h3>
                </div>
                <button
                  onClick={() => setActiveTab('site_updates')}
                  className="text-xs font-bold text-[#5A0718] dark:text-[#F3EEE4] hover:underline"
                >
                  جميع التقارير
                </button>
              </div>

              {latestSiteUpdate ? (
                <div className="p-4 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <img src={latestSiteUpdate.engineerAvatar} alt="" className="w-7 h-7 rounded-full object-cover" />
                      <span className="font-bold text-[var(--text-main)]">{latestSiteUpdate.engineerName}</span>
                    </div>
                    <span className="font-mono text-[var(--text-muted)]">{latestSiteUpdate.date}</span>
                  </div>

                  <p className="text-xs text-[var(--text-main)] leading-relaxed">{latestSiteUpdate.summary}</p>

                  <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                    <span className="text-[var(--text-muted)]">إنجاز الأعمال المعلن اليوم:</span>
                    <span className="font-mono font-bold text-[#5A0718] dark:text-[#F3EEE4]">{latestSiteUpdate.progress}%</span>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-[var(--text-muted)] py-4 text-center">لا توجد تقارير موقعية مسجلة اليوم.</p>
              )}
            </div>

            {/* Stages Execution Summary */}
            <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-[var(--text-main)]">المراحل التنفيذية ونسب الإنجاز</h3>
                <button
                  onClick={() => setActiveTab('stages')}
                  className="text-xs font-bold text-[#5A0718] dark:text-[#F3EEE4] hover:underline"
                >
                  إدارة المراحل
                </button>
              </div>

              <div className="space-y-3">
                {projectStages.map(stg => (
                  <div key={stg.id} className="p-3.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
                    <div className="flex items-center justify-between text-xs font-bold text-[var(--text-main)] mb-1">
                      <div className="flex items-center gap-2">
                        <span>{stg.name}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                          stg.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' :
                          stg.status === 'In Progress' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400' :
                          stg.status === 'On Hold' ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400' :
                          'bg-slate-500/10 text-slate-600 dark:text-slate-400'
                        }`}>
                          {language === 'ar' ? stg.statusAr : stg.status}
                        </span>
                      </div>
                      <span className="font-mono text-[#5A0718] dark:text-[#F3EEE4]">{stg.progress}%</span>
                    </div>
                    <div className="w-full bg-black/10 dark:bg-white/10 h-1.5 rounded-full overflow-hidden mt-2">
                      <div className="bg-[#5A0718] dark:bg-[#F3EEE4] h-full rounded-full" style={{ width: `${stg.progress}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar Execution Overview Widgets */}
          <div className="space-y-6">
            {/* Today's Attendance Widget */}
            <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  <h3 className="text-sm font-bold text-[var(--text-main)]">حضور اليوم بالموقع</h3>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold">
                  {projectTodayAttendance.length} حاضر
                </span>
              </div>

              {projectTodayAttendance.length === 0 ? (
                <p className="text-xs text-[var(--text-muted)] text-center py-3">لم يتم تسجيل حضور عمال اليوم.</p>
              ) : (
                <div className="space-y-2">
                  {projectTodayAttendance.map(att => (
                    <div key={att.id} className="p-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <img src={att.employeeAvatar} alt="" className="w-7 h-7 rounded-lg object-cover" />
                        <div>
                          <div className="font-bold text-[var(--text-main)]">{att.employeeName}</div>
                          <div className="text-[10px] text-[var(--text-muted)]">{att.employeeRole}</div>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400">{att.checkInTime}</span>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={() => setIsCheckInOpen(true)}
                className="w-full py-2 text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 rounded-xl transition-colors text-center cursor-pointer"
              >
                + إثبات حضور جديد بالموقع
              </button>
            </div>

            {/* Open Issues Snapshot Widget */}
            <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  <h3 className="text-sm font-bold text-[var(--text-main)]">المشاكل والعوائق المفتوحة</h3>
                </div>
                <span className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-600 font-mono text-xs font-bold">
                  {openIssuesCount} مفتوحة
                </span>
              </div>

              {projectIssuesList.length === 0 ? (
                <p className="text-xs text-[var(--text-muted)] text-center py-3">لا توجد عوائق موقعية مسجلة.</p>
              ) : (
                <div className="space-y-2">
                  {projectIssuesList.slice(0, 3).map(iss => (
                    <div key={iss.id} className="p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-1 text-xs">
                      <div className="flex items-center justify-between font-bold">
                        <span className="text-[var(--text-main)] truncate max-w-[170px]">{iss.title}</span>
                        <span className="text-[10px] font-mono text-rose-600 bg-rose-500/10 px-2 py-0.5 rounded">{iss.priorityAr}</span>
                      </div>
                      <div className="text-[10px] text-[var(--text-muted)]">المسؤول: {iss.assignedToName}</div>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={() => setActiveTab('issues')}
                className="w-full py-2 text-xs font-bold text-[#5A0718] dark:text-[#F3EEE4] bg-[#5A0718]/10 hover:bg-[#5A0718]/20 rounded-xl transition-colors text-center cursor-pointer"
              >
                إدارة كافة المشاكل والعوائق →
              </button>
            </div>

            {/* Recent Site Photos Thumbnail Grid */}
            <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <div className="flex items-center gap-2">
                  <Camera className="w-4 h-4 text-[#5A0718] dark:text-[#F3EEE4]" />
                  <h3 className="text-sm font-bold text-[var(--text-main)]">معرض التوثيق الموقعي</h3>
                </div>
                <button
                  onClick={() => setActiveTab('photos')}
                  className="text-xs font-bold text-[#5A0718] dark:text-[#F3EEE4] hover:underline"
                >
                  الكل ({projectSitePhotos.length})
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {projectSitePhotos.slice(0, 4).map(pho => (
                  <div
                    key={pho.id}
                    onClick={() => setPreviewPhotoUrl(pho.url)}
                    className="h-24 rounded-xl overflow-hidden border border-[var(--border-subtle)] group cursor-pointer relative"
                  >
                    <img src={pho.url} alt={pho.caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: STAGES — AUTO CALCULATED OVERALL PROGRESS */}
      {/* ========================================================================= */}
      {activeTab === 'stages' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <div>
              <h3 className="text-sm font-bold text-[var(--text-main)]">جدول المراحل والتنفيذ التفصيلي</h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">تحديث نسب إنجاز المراحل يعيد حساب نسبة إنجاز المشروع الإجمالية تلقائياً</p>
            </div>

            <button
              onClick={() => {
                setEditingStage(null);
                setStageForm({ name: '', nameEn: '', status: 'In Progress', statusAr: 'قيد التنفيذ', progress: 50, startDate: '', expectedEndDate: '' });
                setIsAddStageOpen(true);
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-[#F3EEE4] bg-[#5A0718] hover:bg-[#72091F] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>إضافة مرحلة تنفيذية</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projectStages.map(stg => (
              <div key={stg.id} className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-[var(--text-main)]">{stg.name}</h4>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        stg.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20' :
                        stg.status === 'In Progress' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20' :
                        stg.status === 'On Hold' ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20' :
                        'bg-slate-500/10 text-slate-600 dark:text-slate-400 border border-slate-500/20'
                      }`}>
                        {language === 'ar' ? stg.statusAr : stg.status}
                      </span>
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)] font-mono">{stg.startDate} ➔ {stg.expectedEndDate}</div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setEditingStage(stg);
                        setStageForm({
                          name: stg.name,
                          nameEn: stg.nameEn,
                          status: stg.status,
                          statusAr: stg.statusAr,
                          progress: stg.progress,
                          startDate: stg.startDate,
                          expectedEndDate: stg.expectedEndDate
                        });
                      }}
                      className="p-1.5 text-[var(--text-muted)] hover:text-[#5A0718]"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => setStageToDelete(stg)} className="p-1.5 text-rose-600 hover:bg-rose-500/10 rounded">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[var(--text-muted)]">نسبة الإنجاز:</span>
                    <span className="font-mono text-[#5A0718] dark:text-[#F3EEE4]">{stg.progress}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={stg.progress}
                    onChange={(e) => {
                      const newProg = Number(e.target.value);
                      updateStage({ ...stg, progress: newProg });
                    }}
                    className="w-full accent-[#5A0718] cursor-pointer"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: WORKFORCE — PROJECT WORKFORCE & TRADES */}
      {/* ========================================================================= */}
      {activeTab === 'workforce' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <div>
              <h3 className="text-sm font-bold text-[var(--text-main)]">كوادر وفنيين هذا المشروع (Project Workforce)</h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">إدارة المهندسين، فنيي الكهرباء، والسباكة والدهانات المسندين للموقع</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsCheckInOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors cursor-pointer"
              >
                <MapPin className="w-4 h-4" />
                <span>إثبات حضور كادر</span>
              </button>

              <button
                onClick={() => setIsAssignWorkerModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#F3EEE4] bg-[#5A0718] hover:bg-[#72091F] transition-all cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>إسناد عامل جديد للمشروع</span>
              </button>
            </div>
          </div>

          {projectWorkforce.length === 0 ? (
            <div className="p-8 text-center bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)]">
              <p className="text-xs text-[var(--text-muted)]">لا يوجد عمال أو فنيين مسندين لهذا المشروع حالياً.</p>
              <button
                onClick={() => setIsAssignWorkerModalOpen(true)}
                className="mt-3 px-4 py-2 rounded-lg text-xs font-bold text-white bg-[#5A0718]"
              >
                إسناد كادر من القائمة العامة
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projectWorkforce.map(emp => (
                <div key={emp.id} className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col justify-between">
                  <div>
                    <div className="flex items-start gap-3 mb-3">
                      <img src={emp.avatar} alt={emp.name} className="w-12 h-12 rounded-xl object-cover border border-[#5A0718]/30 shrink-0" />
                      <div>
                        <h4 className="text-sm font-bold text-[var(--text-main)]">{emp.name}</h4>
                        <p className="text-xs text-[var(--text-muted)] font-semibold">{emp.roleAr}</p>
                        <span className="inline-block text-[10px] font-bold text-[#5A0718] dark:text-[#F3EEE4] bg-[#5A0718]/10 px-2 py-0.5 rounded mt-1">
                          {emp.workerTypeAr}
                        </span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-between text-xs">
                      <span className="text-[var(--text-muted)] font-semibold">حالة الحضور:</span>
                      {emp.status === 'Checked In' ? (
                        <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>حاضر بالموقع 🟢</span>
                        </span>
                      ) : (
                        <span className="font-bold text-blue-600 dark:text-blue-400">مسند بالمشروع</span>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
                    <button
                      onClick={() => {
                        unassignWorkerFromProject(emp.id);
                        onShowToast(language === 'ar' ? 'تم إزالة العامل من المشروع' : 'Worker unassigned');
                      }}
                      className="text-[11px] font-bold text-rose-600 hover:underline"
                    >
                      إلغاء الإسناد
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: ATTENDANCE LOG — MOCK GPS CHECK-INS */}
      {/* ========================================================================= */}
      {activeTab === 'attendance' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <div>
              <h3 className="text-sm font-bold text-[var(--text-main)]">سجل حضور العمالة بالموقع (Site Attendance Log)</h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">مؤكد بالنطاق الجغرافي والإحداثيات (Mock GPS Verified)</p>
            </div>

            <button
              onClick={() => setIsCheckInOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              <MapPin className="w-4 h-4" />
              <span>إثبات حضور بالموقع</span>
            </button>
          </div>

          <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] overflow-hidden shadow-xs">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-muted)] font-semibold">
                  <th className="py-3 px-4">الكادر / العامل</th>
                  <th className="py-3 px-4">الإحداثيات والبصمة</th>
                  <th className="py-3 px-4">وقت الحضور</th>
                  <th className="py-3 px-4">وقت الانصراف</th>
                  <th className="py-3 px-4">الحالة</th>
                  <th className="py-3 px-4">الإجراء</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {projectAttendance.map((rec) => (
                  <tr key={rec.id} className="hover:bg-[var(--bg-surface-hover)]">
                    <td className="py-3.5 px-4 font-bold text-[var(--text-main)]">
                      <div className="flex items-center gap-2">
                        <img src={rec.employeeAvatar} alt="" className="w-7 h-7 rounded-lg object-cover" />
                        <div>
                          <div>{rec.employeeName}</div>
                          <div className="text-[10px] text-[var(--text-muted)]">{rec.employeeRole}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[10px] text-emerald-600 font-bold">
                      <ShieldCheck className="w-3.5 h-3.5 inline ml-1" />
                      Verified ({rec.coordinates})
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-emerald-600">{rec.checkInTime}</td>
                    <td className="py-3.5 px-4 font-mono text-[var(--text-muted)]">{rec.checkOutTime || 'قيد العمل...'}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600">
                        {rec.statusAr}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      {rec.status !== 'Checked Out' && (
                        <button
                          onClick={() => {
                            checkOutWorker(rec.id);
                            onShowToast(language === 'ar' ? 'تم إثبات انصراف العامل' : 'Checked out');
                          }}
                          className="px-3 py-1 text-[11px] font-bold text-rose-600 bg-rose-500/10 rounded-lg hover:bg-rose-500/20"
                        >
                          انصراف
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 5: DAILY SITE UPDATES & ACTIVITIES */}
      {/* ========================================================================= */}
      {activeTab === 'site_updates' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <div>
              <h3 className="text-sm font-bold text-[var(--text-main)]">التقارير اليومية الموقعية (Daily Site Updates)</h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">تقارير مهندس الموقع والأعمال المنفذة يومياً</p>
            </div>

            <button
              onClick={() => {
                setUpdateToEdit(null);
                setIsSiteUpdateModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#F3EEE4] bg-[#5A0718] hover:bg-[#72091F] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>تسجيل تقرير موقعي جديد</span>
            </button>
          </div>

          <div className="space-y-4">
            {projectSiteUpdates.map(upd => {
              const activitiesForUpd = workActivities.filter(a => a.siteUpdateId === upd.id);

              return (
                <div key={upd.id} className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4">
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                    <div className="flex items-center gap-3">
                      <img src={upd.engineerAvatar} alt="" className="w-9 h-9 rounded-xl object-cover border border-[#5A0718]/20" />
                      <div>
                        <h4 className="text-xs font-bold text-[var(--text-main)]">{upd.engineerName}</h4>
                        <span className="text-[10px] font-mono text-[var(--text-muted)]">تاريخ التقرير: {upd.date}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setUpdateToEdit(upd);
                          setIsSiteUpdateModalOpen(true);
                        }}
                        className="p-1.5 text-[var(--text-muted)] hover:text-[#5A0718]"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => setUpdateToDelete(upd)} className="p-1.5 text-rose-600 hover:bg-rose-500/10 rounded">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-[var(--text-main)] leading-relaxed font-semibold">{upd.summary}</p>

                  {/* Sub Activities */}
                  {activitiesForUpd.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2">
                      <div className="text-[11px] font-bold text-[var(--text-muted)]">الأنشطة الميدانية المنفذة (Work Activities):</div>
                      <div className="space-y-2">
                        {activitiesForUpd.map(act => (
                          <div key={act.id} className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-[var(--text-main)]">{act.title} ({act.trade})</span>
                            <span className="font-mono font-bold text-[#5A0718] dark:text-[#F3EEE4]">{act.progress}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {upd.notes && (
                    <div className="text-xs text-[var(--text-muted)] bg-amber-500/10 p-3 rounded-xl border border-amber-500/20">
                      <strong>ملاحظات واشتراطات:</strong> {upd.notes}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 6: SITE PHOTOS GALLERY */}
      {/* ========================================================================= */}
      {activeTab === 'photos' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <div>
              <h3 className="text-sm font-bold text-[var(--text-main)]">صور وتوثيق شواهد التنفيذ (Site Photos Gallery)</h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">معرض صور مراحل التنفيذ الميداني</p>
            </div>

            <button
              onClick={() => setIsPhotoModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#F3EEE4] bg-[#5A0718] hover:bg-[#72091F] transition-all cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>إضافة صورة توثيق جديدة</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {projectSitePhotos.map(pho => (
              <div key={pho.id} className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden shadow-xs space-y-2 p-3">
                <div
                  onClick={() => setPreviewPhotoUrl(pho.url)}
                  className="h-44 rounded-xl overflow-hidden bg-black cursor-pointer relative group"
                >
                  <img src={pho.url} alt={pho.caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </div>
                <p className="text-xs font-bold text-[var(--text-main)] truncate">{pho.caption}</p>
                <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)] font-mono">
                  <span>بواسطة: {pho.uploadedByName}</span>
                  <button onClick={() => setPhotoToDelete(pho)} className="text-rose-600 hover:underline">حذف</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 7: PROJECT ISSUES */}
      {/* ========================================================================= */}
      {activeTab === 'issues' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <div>
              <h3 className="text-sm font-bold text-[var(--text-main)]">سجل المشاكل والتأخيرات (Project Issues)</h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">متابعة المعوقات وتأخر توريد الخامات المسندة للكوادر</p>
            </div>

            <button
              onClick={() => {
                setIssueToEdit(null);
                setIsIssueModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#F3EEE4] bg-[#5A0718] hover:bg-[#72091F] transition-all cursor-pointer"
            >
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>تسجيل ملاحظة / مشكلة جديد</span>
            </button>
          </div>

          <div className="space-y-3">
            {projectIssuesList.map(iss => (
              <div key={iss.id} className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-[var(--text-main)]">{iss.title}</h4>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        iss.priority === 'Critical' ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300' : 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                      }`}>
                        {iss.priorityAr}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)]">{iss.description}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    {iss.status !== 'Resolved' && (
                      <button
                        onClick={() => {
                          resolveProjectIssue(iss.id);
                          onShowToast(language === 'ar' ? 'تم حل المشكلة وإغلاقها' : 'Issue resolved');
                        }}
                        className="px-3 py-1.5 text-xs font-bold text-emerald-700 bg-emerald-500/10 hover:bg-emerald-500/20 rounded-lg cursor-pointer flex items-center gap-1"
                      >
                        <CheckSquare className="w-3.5 h-3.5" />
                        <span>إغلاق وحل</span>
                      </button>
                    )}
                    <button
                      onClick={() => {
                        setIssueToEdit(iss);
                        setIsIssueModalOpen(true);
                      }}
                      className="p-1.5 text-[var(--text-muted)] hover:text-[#5A0718]"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => setIssueToDelete(iss)} className="p-1.5 text-rose-600 hover:bg-rose-500/10 rounded">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-muted)] font-mono">
                  <span>المسؤول عن المتابعة: <strong>{iss.assignedToName}</strong></span>
                  <span>تاريخ التسجيل: {iss.createdDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SPRINT 1 TABS: DESIGN TASKS & FILES */}
      {/* ========================================================================= */}
      {activeTab === 'design' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <h3 className="text-sm font-bold text-[var(--text-main)]">المهام التصميمية للمشروع</h3>
            <button
              onClick={() => {
                setEditingTask(null);
                setIsAddTaskOpen(true);
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#5A0718]"
            >
              + إضافة مهمة تصميمية
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projectDesignTasks.map(tsk => (
              <div key={tsk.id} className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2">
                <h4 className="text-sm font-bold text-[var(--text-main)]">{tsk.name}</h4>
                <p className="text-xs text-[var(--text-muted)]">{tsk.description}</p>
                <div className="text-xs text-[var(--text-muted)] font-mono">المصمم: {tsk.assignedDesignerName}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'files' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <h3 className="text-sm font-bold text-[var(--text-main)]">الملفات والنسخ المعمارية المعتمدة</h3>
            <button
              onClick={() => setIsAddFileOpen(true)}
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#5A0718]"
            >
              + رفع ملف / نسخة جديدة
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {projectDesignFiles.map(fil => (
              <div key={fil.id} className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2">
                <div className="h-32 rounded-xl overflow-hidden bg-black">
                  <img src={fil.url} alt={fil.name} className="w-full h-full object-cover" />
                </div>
                <div className="text-xs font-bold text-[var(--text-main)]">{fil.name}</div>
                <div className="text-[10px] font-mono text-emerald-600 font-bold">{fil.version} — {fil.isApproved ? 'معتمد ✅' : 'قيد المراجعة'}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODALS */}
      {/* Add / Edit Stage Modal */}
      <Modal
        isOpen={isAddStageOpen || !!editingStage}
        onClose={() => {
          setIsAddStageOpen(false);
          setEditingStage(null);
        }}
        title={editingStage ? 'تعديل المرحلة التنفيذية' : 'إضافة مرحلة تنفيذية جديدة للمشروع'}
        subtitle={`المشروع: ${project.name}`}
      >
        <form onSubmit={handleSaveStage} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              اسم المرحلة بالعربية *
            </label>
            <input
              type="text"
              required
              placeholder="مثال: 4. أعمال الدهانات والديكورات الجبسية"
              value={stageForm.name}
              onChange={(e) => setStageForm({ ...stageForm, name: e.target.value, nameEn: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                حالة المرحلة
              </label>
              <select
                value={stageForm.status}
                onChange={(e) => setStageForm({ ...stageForm, status: e.target.value as ProjectStage['status'] })}
                className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
              >
                <option value="Not Started">Not Started (لم تبدأ بعد)</option>
                <option value="In Progress">In Progress (قيد التنفيذ)</option>
                <option value="Completed">Completed (مكتملة)</option>
                <option value="On Hold">On Hold (معلقة)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                نسبة إنجاز المرحلة (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={stageForm.progress}
                onChange={(e) => setStageForm({ ...stageForm, progress: Number(e.target.value) })}
                className="w-full px-3 py-2 text-xs font-mono font-bold bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                تاريخ البداية المتوقع
              </label>
              <input
                type="date"
                value={stageForm.startDate}
                onChange={(e) => setStageForm({ ...stageForm, startDate: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                تاريخ الانتهاء والتسليم المتوقع
              </label>
              <input
                type="date"
                value={stageForm.expectedEndDate}
                onChange={(e) => setStageForm({ ...stageForm, expectedEndDate: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => {
                setIsAddStageOpen(false);
                setEditingStage(null);
              }}
              className="px-4 py-2 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] rounded-lg cursor-pointer"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-[#5A0718] hover:bg-[#72091F] rounded-lg transition-colors shadow-sm cursor-pointer"
            >
              {editingStage ? 'تحديث المرحلة' : 'إضافة المرحلة للمشروع'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Add / Edit Design Task Modal */}
      <Modal
        isOpen={isAddTaskOpen || !!editingTask}
        onClose={() => {
          setIsAddTaskOpen(false);
          setEditingTask(null);
        }}
        title={editingTask ? 'تعديل المهمة التصميمية' : 'إضافة مهمة تصميمية جديدة'}
        subtitle={`مشروع: ${project.name}`}
      >
        <form onSubmit={handleSaveTask} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              اسم المهمة *
            </label>
            <input
              type="text"
              required
              placeholder="مثال: تصميم مود بورد للمعيشة والمدخل"
              value={taskForm.name}
              onChange={(e) => setTaskForm({ ...taskForm, name: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                المصمم المسؤول
              </label>
              <select
                value={taskForm.assignedDesignerId}
                onChange={(e) => setTaskForm({ ...taskForm, assignedDesignerId: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
              >
                {designers.map(d => (
                  <option key={d.id} value={d.id}>{d.name} ({d.roleAr})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                تاريخ التسليم المتوقع
              </label>
              <input
                type="date"
                value={taskForm.dueDate}
                onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                الأولوية
              </label>
              <select
                value={taskForm.priority}
                onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value as DesignTask['priority'] })}
                className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
              >
                <option value="High">عالية (High)</option>
                <option value="Medium">متوسطة (Medium)</option>
                <option value="Low">منخفضة (Low)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                الحالة
              </label>
              <select
                value={taskForm.status}
                onChange={(e) => setTaskForm({ ...taskForm, status: e.target.value as DesignTask['status'] })}
                className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
              >
                <option value="To Do">قيد الانتظار (To Do)</option>
                <option value="In Progress">قيد التنفيذ (In Progress)</option>
                <option value="Review">قيد مراجعة المهندس (Review)</option>
                <option value="Approved">معتمدة من المالك (Approved)</option>
                <option value="Completed">مكتملة (Completed)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              الوصف والتفاصيل
            </label>
            <textarea
              rows={3}
              placeholder="تفاصيل واسكوب المهمة التصميمية..."
              value={taskForm.description}
              onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
              className="w-full p-2.5 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => {
                setIsAddTaskOpen(false);
                setEditingTask(null);
              }}
              className="px-4 py-2 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] rounded-lg cursor-pointer"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-[#5A0718] hover:bg-[#72091F] rounded-lg transition-colors shadow-sm cursor-pointer"
            >
              {editingTask ? 'تحديث المهمة' : 'إضافة المهمة'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Add Design File Modal */}
      <Modal
        isOpen={isAddFileOpen}
        onClose={() => setIsAddFileOpen(false)}
        title="رفع ملف أو نسخة رندر معمارية جديدة"
        subtitle={`مشروع: ${project.name}`}
      >
        <form onSubmit={handleSaveFile} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              المهمة التصميمية المرتبطة *
            </label>
            <select
              value={fileForm.taskId}
              onChange={(e) => setFileForm({ ...fileForm, taskId: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            >
              <option value="">اختر المهمة التصميمية</option>
              {projectDesignTasks.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              اسم الملف / اللوحة المعمارية *
            </label>
            <input
              type="text"
              required
              placeholder="مثال: رندر 3D للمعيشة والمدخل الرئيسي"
              value={fileForm.name}
              onChange={(e) => setFileForm({ ...fileForm, name: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                إصدار النسخة (Version)
              </label>
              <input
                type="text"
                placeholder="V1, V2..."
                value={fileForm.version}
                onChange={(e) => setFileForm({ ...fileForm, version: e.target.value })}
                className="w-full px-3 py-2 text-xs font-mono bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                نوع الملف المعماري
              </label>
              <select
                value={fileForm.fileType}
                onChange={(e) => setFileForm({ ...fileForm, fileType: e.target.value as DesignFile['fileType'] })}
                className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
              >
                <option value="3D Render">رندر ثنائي/ثلاثي الأبعاد (3D Render)</option>
                <option value="CAD Drawing">أوتوكاد ومخططات تفصيلية (CAD)</option>
                <option value="Moodboard">لوحة خامات وألوان (Moodboard)</option>
                <option value="BOQ">جدول كميات ومواصفات (BOQ)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              رابط المعاينة / الصورة (URL)
            </label>
            <input
              type="text"
              value={fileForm.url}
              onChange={(e) => setFileForm({ ...fileForm, url: e.target.value })}
              className="w-full px-3 py-2 text-xs font-mono bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => setIsAddFileOpen(false)}
              className="px-4 py-2 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] rounded-lg cursor-pointer"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-[#5A0718] hover:bg-[#72091F] rounded-lg transition-colors shadow-sm cursor-pointer"
            >
              رفع الملف
            </button>
          </div>
        </form>
      </Modal>

      <ProjectFormModal
        isOpen={isEditProjectOpen}
        onClose={() => setIsEditProjectOpen(false)}
        projectToEdit={project}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      <CheckInModal
        isOpen={isCheckInOpen}
        onClose={() => setIsCheckInOpen(false)}
        projectId={project.id}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      <SiteUpdateModal
        isOpen={isSiteUpdateModalOpen}
        onClose={() => setIsSiteUpdateModalOpen(false)}
        projectId={project.id}
        updateToEdit={updateToEdit}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      <ProjectIssueModal
        isOpen={isIssueModalOpen}
        onClose={() => setIsIssueModalOpen(false)}
        projectId={project.id}
        issueToEdit={issueToEdit}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      <SitePhotoModal
        isOpen={isPhotoModalOpen}
        onClose={() => setIsPhotoModalOpen(false)}
        projectId={project.id}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      {/* Worker Assignment Modal */}
      <Modal
        isOpen={isAssignWorkerModalOpen}
        onClose={() => setIsAssignWorkerModalOpen(false)}
        title="إسناد عامل أو فني من الكوادر العامة للمشروع"
        subtitle={`مشروع: ${project.name}`}
      >
        <div className="space-y-3">
          {employees.map(emp => (
            <div key={emp.id} className="p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-between text-xs">
              <div>
                <div className="font-bold text-[var(--text-main)]">{emp.name} ({emp.roleAr})</div>
                <div className="text-[10px] text-[var(--text-muted)]">{emp.workerTypeAr}</div>
              </div>
              <button
                onClick={() => {
                  assignWorkerToProject(emp.id, project.id);
                  onShowToast(language === 'ar' ? 'تم إسناد الكادر للمشروع' : 'Worker assigned');
                  setIsAssignWorkerModalOpen(false);
                }}
                className="px-3 py-1 rounded text-xs font-bold text-white bg-[#5A0718]"
              >
                إسناد للمشروع
              </button>
            </div>
          ))}
        </div>
      </Modal>

      {/* Photo Preview Modal */}
      {previewPhotoUrl && (
        <Modal isOpen={!!previewPhotoUrl} onClose={() => setPreviewPhotoUrl(null)} title="معاينة صورة التوثيق الموقعي">
          <div className="rounded-xl overflow-hidden bg-black max-h-[70vh]">
            <img src={previewPhotoUrl} alt="Preview" className="w-full h-full object-contain max-h-[70vh]" />
          </div>
        </Modal>
      )}

      {/* Confirm Deletions */}
      <ConfirmDialog
        isOpen={!!stageToDelete}
        onClose={() => setStageToDelete(null)}
        onConfirm={() => {
          if (stageToDelete) {
            deleteStage(stageToDelete.id);
            setStageToDelete(null);
            onShowToast(language === 'ar' ? 'تم حذف المرحلة' : 'Stage deleted');
          }
        }}
        title="تأكيد حذف مرحلة"
        message={`هل أنت تأكد من رغبتك في حذف مرحلة "${stageToDelete?.name}"؟`}
        confirmLabel="حذف المرحلة"
        variant="danger"
      />
    </div>
  );
};
