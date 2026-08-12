import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Bell,
  Sun,
  Moon,
  Globe,
  User as UserIcon,
  Settings as SettingsIcon,
  LogOut,
  ChevronDown,
  CheckCheck,
  Menu
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { MOCK_NOTIFICATIONS } from '../../data/mockData';
import { NotificationItem, RoutePath } from '../../types';

interface TopbarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
  onOpenSearch: () => void;
  onToggleMobileSidebar: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({
  currentRoute,
  onNavigate,
  onOpenSearch,
  onToggleMobileSidebar
}) => {
  const { t, language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  const [notifications, setNotifications] = useState<NotificationItem[]>(MOCK_NOTIFICATIONS);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setIsNotifOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const routeTitleKeyMap: Record<string, keyof typeof import('../../i18n/translations').translations['ar']> = {
    '/dashboard': 'dashboard',
    '/projects': 'projects',
    '/design': 'design',
    '/tasks': 'tasks',
    '/expenses': 'expenses',
    '/procurement': 'procurement',
    '/treasury': 'treasury',
    '/invoices': 'invoices',
    '/employees': 'employees',
    '/attendance': 'attendance',
    '/clients': 'clients',
    '/client-portal': 'clientPortal',
    '/reports': 'reports',
    '/settings': 'settings'
  };

  const pageTitle = routeTitleKeyMap[currentRoute] ? t(routeTitleKeyMap[currentRoute]) : t('dashboard');

  return (
    <header className="sticky top-0 z-30 h-16 bg-[var(--bg-surface)]/90 backdrop-blur-md border-b border-[var(--border-subtle)] px-4 sm:px-6 flex items-center justify-between transition-colors">
      {/* Left / Start Section: Title & Mobile Toggle */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileSidebar}
          className="lg:hidden p-2 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] transition-colors"
          aria-label="Toggle Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-base sm:text-lg font-bold text-[#5A0718] dark:text-[#F3EEE4] tracking-tight">
            {pageTitle}
          </h1>
          <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
            <span>{t('brandName')}</span>
            <span>/</span>
            <span className="font-medium text-[var(--text-main)]">{pageTitle}</span>
          </div>
        </div>
      </div>

      {/* Right / End Section: Controls & Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Global Search Button */}
        <button
          onClick={onOpenSearch}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs text-[var(--text-muted)] hover:border-[#5A0718]/40 hover:text-[var(--text-main)] transition-colors"
        >
          <Search className="w-4 h-4 text-[#5A0718] dark:text-[#F3EEE4] shrink-0" />
          <span className="hidden sm:inline-block max-w-[180px] lg:max-w-[240px] truncate">{t('searchPlaceholder')}</span>
          <kbd className="hidden md:inline-block text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] shrink-0">
            ⌘K
          </kbd>
        </button>

        {/* Notifications Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="relative p-2 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-main)] transition-colors"
            title={t('notifications')}
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#5A0718] dark:bg-rose-500 animate-pulse" />
            )}
          </button>

          {isNotifOpen && (
            <div className="absolute top-full left-0 rtl:left-0 ltr:right-0 mt-2 w-80 sm:w-96 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-strong)] shadow-xl z-50 overflow-hidden animate-fade-in">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-base)]">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-[var(--text-main)]">{t('notifications')}</h4>
                  {unreadCount > 0 && (
                    <span className="px-1.5 py-0.5 text-[10px] font-semibold text-[#F3EEE4] bg-[#5A0718] rounded-full">
                      {unreadCount}
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-[11px] text-[#5A0718] dark:text-[#F3EEE4] hover:underline flex items-center gap-1 font-medium"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    {t('markAllRead')}
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-[var(--border-subtle)]">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-xs text-[var(--text-muted)]">
                    {t('noNotifications')}
                  </div>
                ) : (
                  notifications.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => markAsRead(item.id)}
                      className={`p-3 text-right cursor-pointer transition-colors ${
                        !item.read ? 'bg-[#5A0718]/5 dark:bg-white/5' : 'hover:bg-[var(--bg-surface-hover)]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-main)]">
                        <span>{language === 'ar' ? item.title : item.titleEn}</span>
                        <span className="text-[10px] font-normal text-[var(--text-muted)]">
                          {item.timestamp}
                        </span>
                      </div>
                      <p className="text-[11px] text-[var(--text-muted)] mt-1 leading-relaxed">
                        {language === 'ar' ? item.message : item.messageEn}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Language Switcher */}
        <button
          onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-surface-hover)] transition-colors border border-[var(--border-subtle)]"
          title="Switch Language"
        >
          <Globe className="w-4 h-4 text-[#5A0718] dark:text-[#F3EEE4]" />
          <span>{language === 'ar' ? 'English' : 'العربية'}</span>
        </button>

        {/* Theme Switcher */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-main)] transition-colors"
          title={theme === 'light' ? t('darkMode') : t('lightMode')}
        >
          {theme === 'light' ? (
            <Moon className="w-4 h-4 text-[#5A0718]" />
          ) : (
            <Sun className="w-4 h-4 text-[#F3EEE4]" />
          )}
        </button>

        {/* Vertical Divider */}
        <div className="h-5 w-px bg-[var(--border-subtle)] mx-1" />

        {/* User Profile Menu */}
        <div className="relative" ref={userMenuRef}>
          <button
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            className="flex items-center gap-2 p-1 rounded-lg hover:bg-[var(--bg-surface-hover)] transition-colors"
          >
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100'}
              alt={user?.name}
              className="w-8 h-8 rounded-lg object-cover border border-[#5A0718]/30"
            />
            <div className="hidden md:block text-right">
              <div className="text-xs font-bold text-[var(--text-main)] leading-none">
                {language === 'ar' ? user?.name : user?.nameEn}
              </div>
              <div className="text-[10px] text-[var(--text-muted)] mt-0.5 max-w-[130px] truncate">
                {language === 'ar' ? user?.role : user?.roleEn}
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)] hidden sm:block" />
          </button>

          {isUserMenuOpen && (
            <div className="absolute top-full left-0 rtl:left-0 ltr:right-0 mt-2 w-56 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-strong)] shadow-xl z-50 overflow-hidden animate-fade-in p-1">
              <div className="px-3 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-base)] rounded-t-lg">
                <p className="text-xs font-bold text-[var(--text-main)]">
                  {language === 'ar' ? user?.name : user?.nameEn}
                </p>
                <p className="text-[10px] text-[var(--text-muted)] mt-0.5">{user?.email}</p>
              </div>

              <div className="py-1">
                <button
                  onClick={() => {
                    onNavigate('/settings');
                    setIsUserMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-[var(--text-main)] hover:bg-[var(--bg-surface-hover)] rounded-lg transition-colors text-right"
                >
                  <UserIcon className="w-4 h-4 text-[#5A0718] dark:text-[#F3EEE4]" />
                  <span>{t('profile')}</span>
                </button>
                <button
                  onClick={() => {
                    onNavigate('/settings');
                    setIsUserMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-[var(--text-main)] hover:bg-[var(--bg-surface-hover)] rounded-lg transition-colors text-right"
                >
                  <SettingsIcon className="w-4 h-4 text-[#5A0718] dark:text-[#F3EEE4]" />
                  <span>{t('preferences')}</span>
                </button>
              </div>

              <div className="border-t border-[var(--border-subtle)] pt-1">
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors text-right"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{t('logout')}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
