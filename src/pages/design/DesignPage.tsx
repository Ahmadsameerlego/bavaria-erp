import React, { useState } from 'react';
import {
  PenTool,
  Search,
  Plus,
  Edit2,
  Trash2,
  Upload,
  Eye,
  CheckCircle2,
  Filter,
  Building2,
  User,
  Clock,
  Layers,
  FileText,
  CheckSquare,
  Sparkles,
  Image as ImageIcon
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { DesignTask, DesignFile, RoutePath } from '../../types';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { EmptyState } from '../../components/ui/EmptyState';

interface DesignPageProps {
  onNavigate: (route: RoutePath) => void;
  onShowToast: (title: string, message?: string) => void;
  viewMode?: 'design' | 'tasks';
}

export const DesignPage: React.FC<DesignPageProps> = ({
  onNavigate,
  onShowToast,
  viewMode = 'design'
}) => {
  const { t, language } = useLanguage();
  const {
    designTasks,
    designFiles,
    projects,
    designers,
    addDesignTask,
    updateDesignTask,
    deleteDesignTask,
    addDesignFile,
    deleteDesignFile,
    setApprovedVersion
  } = useApp();

  const [currentSubTab, setCurrentSubTab] = useState<'renders' | 'tasks'>(
    viewMode === 'design' ? 'renders' : 'tasks'
  );

  const [selectedProjectId, setSelectedProjectId] = useState<string>('ALL');
  const [query, setQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<DesignTask | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<DesignTask | null>(null);

  const [isAddFileOpen, setIsAddFileOpen] = useState(false);
  const [selectedTaskForFile, setSelectedTaskForFile] = useState<DesignTask | null>(null);
  const [previewFile, setPreviewFile] = useState<DesignFile | null>(null);

  const [taskForm, setTaskForm] = useState({
    projectId: projects[0]?.id || 'prj-1',
    name: '',
    assignedDesignerId: designers[0]?.id || 'des-1',
    dueDate: '',
    priority: 'High' as DesignTask['priority'],
    status: 'In Progress' as DesignTask['status'],
    statusAr: 'قيد التنفيذ',
    description: ''
  });

  const [fileForm, setFileForm] = useState({
    name: '',
    version: 'V1',
    fileType: '3D Render' as DesignFile['fileType'],
    url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800',
    notes: ''
  });

  // Filter Tasks
  const filteredTasks = designTasks.filter(tsk => {
    const matchesProject = selectedProjectId === 'ALL' || tsk.projectId === selectedProjectId;
    const matchesQuery =
      tsk.name.toLowerCase().includes(query.toLowerCase()) ||
      tsk.projectName.toLowerCase().includes(query.toLowerCase()) ||
      tsk.assignedDesignerName.toLowerCase().includes(query.toLowerCase());

    const matchesStatus = filterStatus === 'ALL' || tsk.status === filterStatus;

    return matchesProject && matchesQuery && matchesStatus;
  });

  // Filter Design Files
  const filteredFiles = designFiles.filter(fil => {
    const matchesProject = selectedProjectId === 'ALL' || fil.projectId === selectedProjectId;
    const matchesQuery =
      fil.name.toLowerCase().includes(query.toLowerCase()) ||
      (fil.notes && fil.notes.toLowerCase().includes(query.toLowerCase()));

    return matchesProject && matchesQuery;
  });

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
        projectId: taskForm.projectId,
        projectName: projects.find(p => p.id === taskForm.projectId)?.name || '',
        name: taskForm.name,
        nameEn: taskForm.name,
        assignedDesignerId: taskForm.assignedDesignerId,
        dueDate: taskForm.dueDate || '2026-09-01',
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
    if (!fileForm.name || !selectedTaskForFile) return;

    const fileTypeArMap: Record<DesignFile['fileType'], string> = {
      '3D Render': 'رندر 3D ثلاثي الأبعاد',
      'CAD Drawing': 'مخطط CAD تنفيذي',
      'Specification': 'كراسة المواصفات والخامات',
      'Moodboard': 'لوحة المواد Moodboard'
    };

    addDesignFile({
      taskId: selectedTaskForFile.id,
      projectId: selectedTaskForFile.projectId,
      name: fileForm.name,
      version: fileForm.version,
      fileType: fileForm.fileType,
      fileTypeAr: fileTypeArMap[fileForm.fileType],
      url: fileForm.url,
      previewImage: fileForm.url,
      isCurrent: true,
      isApproved: false,
      notes: fileForm.notes
    });

    onShowToast(language === 'ar' ? 'تم رفع نسخة الملف المعماري بنجاح' : 'New version uploaded');
    setIsAddFileOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#008B8B] dark:text-[#F3EEE4] tracking-tight flex items-center gap-2">
            {currentSubTab === 'renders' ? (
              <PenTool className="w-5 h-5 text-[#008B8B] dark:text-[#F3EEE4]" />
            ) : (
              <CheckSquare className="w-5 h-5 text-[#008B8B] dark:text-[#F3EEE4]" />
            )}
            <span>
              {currentSubTab === 'renders'
                ? 'التصاميم ورندرات الـ 3D واللوحات المعمارية'
                : 'جدول ومصفوفة المهام التصميمية والمعمارية'}
            </span>
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            {currentSubTab === 'renders'
              ? 'معاينة واعتماد صور الرندر الثلاثية الأبعاد، لوحات الخامات، وإصدارات الملفات المعمارية'
              : 'متابعة المهام التصميمية، الأسبقيات، المصممين المسندين، والمواعيد المحددة للتسليم'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setTaskForm({
                projectId: selectedProjectId !== 'ALL' ? selectedProjectId : (projects[0]?.id || 'prj-1'),
                name: '',
                assignedDesignerId: designers[0]?.id || 'des-1',
                dueDate: '2026-09-01',
                priority: 'High',
                status: 'In Progress',
                statusAr: 'قيد التنفيذ',
                description: ''
              });
              setEditingTask(null);
              setIsAddTaskOpen(true);
            }}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs text-[#F3EEE4] bg-[#008B8B] hover:bg-[#0F766E] transition-all shadow-md active:scale-95 cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>إضافة مهمة تصميمية جديدة</span>
          </button>
        </div>
      </div>

      {/* Primary Sub-Tabs Switcher & Project Filter Toolbar */}
      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col md:flex-row items-center justify-between gap-4 shadow-xs">
        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1.5 bg-[var(--bg-base)] p-1 rounded-xl border border-[var(--border-subtle)] w-full md:w-auto">
          <button
            onClick={() => setCurrentSubTab('renders')}
            className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              currentSubTab === 'renders'
                ? 'bg-[#008B8B] text-[#F3EEE4] shadow-xs'
                : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>معرض التصاميم والرندر 3D ({filteredFiles.length})</span>
          </button>

          <button
            onClick={() => setCurrentSubTab('tasks')}
            className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              currentSubTab === 'tasks'
                ? 'bg-[#008B8B] text-[#F3EEE4] shadow-xs'
                : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
            }`}
          >
            <CheckSquare className="w-4 h-4" />
            <span>جدول المهام التصميمية ({filteredTasks.length})</span>
          </button>
        </div>

        {/* Project Selector & Search */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          {/* Project Filter Select */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Building2 className="w-4 h-4 text-[#008B8B] dark:text-[#F3EEE4] shrink-0" />
            <select
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              className="w-full sm:w-64 px-3 py-2 text-xs font-bold bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg text-[var(--text-main)] focus:outline-none focus:border-[#008B8B]"
            >
              <option value="ALL">جميع المشاريع المعمارية</option>
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.code})</option>
              ))}
            </select>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-56">
            <input
              type="text"
              placeholder="ابحث بالاسم والمشروع..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg text-[var(--text-main)] focus:outline-none focus:border-[#008B8B]"
            />
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute right-3 rtl:right-3 ltr:left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* VIEW MODE 1: RENDERS & 3D DESIGN GALLERY VIEW */}
      {/* ========================================================================= */}
      {currentSubTab === 'renders' && (
        <>
          {filteredFiles.length === 0 ? (
            <EmptyState
              title="لا توجد لوحات أو رندرات 3D للمشروع المحدد"
              description="اختر مشروعاً آخر أو ارفع ملف تصميم ورندر جديد للمهام المتاحة"
              actionLabel="إضافة مهمة تصميمية"
              onAction={() => setIsAddTaskOpen(true)}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredFiles.map((file) => {
                const project = projects.find(p => p.id === file.projectId);
                const task = designTasks.find(t => t.id === file.taskId);

                return (
                  <div
                    key={file.id}
                    className="group rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#008B8B]/50 shadow-xs overflow-hidden transition-all flex flex-col"
                  >
                    {/* Render Image Thumbnail */}
                    <div className="relative h-52 bg-black overflow-hidden cursor-pointer" onClick={() => setPreviewFile(file)}>
                      <img
                        src={file.previewImage || file.url}
                        alt={file.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 rtl:right-auto ltr:right-3 flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-md bg-[#008B8B] text-[#F3EEE4] text-[10px] font-mono font-bold shadow-sm">
                          {file.version}
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold">
                          {file.fileTypeAr}
                        </span>
                      </div>

                      {/* Approved Badge Overlay */}
                      {file.isApproved && (
                        <div className="absolute top-3 right-3 rtl:left-auto ltr:left-3 px-2.5 py-1 rounded-md bg-emerald-600 text-white text-[10px] font-bold shadow-md flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>معتمد من المالك ✓</span>
                        </div>
                      )}

                      {/* Bottom Image Info */}
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <div className="font-bold text-sm truncate">{file.name}</div>
                        <div className="text-[11px] text-white/80 font-semibold truncate mt-0.5">
                          {project ? project.name : ''}
                        </div>
                      </div>
                    </div>

                    {/* Card Content & Action Header */}
                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-1 text-xs">
                        <div className="text-[var(--text-muted)] font-medium">
                          المهمة: <strong className="text-[var(--text-main)]">{task ? task.name : 'عام'}</strong>
                        </div>
                        {file.notes && (
                          <p className="text-[11px] text-[var(--text-muted)] line-clamp-2 italic bg-[var(--bg-base)] p-2 rounded-lg border border-[var(--border-subtle)]">
                            "{file.notes}"
                          </p>
                        )}
                      </div>

                      <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
                        <button
                          onClick={() => setPreviewFile(file)}
                          className="px-3 py-1.5 rounded-lg text-xs font-bold text-[#008B8B] dark:text-[#F3EEE4] bg-[#008B8B]/10 hover:bg-[#008B8B]/20 transition-all flex items-center gap-1.5 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>معاينة مكبرة</span>
                        </button>

                        <button
                          onClick={() => {
                            setApprovedVersion(file.id, !file.isApproved);
                            onShowToast(!file.isApproved ? 'تم اعتماد النسخة للمالك!' : 'تم إلغاء الاعتماد');
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                            file.isApproved
                              ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                              : 'bg-[var(--bg-base)] text-[var(--text-muted)] border border-[var(--border-strong)] hover:text-[#008B8B]'
                          }`}
                        >
                          {file.isApproved ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>معتمد ✓</span>
                            </>
                          ) : (
                            <span>اعتماد النسخة</span>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* ========================================================================= */}
      {/* VIEW MODE 2: TASKS & KANBAN LIST VIEW */}
      {/* ========================================================================= */}
      {currentSubTab === 'tasks' && (
        <>
          {filteredTasks.length === 0 ? (
            <EmptyState
              title="لم يتم العثور على مهام تصميمية للمشروع المحدد"
              description="اختر مشروعاً آخر أو أنشئ مهمة تصميمية جديدة للمشروع الحاضر"
              actionLabel="إضافة مهمة تصميمية"
              onAction={() => setIsAddTaskOpen(true)}
            />
          ) : (
            <div className="space-y-4">
              {filteredTasks.map((task) => {
                const taskFiles = designFiles.filter(f => f.taskId === task.id);

                return (
                  <div
                    key={task.id}
                    className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#008B8B]/40 shadow-xs transition-all space-y-4"
                  >
                    {/* Task Header Info */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-bold text-[var(--text-main)]">{task.name}</h3>
                          <StatusBadge status={task.priorityAr} variant="priority" size="sm" />
                          <StatusBadge status={task.statusAr} variant="project" size="sm" />
                        </div>
                        <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
                          <span className="flex items-center gap-1 font-semibold text-[#008B8B] dark:text-[#F3EEE4]">
                            <Building2 className="w-3.5 h-3.5" />
                            <span>{task.projectName}</span>
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <User className="w-3.5 h-3.5" />
                            <span>{task.assignedDesignerName}</span>
                          </span>
                          <span>•</span>
                          <span className="font-mono">التسليم: {task.dueDate}</span>
                        </div>
                      </div>

                      {/* Quick Actions */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            const nextVersion = `V${taskFiles.length + 1}`;
                            setSelectedTaskForFile(task);
                            setFileForm({
                              name: `${task.name} (${nextVersion})`,
                              version: nextVersion,
                              fileType: '3D Render',
                              url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800',
                              notes: 'إصدار تصميم جديد مرفق للمهمة.'
                            });
                            setIsAddFileOpen(true);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-[#F3EEE4] bg-[#008B8B] hover:bg-[#0F766E] transition-colors cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>رفع نسخة رندر جديد</span>
                        </button>

                        <button
                          onClick={() => {
                            setEditingTask(task);
                            setTaskForm({
                              projectId: task.projectId,
                              name: task.name,
                              assignedDesignerId: task.assignedDesignerId,
                              dueDate: task.dueDate,
                              priority: task.priority,
                              status: task.status,
                              statusAr: task.statusAr,
                              description: task.description
                            });
                            setIsAddTaskOpen(true);
                          }}
                          className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[#008B8B] hover:bg-[var(--bg-surface-hover)]"
                          title="تعديل"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => setTaskToDelete(task)}
                          className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-500/10"
                          title="حذف"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Task Versioned Files Grid */}
                    {taskFiles.length > 0 && (
                      <div className="pt-3 border-t border-[var(--border-subtle)]">
                        <h4 className="text-xs font-bold text-[var(--text-muted)] mb-2 flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5 text-[#008B8B] dark:text-[#F3EEE4]" />
                          <span>إصدارات الملفات المعمارية لهذه المهمة ({taskFiles.length}):</span>
                        </h4>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {taskFiles.map((file) => (
                            <div key={file.id} className="p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2">
                              <div className="flex items-center justify-between text-xs font-bold">
                                <span className="truncate">{file.name}</span>
                                <span className="px-2 py-0.5 rounded bg-[#008B8B] text-[#F3EEE4] text-[10px] font-mono">{file.version}</span>
                              </div>

                              <div className="flex items-center justify-between text-[11px] pt-1">
                                <button
                                  onClick={() => setPreviewFile(file)}
                                  className="text-xs font-semibold text-[#008B8B] dark:text-[#F3EEE4] hover:underline flex items-center gap-1"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                  <span>معاينة الراندر</span>
                                </button>

                                <button
                                  onClick={() => {
                                    setApprovedVersion(file.id, !file.isApproved);
                                    onShowToast(!file.isApproved ? 'تم اعتماد النسخة!' : 'تم إلغاء الاعتماد');
                                  }}
                                  className={`px-2.5 py-1 rounded text-[10px] font-bold transition-colors cursor-pointer ${
                                    file.isApproved
                                      ? 'bg-emerald-500/10 text-emerald-600'
                                      : 'bg-gray-500/10 text-[var(--text-muted)] hover:text-[#008B8B]'
                                  }`}
                                >
                                  {file.isApproved ? 'معتمد للمالك ✓' : 'اعتماد النسخة'}
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* CREATE/EDIT TASK MODAL */}
      <Modal
        isOpen={isAddTaskOpen}
        onClose={() => setIsAddTaskOpen(false)}
        title={editingTask ? 'تعديل المهمة التصميمية' : 'إضافة مهمة تصميمية جديدة'}
        subtitle="تحديد المشروع والمرشح المسند والتاريخ المخطط"
      >
        <form onSubmit={handleSaveTask} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              المشروع المرتبط *
            </label>
            <select
              value={taskForm.projectId}
              onChange={(e) => setTaskForm({ ...taskForm, projectId: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            >
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.code})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              عنوان المهمة التصميمية *
            </label>
            <input
              type="text"
              required
              placeholder="مثال: رندر 3D لمجلس الضيوف ومخططات النجارة"
              value={taskForm.name}
              onChange={(e) => setTaskForm({ ...taskForm, name: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                المصمم المسند إليه
              </label>
              <select
                value={taskForm.assignedDesignerId}
                onChange={(e) => setTaskForm({ ...taskForm, assignedDesignerId: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
              >
                {designers.map(d => (
                  <option key={d.id} value={d.id}>{d.name} ({d.roleAr})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                الأولوية
              </label>
              <select
                value={taskForm.priority}
                onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value as DesignTask['priority'] })}
                className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
              >
                <option value="High">عالية (High)</option>
                <option value="Medium">متوسطة (Medium)</option>
                <option value="Low">منخفضة (Low)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              تاريخ التسليم المخطط
            </label>
            <input
              type="date"
              value={taskForm.dueDate}
              onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => setIsAddTaskOpen(false)}
              className="px-4 py-2 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] rounded-lg transition-colors"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold text-[#F3EEE4] bg-[#008B8B] hover:bg-[#0F766E] rounded-lg transition-colors shadow-sm"
            >
              حفظ المهمة
            </button>
          </div>
        </form>
      </Modal>

      {/* UPLOAD FILE VERSION MODAL */}
      <Modal
        isOpen={isAddFileOpen}
        onClose={() => setIsAddFileOpen(false)}
        title="رفع نسخة ملف تصميمية جديدة"
        subtitle={selectedTaskForFile ? `تابع للمهمة: ${selectedTaskForFile.name}` : ''}
      >
        <form onSubmit={handleSaveFile} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              اسم النسخة الملف المعماري *
            </label>
            <input
              type="text"
              required
              value={fileForm.name}
              onChange={(e) => setFileForm({ ...fileForm, name: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                رمز الإصدار (Version)
              </label>
              <input
                type="text"
                value={fileForm.version}
                onChange={(e) => setFileForm({ ...fileForm, version: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B] font-mono font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                نوع الملف
              </label>
              <select
                value={fileForm.fileType}
                onChange={(e) => setFileForm({ ...fileForm, fileType: e.target.value as DesignFile['fileType'] })}
                className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
              >
                <option value="3D Render">رندر 3D ثلاثي الأبعاد</option>
                <option value="CAD Drawing">مخطط CAD تنفيذي</option>
                <option value="Specification">كراسة المواصفات والخامات</option>
                <option value="Moodboard">لوحة المواد Moodboard</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => setIsAddFileOpen(false)}
              className="px-4 py-2 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] rounded-lg transition-colors"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold text-[#F3EEE4] bg-[#008B8B] hover:bg-[#0F766E] rounded-lg transition-colors shadow-sm"
            >
              حفظ الإصدار
            </button>
          </div>
        </form>
      </Modal>

      {/* FILE PREVIEW MODAL */}
      {previewFile && (
        <Modal
          isOpen={!!previewFile}
          onClose={() => setPreviewFile(null)}
          title={`${previewFile.name} (${previewFile.version})`}
          subtitle={previewFile.fileTypeAr}
          maxWidth="2xl"
        >
          <div className="space-y-4">
            <div className="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-black max-h-[60vh]">
              <img src={previewFile.url} alt={previewFile.name} className="w-full h-full object-contain max-h-[60vh] mx-auto" />
            </div>
          </div>
        </Modal>
      )}

      {/* CONFIRM DELETE TASK */}
      <ConfirmDialog
        isOpen={!!taskToDelete}
        onClose={() => setTaskToDelete(null)}
        onConfirm={() => {
          if (taskToDelete) {
            deleteDesignTask(taskToDelete.id);
            onShowToast(language === 'ar' ? 'تم حذف المهمة التصميمية' : 'Design task deleted');
            setTaskToDelete(null);
          }
        }}
        title="تأكيد حذف المهمة"
        message={`هل أنت تأكد من حذف المهمة "${taskToDelete?.name}"؟`}
        confirmLabel="حذف المهمة"
        variant="danger"
      />
    </div>
  );
};
