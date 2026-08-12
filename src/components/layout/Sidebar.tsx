import React from 'react';
import {
  LayoutDashboard,
  Building2,
  PenTool,
  CheckSquare,
  Receipt,
  ShoppingBag,
  Landmark,
  FileSpreadsheet,
  Users,
  CalendarCheck,
  UserCheck,
  Globe2,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  PieChart,
  FileText,
  Truck,
  FileCheck,
  Wallet,
  HardHat
} from 'lucide-react';
import { Logo } from '../common/Logo';
import { useLanguage } from '../../context/LanguageContext';
import { RoutePath } from '../../types';

interface SidebarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

interface CustomNavItem {
  id: string;
  route: RoutePath;
  labelAr: string;
  labelEn: string;
  icon: React.ElementType;
}

interface CustomNavSection {
  titleAr: string;
  titleEn: string;
  items: CustomNavItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentRoute,
  onNavigate,
  isCollapsed,
  onToggleCollapse,
  isMobileOpen,
  onCloseMobile
}) => {
  const { language, dir } = useLanguage();

  const navSections: CustomNavSection[] = [
    {
      titleAr: 'الرئيسية والتحكم',
      titleEn: 'MAIN NAVIGATION',
      items: [
        { id: 'dashboard', route: '/dashboard', labelAr: 'لوحة التحكم', labelEn: 'Dashboard', icon: LayoutDashboard }
      ]
    },
    {
      titleAr: 'إدارة المشروعات والتصميم',
      titleEn: 'WORK MANAGEMENT',
      items: [
        { id: 'projects', route: '/projects', labelAr: 'المشاريع والمجموعات', labelEn: 'Projects', icon: Building2 },
        { id: 'design', route: '/design', labelAr: 'التصميم والرندر', labelEn: 'Design', icon: PenTool },
        { id: 'tasks', route: '/tasks', labelAr: 'المهام المعمارية', labelEn: 'Tasks', icon: CheckSquare }
      ]
    },
    {
      titleAr: 'المالية والتوريدات (Finance & Claims)',
      titleEn: 'FINANCE & PROCUREMENT',
      items: [
        { id: 'finance-overview', route: '/finance-overview', labelAr: 'الملخص المالي والميزانيات', labelEn: 'Financial Overview', icon: PieChart },
        { id: 'certificates', route: '/certificates', labelAr: 'مستخلصات العملاء (Client Claims)', labelEn: 'Client Certificates', icon: FileCheck },
        { id: 'collections', route: '/collections', labelAr: 'تحصيلات العملاء (Collections)', labelEn: 'Client Collections', icon: Wallet },
        { id: 'contractor-payments', route: '/contractor-payments', labelAr: 'مستحقات وسداد المقاولين', labelEn: 'Contractor Payments', icon: HardHat },
        { id: 'purchase-requests', route: '/purchase-requests', labelAr: 'طلبات الشراء والاعتماد', labelEn: 'Purchase Requests', icon: FileText },
        { id: 'purchases', route: '/purchases', labelAr: 'أوامر الشراء والتوريد', labelEn: 'Purchases (POs)', icon: ShoppingBag },
        { id: 'expenses', route: '/expenses', labelAr: 'طلبات الصرف والنثريات', labelEn: 'Expense Requests', icon: Receipt },
        { id: 'suppliers', route: '/suppliers', labelAr: 'دليل الموردين', labelEn: 'Suppliers Directory', icon: Truck }
      ]
    },
    {
      titleAr: 'الكوادر والحضور',
      titleEn: 'PEOPLE & EXECUTION',
      items: [
        { id: 'employees', route: '/employees', labelAr: 'فريق العمل والعمالة', labelEn: 'Workforce', icon: Users },
        { id: 'attendance', route: '/attendance', labelAr: 'الحضور والبصمة (GPS)', labelEn: 'Site Check-ins', icon: CalendarCheck }
      ]
    },
    {
      titleAr: 'العملاء والمنظور',
      titleEn: 'CLIENT RELATIONS',
      items: [
        { id: 'clients', route: '/clients', labelAr: 'سجل العملاء', labelEn: 'Clients', icon: UserCheck },
        { id: 'client-portal', route: '/client-portal', labelAr: 'منظور العميل (Portal)', labelEn: 'Client Portal', icon: Globe2 }
      ]
    },
    {
      titleAr: 'التقارير والنظام',
      titleEn: 'SYSTEM & REPORTS',
      items: [
        { id: 'reports', route: '/reports', labelAr: 'التقارير الإدارية', labelEn: 'Reports', icon: BarChart3 },
        { id: 'settings', route: '/settings', labelAr: 'إعدادات المنظومة', labelEn: 'Settings', icon: Settings }
      ]
    }
  ];

  const CollapseIcon = dir === 'rtl'
    ? (isCollapsed ? ChevronLeft : ChevronRight)
    : (isCollapsed ? ChevronRight : ChevronLeft);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[var(--bg-sidebar)] text-[var(--text-on-burgundy)] border-l border-r border-teal-900/40 dark:border-slate-800 select-none transition-all duration-300">
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-white/10 shrink-0">
        {!isCollapsed ? (
          <div className="cursor-pointer" onClick={() => onNavigate('/dashboard')}>
            <Logo variant="horizontal" size="sm" lightOnDark={true} />
          </div>
        ) : (
          <div className="mx-auto cursor-pointer" onClick={() => onNavigate('/dashboard')}>
            <Logo variant="mark" size="sm" lightOnDark={true} />
          </div>
        )}

        <button
          onClick={onToggleCollapse}
          className="hidden lg:flex p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          <CollapseIcon className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto py-4 px-2 space-y-5 scrollbar-none">
        {navSections.map((section, idx) => (
          <div key={idx} className="space-y-1">
            {!isCollapsed && (
              <div className="px-3 text-[10px] font-bold tracking-wider text-white/40 uppercase mb-1.5 font-mono">
                {language === 'ar' ? section.titleAr : section.titleEn}
              </div>
            )}

            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = currentRoute === item.route;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.route);
                    if (isMobileOpen) onCloseMobile();
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-teal-700/30 text-white font-bold shadow-xs backdrop-blur-xs border border-teal-500/30'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`}
                  title={isCollapsed ? (language === 'ar' ? item.labelAr : item.labelEn) : undefined}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-teal-300' : 'text-white/80'}`} />
                  {!isCollapsed && (
                    <span className="truncate">{language === 'ar' ? item.labelAr : item.labelEn}</span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block h-screen sticky top-0 shrink-0 z-30 transition-all duration-300 ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />
          <aside className="relative w-72 max-w-[80vw] h-full z-10 animate-slide-in">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};
