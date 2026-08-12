import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  footer,
  maxWidth = 'lg'
}) => {
  // Lock body scroll when modal is open so the background page never scrolls
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const widthClass = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl'
  }[maxWidth];

  const modalContent = (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 overflow-hidden">
      {/* Backdrop Overlay - Covers Entire Screen Viewport */}
      <div
        className="absolute inset-0 bg-[#12090C]/80 backdrop-blur-sm transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Modal Card - 100% Decoupled from Layout, Strictly Viewport Centered */}
      <div
        className={`relative z-10 w-full ${widthClass} max-h-[85vh] sm:max-h-[88vh] flex flex-col bg-[var(--bg-surface)] text-[var(--text-main)] rounded-2xl border border-[var(--border-strong)] shadow-2xl overflow-hidden text-right animate-fade-in`}
        role="dialog"
        aria-modal="true"
      >
        {/* Fixed Header */}
        <div className="shrink-0 flex items-center justify-between px-6 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-base)]">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#5A0718] dark:text-[#F3EEE4] tracking-tight">
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs text-[var(--text-muted)] mt-0.5">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[#5A0718] hover:bg-[var(--bg-surface-hover)] transition-colors cursor-pointer shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body - min-h-0 allows flex-1 to scroll cleanly inside fixed modal card */}
        <div className="flex-1 min-h-0 overflow-y-auto p-6 space-y-4 custom-scrollbar">
          {children}
        </div>

        {/* Optional Fixed Action Footer */}
        {footer && (
          <div className="shrink-0 px-6 py-3.5 border-t border-[var(--border-subtle)] bg-[var(--bg-base)] flex items-center justify-end gap-3">
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  // Render directly into document.body using React DOM Portal to break completely free of layout hierarchy
  return createPortal(modalContent, document.body);
};
