import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Clock,
  Camera,
  Layers,
  Eye,
  MessageSquare,
  Sparkles,
  Download,
  Coins,
  ShieldCheck,
  HelpCircle,
  ChevronRight,
  ChevronLeft,
  FileText
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Modal } from '../../components/ui/Modal';
import { DesignFile } from '../../types';

interface ClientPortalPageProps {
  onShowToast: (title: string, message?: string) => void;
}

export const ClientPortalPage: React.FC<ClientPortalPageProps> = ({ onShowToast }) => {
  const { language } = useLanguage();
  const { user } = useAuth();
  const { projects, stages, designFiles, sitePhotos, siteUpdates, certificates, getProjectFinancials, setApprovedVersion } = useApp();

  // Find Villa Ahmed project or default client project
  const clientProject = projects.find(p => p.code === 'PRJ-2026-001') || projects[0];

  const [previewFile, setPreviewFile] = useState<DesignFile | null>(null);
  const [revisionFile, setRevisionFile] = useState<DesignFile | null>(null);
  const [revisionComment, setRevisionComment] = useState('');
  const [fileCommentsHistory, setFileCommentsHistory] = useState<Record<string, string[]>>({
    'file-1': ['رجاء تعديل إضاءة الريسبشن الجانبية لزيادة الدفء (Warm White 3000K)']
  });

  // Client Restricted Data
  const projectStagesList = stages.filter(s => s.projectId === clientProject.id);
  const currentStage = projectStagesList.find(s => s.status === 'In Progress') || projectStagesList[1] || projectStagesList[0];
  const nextStage = projectStagesList.find(s => s.status === 'Not Started') || projectStagesList[2];

  const projectDesignFiles = designFiles.filter(f => f.projectId === clientProject.id);
  const projectSitePhotos = sitePhotos.filter(p => p.projectId === clientProject.id);
  const latestSiteUpdate = siteUpdates.filter(u => u.projectId === clientProject.id)[0];

  // Client Payment Summary calculations
  const fin = getProjectFinancials(clientProject.id);
  const totalPaidByClient = fin.collectedAmount;
  const outstandingClientAmount = fin.outstandingReceivables;

  const handleRequestRevisionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revisionFile || !revisionComment.trim()) return;

    const existing = fileCommentsHistory[revisionFile.id] || [];
    setFileCommentsHistory({
      ...fileCommentsHistory,
      [revisionFile.id]: [revisionComment, ...existing]
    });

    onShowToast(
      language === 'ar' ? 'تم إرسال طلب التعديل لفريق التصميم بنجاح!' : 'Revision request submitted to design team!'
    );

    setRevisionFile(null);
    setRevisionComment('');
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Welcome Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#008B8B] via-[#0F766E] to-[#2B020B] text-[#F3EEE4] shadow-xl relative overflow-hidden border border-[#0F766E]/30">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold tracking-wide uppercase mb-3 backdrop-blur-xs border border-white/15 text-[#F3EEE4]">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>BAVARIA Client Portal • البوابة المخصصة للمالك</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-[#F3EEE4]">
              مرحباً بك، {user?.name || 'العميل العزيز'}
            </h2>
            <p className="text-xs sm:text-sm text-white/80 mt-2 max-w-xl leading-relaxed">
              تابع مستجدات وتصاميم ونسب إنجاز مشروعك المعماري لحظة بلحظة وبكل شفافية.
            </p>
          </div>

          <div className="px-5 py-4 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md text-right space-y-1">
            <div className="text-[10px] text-amber-200 font-semibold">المشروع الحالي:</div>
            <div className="text-base font-bold text-white">{clientProject.name}</div>
            <div className="text-xs font-mono text-white/70">{clientProject.code} • {clientProject.location}</div>
          </div>
        </div>
      </div>

      {/* PROJECT PROGRESS & STAGE SNAPSHOT (3 CARDS) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Progress Gauge */}
        <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xs space-y-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--text-muted)]">نسبة إنجاز المشروع الإجمالية</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-500/10 text-emerald-600">
              {clientProject.progress}%
            </span>
          </div>

          <div className="space-y-2">
            <div className="text-3xl font-bold font-mono text-[#008B8B] dark:text-[#F3EEE4]">
              {clientProject.progress}%
            </div>
            <div className="w-full bg-black/10 dark:bg-white/10 h-3 rounded-full overflow-hidden">
              <div className="bg-[#008B8B] dark:bg-[#F3EEE4] h-full rounded-full transition-all duration-1000" style={{ width: `${clientProject.progress}%` }} />
            </div>
          </div>

          <div className="text-[11px] text-[var(--text-muted)] pt-2 border-t border-[var(--border-subtle)]">
            حالة المشروع: <strong className="text-[var(--text-main)]">{clientProject.statusAr}</strong>
          </div>
        </div>

        {/* Current Stage */}
        <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xs space-y-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--text-muted)]">المرحلة التنفيذية الحالية</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-600">
              قيد التنفيذ
            </span>
          </div>

          <div className="space-y-1">
            <div className="text-lg font-bold text-[var(--text-main)]">{currentStage?.name || 'الأعمال التنفيذية'}</div>
            <div className="text-xs text-[var(--text-muted)] font-mono">
              تاريخ البداية: {currentStage?.startDate || '2026-06-01'}
            </div>
          </div>

          <div className="text-[11px] text-[var(--text-muted)] pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between">
            <span>إنجاز المرحلة:</span>
            <span className="font-mono font-bold text-[#008B8B] dark:text-[#F3EEE4]">{currentStage?.progress || 50}%</span>
          </div>
        </div>

        {/* Next Milestone */}
        <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xs space-y-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--text-muted)]">المرحلة القادمة المتوقعة</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-500/10 text-blue-600">
              جدول التسليم
            </span>
          </div>

          <div className="space-y-1">
            <div className="text-lg font-bold text-[var(--text-main)]">{nextStage?.name || 'أعمال التشطيبات والديكورات'}</div>
            <div className="text-xs text-[var(--text-muted)] font-mono">
              الموعد المتوقع: {nextStage?.startDate || '2026-09-15'}
            </div>
          </div>

          <div className="text-[11px] text-[var(--text-muted)] pt-2 border-t border-[var(--border-subtle)]">
            التسليم النهائي المتوقع: <strong className="font-mono text-[var(--text-main)]">{clientProject.expectedCompletion}</strong>
          </div>
        </div>
      </div>

      {/* RECENT DAILY SITE UPDATE */}
      {latestSiteUpdate && (
        <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#008B8B] dark:text-[#F3EEE4]" />
              <h3 className="text-sm font-bold text-[var(--text-main)]">آخر تقرير موقعي ومستجدات التنفيذ</h3>
            </div>
            <span className="text-xs font-mono text-[var(--text-muted)]">{latestSiteUpdate.date}</span>
          </div>

          <div className="flex items-start gap-3">
            <img src={latestSiteUpdate.engineerAvatar} alt="" className="w-9 h-9 rounded-full object-cover border border-[#008B8B]" />
            <div className="space-y-1">
              <div className="text-xs font-bold text-[var(--text-main)]">{latestSiteUpdate.engineerName} (مهندس الموقع)</div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">{latestSiteUpdate.summary}</p>
            </div>
          </div>
        </div>
      )}

      {/* APPROVED DESIGNS & 3D RENDERS GALLERY (CLIENT APPROVAL WORKFLOW) */}
      <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
          <div>
            <h3 className="text-sm font-bold text-[var(--text-main)]">معرض التصاميم ورندرات الـ 3D الخاصة بمشروعك</h3>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">يمكنك الاطلاع على اللوحات، اعتمادها، أو طلب تعديلات مباشرة من فريق التصميم</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#008B8B]/10 text-[#008B8B] dark:text-[#F3EEE4] text-xs font-bold font-mono">
            {projectDesignFiles.length} لوحة معمارية
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projectDesignFiles.map(file => {
            const comments = fileCommentsHistory[file.id] || [];

            return (
              <div key={file.id} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] overflow-hidden space-y-3 flex flex-col justify-between">
                <div>
                  <div className="relative h-48 bg-black overflow-hidden group cursor-pointer" onClick={() => setPreviewFile(file)}>
                    <img src={file.previewImage || file.url} alt={file.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-3 py-1.5 rounded-lg bg-white/90 text-black text-xs font-bold flex items-center gap-1.5">
                        <Eye className="w-4 h-4" />
                        <span>تكبير اللوحة</span>
                      </span>
                    </div>

                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#008B8B] text-[#F3EEE4] text-[10px] font-mono font-bold">
                      {file.version}
                    </div>

                    {file.isApproved && (
                      <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-emerald-600 text-white text-[10px] font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>لوحة معتمدة ✓</span>
                      </div>
                    )}
                  </div>

                  <div className="p-4 space-y-2">
                    <div className="text-xs font-bold text-[var(--text-main)]">{file.name}</div>
                    <div className="text-[10px] text-[var(--text-muted)]">{file.fileTypeAr}</div>

                    {/* Comments History Preview */}
                    {comments.length > 0 && (
                      <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[10px] text-amber-800 dark:text-amber-300 space-y-1">
                        <div className="font-bold flex items-center gap-1">
                          <MessageSquare className="w-3 h-3" />
                          <span>طلب تعديل سابق من المالك:</span>
                        </div>
                        <p className="italic">"{comments[0]}"</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Client Approval & Revision Action Buttons */}
                <div className="p-4 pt-0 flex items-center gap-2">
                  <button
                    onClick={() => {
                      setApprovedVersion(file.id, !file.isApproved);
                      onShowToast(!file.isApproved ? 'شغفنا خدمتكم! تم تسليم اعتماد اللوحة لفريق العمل.' : 'تم إلغاء الاعتماد.');
                    }}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                      file.isApproved
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-[#008B8B] text-white hover:bg-[#0F766E]'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{file.isApproved ? 'معتمدة من طرفك ✓' : 'اعتماد اللوحة'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setRevisionFile(file);
                      setRevisionComment('');
                    }}
                    className="px-3 py-2 rounded-xl text-xs font-bold text-[var(--text-main)] bg-[var(--bg-surface)] border border-[var(--border-strong)] hover:border-[#008B8B] transition-all cursor-pointer flex items-center gap-1"
                    title="طلب تعديل"
                  >
                    <MessageSquare className="w-4 h-4 text-amber-600" />
                    <span>طلب تعديل</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RECENT SITE PHOTOS GALLERY */}
      <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
          <div className="flex items-center gap-2">
            <Camera className="w-4 h-4 text-[#008B8B] dark:text-[#F3EEE4]" />
            <h3 className="text-sm font-bold text-[var(--text-main)]">توثيق صور الموقع والمرحلة الميدانية</h3>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {projectSitePhotos.map(pho => (
            <div key={pho.id} className="h-32 rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-black group relative">
              <img src={pho.url} alt={pho.caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              <div className="absolute bottom-0 inset-x-0 p-1.5 bg-gradient-to-t from-black/90 to-transparent text-[10px] text-white font-semibold truncate">
                {pho.caption}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CLEAN PAYMENT SUMMARY (RESTRICTED TO CLIENT SIDE ONLY) */}
      <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
          <div className="flex items-center gap-2">
            <Coins className="w-4 h-4 text-emerald-600" />
            <h3 className="text-sm font-bold text-[var(--text-main)]">ملخص الدفعات والحساب المالي للعميل</h3>
          </div>
          <span className="text-xs text-[var(--text-muted)]">إفصاح محمي خاص بالمالك</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-1">
            <div className="text-xs font-semibold text-[var(--text-muted)]">إجمالي قيمة العقد المعتمد</div>
            <div className="text-lg font-bold font-mono text-[var(--text-main)]">{clientProject.contractValue.toLocaleString()} ج.م</div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
            <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">إجمالي السداد والتحصيلات المسجلة</div>
            <div className="text-lg font-bold font-mono text-emerald-600 dark:text-emerald-400">{totalPaidByClient.toLocaleString()} ج.م</div>
          </div>

          <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 space-y-1">
            <div className="text-xs font-semibold text-blue-700 dark:text-blue-300">المتبقي على المستخلصات القادمة</div>
            <div className="text-lg font-bold font-mono text-blue-600 dark:text-blue-400">{outstandingClientAmount.toLocaleString()} ج.م</div>
          </div>
        </div>
      </div>

      {/* REQUEST REVISION MODAL */}
      {revisionFile && (
        <Modal
          isOpen={!!revisionFile}
          onClose={() => setRevisionFile(null)}
          title="تقديم طلب تعديل على اللوحة المعمارية"
          subtitle={`اللوحة: ${revisionFile.name} (${revisionFile.version})`}
        >
          <form onSubmit={handleRequestRevisionSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                اكتب ملاحظاتك وتفاصيل التعديل المطلوب لمهندسي التصميم *
              </label>
              <textarea
                rows={4}
                required
                placeholder="مثال: برجاء تعديل توزيع إضاءة الليد بالمجلس وزيادة درجات الإضاءة الدافئة، وتغيير رخام المدخل..."
                value={revisionComment}
                onChange={(e) => setRevisionComment(e.target.value)}
                className="w-full p-3 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg text-[var(--text-main)] focus:outline-none focus:border-[#008B8B]"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => setRevisionFile(null)}
                className="px-4 py-2 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] rounded-lg cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-bold text-white bg-[#008B8B] hover:bg-[#0F766E] rounded-lg transition-colors shadow-sm cursor-pointer"
              >
                إرسال طلب التعديل للمهندسين
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* PREVIEW IMAGE LIGHTBOX MODAL */}
      {previewFile && (
        <Modal
          isOpen={!!previewFile}
          onClose={() => setPreviewFile(null)}
          title={`${previewFile.name} (${previewFile.version})`}
          subtitle="معاينة عالية الدقة"
          maxWidth="2xl"
        >
          <div className="rounded-xl overflow-hidden bg-black max-h-[70vh]">
            <img src={previewFile.url} alt={previewFile.name} className="w-full h-full object-contain max-h-[70vh] mx-auto" />
          </div>
        </Modal>
      )}
    </div>
  );
};
