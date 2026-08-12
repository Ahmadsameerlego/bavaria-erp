import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { useLanguage } from '../../context/LanguageContext';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (msg: string) => void;
}

export const NewProjectModal: React.FC<NewProjectModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    code: 'PRJ-2026-005',
    name: '',
    clientName: 'شركة النخبة العقارية للتطوير',
    category: 'Interior Design',
    budget: '',
    startDate: '',
    expectedCompletion: '',
    location: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;
    onSuccess(t('successProjectMsg'));
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t('createProjectTitle')}
      subtitle="تجهيز السجل الهندسي للمشروع وإسناده لفريق التصميم"
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              {t('projectCodeHeader')}
            </label>
            <input
              type="text"
              readOnly
              value={formData.code}
              className="w-full px-3 py-2 text-xs font-mono bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-lg text-[var(--text-muted)] cursor-not-allowed"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              {t('categoryHeader')}
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            >
              <option value="Interior Design">{t('catInteriorDesign')}</option>
              <option value="Architecture">{t('catArchitecture')}</option>
              <option value="Decoration">{t('catDecoration')}</option>
              <option value="Turnkey Construction">{t('catTurnkey')}</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            {t('projectNameHeader')} *
          </label>
          <input
            type="text"
            required
            placeholder="مثال: فيلّا الياسمين السكنية - طراز مودرن"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              {t('clientHeader')}
            </label>
            <select
              value={formData.clientName}
              onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            >
              <option value="شركة النيل للتطوير العقاري">شركة النيل للتطوير العقاري</option>
              <option value="المهندس أحمد فؤاد الشريف">المهندس أحمد فؤاد الشريف</option>
              <option value="الدكتور شريف منصور">الدكتور شريف منصور</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              الميزانية التقديرية (ج.م)
            </label>
            <input
              type="number"
              placeholder="5,000,000"
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              تاريخ البدء المخطط
            </label>
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
              {t('expectedCompletionHeader')}
            </label>
            <input
              type="date"
              value={formData.expectedCompletion}
              onChange={(e) => setFormData({ ...formData, expectedCompletion: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-[var(--border-subtle)] mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] rounded-lg transition-colors"
          >
            {t('cancel')}
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xs font-semibold text-[#F3EEE4] bg-[#008B8B] hover:bg-[#0F766E] rounded-lg transition-colors shadow-sm"
          >
            {t('save')}
          </button>
        </div>
      </form>
    </Modal>
  );
};
