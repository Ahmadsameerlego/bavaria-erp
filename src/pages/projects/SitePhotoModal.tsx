import React, { useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';

interface SitePhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string;
  siteUpdateId?: string;
  onSuccess: (msg: string) => void;
}

export const SitePhotoModal: React.FC<SitePhotoModalProps> = ({
  isOpen,
  onClose,
  projectId,
  siteUpdateId,
  onSuccess
}) => {
  const { t, language } = useLanguage();
  const { addSitePhoto } = useApp();

  const [formData, setFormData] = useState({
    url: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&q=80&w=800',
    caption: '',
    uploadedByName: 'م. كريم الشناوي'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.caption.trim()) return;

    addSitePhoto({
      projectId,
      siteUpdateId,
      url: formData.url,
      caption: formData.caption,
      uploadedByName: formData.uploadedByName
    });

    onSuccess(language === 'ar' ? 'تم إضافة الصورة التوثيقية بنجاح!' : 'Site photo uploaded!');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="إضافة صورة توثيقية للموقع (Site Photo)"
      subtitle="توثيق شواهد التنفيذ وجودة الأعمال الميدانية"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            عنوان وشرح الصورة التوثيقية *
          </label>
          <input
            type="text"
            required
            placeholder="مثال: معاينة التأسيس الكهربائي وتطابقها مع مخططات الـ CAD"
            value={formData.caption}
            onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
            رابط صورة التوثيق الموقعي (Demo Photo URL)
          </label>
          <input
            type="text"
            value={formData.url}
            onChange={(e) => setFormData({ ...formData, url: e.target.value })}
            className="w-full px-3 py-2 text-xs font-mono bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
          />
        </div>

        {/* Live Preview */}
        {formData.url && (
          <div className="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-black max-h-48">
            <img src={formData.url} alt="Preview" className="w-full h-full object-cover max-h-48" />
          </div>
        )}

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
            className="px-5 py-2 text-xs font-semibold text-[#F3EEE4] bg-[#5A0718] hover:bg-[#72091F] rounded-lg transition-colors shadow-sm cursor-pointer"
          >
            إضافة الصورة
          </button>
        </div>
      </form>
    </Modal>
  );
};
