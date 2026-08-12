import React from 'react';

interface LoadingSpinnerProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  fullScreen?: boolean;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  label = 'جاري التحميل المعماري...',
  size = 'md',
  fullScreen = false
}) => {
  const spinnerSize = {
    sm: 'w-5 h-5 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4'
  }[size];

  const content = (
    <div className="flex flex-col items-center justify-center p-6 text-center">
      <div
        className={`${spinnerSize} rounded-full border-t-[#5A0718] border-r-transparent border-b-[#5A0718]/30 border-l-transparent animate-spin`}
      />
      {label && (
        <span className="text-xs font-medium text-[var(--text-muted)] mt-3 tracking-wide">
          {label}
        </span>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-base)]/90 backdrop-blur-sm">
        {content}
      </div>
    );
  }

  return content;
};
