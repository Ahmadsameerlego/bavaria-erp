import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { MapPin, Navigation, Clock, ShieldCheck, UserCheck } from 'lucide-react';

interface CheckInModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string;
  onSuccess: (msg: string) => void;
}

export const CheckInModal: React.FC<CheckInModalProps> = ({
  isOpen,
  onClose,
  projectId,
  onSuccess
}) => {
  const { t, language } = useLanguage();
  const { projects, employees, checkInWorker } = useApp();

  const project = projects.find(p => p.id === projectId) || projects[0];
  const assignedWorkers = employees.filter(e => e.currentProjectId === project.id || e.status === 'Available');

  const [selectedWorkerId, setSelectedWorkerId] = useState<string>(() => {
    return assignedWorkers[0]?.id || employees[0]?.id || '';
  });

  const now = new Date();
  const timeString = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
  const mockCoordinates = '30.0274° N, 31.4913° E';

  const handleCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedWorkerId) return;

    checkInWorker(
      selectedWorkerId,
      project.id,
      `${project.name} - ${project.location}`,
      mockCoordinates
    );

    const worker = employees.find(e => e.id === selectedWorkerId);
    onSuccess(
      language === 'ar'
        ? `تم إثبات حضور ${worker?.name || 'العامل'} بموقع ${project.name} بنجاح!`
        : `Check-in recorded for ${worker?.nameEn || 'Worker'} at ${project.nameEn}!`
    );
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="إثبات حضور بالموقع (Mock GPS Check-in)"
      subtitle="تسجيل الحضور الموقع المربوط بالنطاق الجغرافي للمشروع"
    >
      <form onSubmit={handleCheckIn} className="space-y-4">
        {/* Project Target Info */}
        <div className="p-3.5 rounded-xl bg-[#008B8B]/5 dark:bg-white/5 border border-[#008B8B]/15 space-y-1">
          <div className="text-[11px] font-semibold text-[var(--text-muted)]">المشروع المستهدف:</div>
          <div className="text-xs font-bold text-[var(--text-main)]">{project.name}</div>
          <div className="text-[11px] text-[var(--text-muted)] flex items-center gap-1 font-mono">
            <MapPin className="w-3.5 h-3.5 text-[#008B8B] dark:text-[#F3EEE4]" />
            <span>{project.location}</span>
          </div>
        </div>

        {/* Worker Selector */}
        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            اختر العامل / الفني المراد إثبات حضوره *
          </label>
          <select
            value={selectedWorkerId}
            onChange={(e) => setSelectedWorkerId(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
          >
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.name} ({emp.roleAr}) — {emp.statusAr}
              </option>
            ))}
          </select>
        </div>

        {/* Simulated GPS Verification Card */}
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-2 text-xs">
          <div className="flex items-center justify-between font-bold text-emerald-700 dark:text-emerald-300">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>البصمة الجغرافية مأكّدة (GPS Location Verified 🟢)</span>
            </div>
            <span className="font-mono text-[11px] bg-emerald-500/20 px-2 py-0.5 rounded">
              ضمن النطاق المسموح (Within Radius)
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] text-[var(--text-muted)] pt-1 border-t border-emerald-500/20">
            <div className="flex items-center gap-1 font-mono">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span>الوقت: <strong>{timeString}</strong></span>
            </div>
            <div className="flex items-center gap-1 font-mono">
              <Navigation className="w-3.5 h-3.5 text-emerald-600" />
              <span>الإحداثيات: <strong>{mockCoordinates}</strong></span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] rounded-lg transition-colors cursor-pointer"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors shadow-sm cursor-pointer flex items-center gap-1.5"
          >
            <UserCheck className="w-4 h-4" />
            <span>تأكيد وتسجيل الحضور الآن</span>
          </button>
        </div>
      </form>
    </Modal>
  );
};
