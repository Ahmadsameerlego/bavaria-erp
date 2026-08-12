import React from 'react';

interface StatusBadgeProps {
  status: string;
  variant?: 'project' | 'task' | 'priority';
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, variant = 'project', size = 'md' }) => {
  const getBadgeStyle = () => {
    switch (status) {
      case 'In Design':
      case 'قيد التصميم المعماري':
      case 'قيد التصميم':
        return 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20';
      
      case 'Execution':
      case 'قيد التنفيذ والموقعي':
      case 'قيد التنفيذ':
      case 'In Progress':
        return 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20';

      case 'Completed':
      case 'مكتمل ومسلم':
      case 'مكتملة':
        return 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20';

      case 'Pending Approval':
      case 'بانتظار اعتماد المالك':
      case 'معلقة':
      case 'Pending':
        return 'bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/20';

      case 'High':
      case 'عالية':
        return 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20';

      case 'Medium':
      case 'متوسطة':
        return 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20';

      case 'Low':
      case 'منخفضة':
        return 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/20';

      default:
        return 'bg-gray-500/10 text-gray-700 dark:text-gray-300 border-gray-500/20';
    }
  };

  const px = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs';

  return (
    <span className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${px} ${getBadgeStyle()}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-75" />
      {status}
    </span>
  );
};
