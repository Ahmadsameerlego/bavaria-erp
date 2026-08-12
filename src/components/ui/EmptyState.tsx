import React from 'react';
import { Layers } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
  icon
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-base)]">
      <div className="w-14 h-14 rounded-2xl bg-[#008B8B]/10 dark:bg-white/5 flex items-center justify-center text-[#008B8B] dark:text-[#F3EEE4] mb-4">
        {icon || <Layers className="w-7 h-7 stroke-[1.5]" />}
      </div>
      <h3 className="text-base font-bold text-[var(--text-main)] mb-1">{title}</h3>
      <p className="text-xs text-[var(--text-muted)] max-w-md leading-relaxed mb-6">
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#F3EEE4] bg-[#008B8B] hover:bg-[#0F766E] rounded-lg transition-colors shadow-sm"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};
