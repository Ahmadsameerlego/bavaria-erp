import React from 'react';
import { AlertTriangle, Info, AlertCircle, Trash2 } from 'lucide-react';
import { Modal } from './Modal';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'warning' | 'info';
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'تأكيد الإجراء',
  cancelLabel = 'إلغاء',
  variant = 'danger'
}) => {
  const variantConfig = {
    danger: {
      icon: Trash2,
      iconBg: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
      btnBg: 'bg-rose-600 hover:bg-rose-700 text-white'
    },
    warning: {
      icon: AlertTriangle,
      iconBg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
      btnBg: 'bg-amber-600 hover:bg-amber-700 text-white'
    },
    info: {
      icon: Info,
      iconBg: 'bg-[#5A0718]/10 text-[#5A0718] dark:text-[#F3EEE4] border-[#5A0718]/20',
      btnBg: 'bg-[#5A0718] hover:bg-[#72091F] text-[#F3EEE4]'
    }
  }[variant];

  const IconComponent = variantConfig.icon;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="md">
      <div className="space-y-4 text-right">
        <div className="flex items-start gap-3 p-4 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
          <div className={`p-2.5 rounded-xl border ${variantConfig.iconBg} shrink-0`}>
            <IconComponent className="w-5 h-5" />
          </div>
          <p className="text-xs text-[var(--text-main)] leading-relaxed mt-1">
            {message}
          </p>
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] rounded-lg transition-colors cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`px-5 py-2 text-xs font-semibold rounded-lg transition-colors shadow-sm cursor-pointer ${variantConfig.btnBg}`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  );
};
