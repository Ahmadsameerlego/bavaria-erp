import React, { useEffect } from 'react';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'warning' | 'error' | 'info';

interface ToastProps {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  onClose: (id: string) => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  id,
  type,
  title,
  message,
  onClose,
  duration = 4000
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, duration);
    return () => clearTimeout(timer);
  }, [id, duration, onClose]);

  const config = {
    success: {
      icon: CheckCircle2,
      border: 'border-emerald-500/30',
      bg: 'bg-emerald-500/10 dark:bg-emerald-950/40',
      text: 'text-emerald-800 dark:text-emerald-200',
      iconColor: 'text-emerald-600 dark:text-emerald-400'
    },
    warning: {
      icon: AlertTriangle,
      border: 'border-amber-500/30',
      bg: 'bg-amber-500/10 dark:bg-amber-950/40',
      text: 'text-amber-800 dark:text-amber-200',
      iconColor: 'text-amber-600 dark:text-amber-400'
    },
    error: {
      icon: AlertCircle,
      border: 'border-rose-500/30',
      bg: 'bg-rose-500/10 dark:bg-rose-950/40',
      text: 'text-rose-800 dark:text-rose-200',
      iconColor: 'text-rose-600 dark:text-rose-400'
    },
    info: {
      icon: Info,
      border: 'border-burgundy/30',
      bg: 'bg-[#008B8B]/10 dark:bg-[#008B8B]/30',
      text: 'text-[#008B8B] dark:text-[#F3EEE4]',
      iconColor: 'text-[#008B8B] dark:text-[#F3EEE4]'
    }
  }[type];

  const IconComponent = config.icon;

  return (
    <div
      className={`flex items-start gap-3 p-4 rounded-xl border ${config.border} ${config.bg} shadow-lg backdrop-blur-md min-w-[300px] max-w-md animate-fade-in transition-all`}
      role="alert"
    >
      <IconComponent className={`w-5 h-5 shrink-0 mt-0.5 ${config.iconColor}`} />
      <div className="flex-1">
        <h4 className={`text-sm font-semibold ${config.text}`}>{title}</h4>
        {message && (
          <p className="text-xs opacity-80 mt-1 leading-relaxed">{message}</p>
        )}
      </div>
      <button
        onClick={() => onClose(id)}
        className="p-1 rounded-md text-current opacity-60 hover:opacity-100 transition-opacity"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
