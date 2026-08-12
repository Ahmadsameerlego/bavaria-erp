import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { GlobalSearchModal } from './GlobalSearchModal';
import { Toast, ToastType } from '../ui/Toast';
import { RoutePath } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { Logo } from '../common/Logo';
import { LogOut, UserCheck, ShieldCheck } from 'lucide-react';

interface AppLayoutProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
  children: React.ReactNode;
}

interface ToastMessage {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ currentRoute, onNavigate, children }) => {
  const { user, logout } = useAuth();

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (title: string, message?: string, type: ToastType = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, title, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const isClient = user?.role === 'client';

  if (isClient) {
    return (
      <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-main)] transition-colors flex flex-col">
        {/* Client Portal Header */}
        <header className="h-16 bg-[#5A0718] text-[#F3EEE4] px-4 sm:px-8 flex items-center justify-between shadow-md border-b border-[#3A0410] shrink-0 sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <Logo variant="horizontal" size="sm" lightOnDark={true} />
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/10 text-amber-300 border border-white/15">
              Client Portal • منظور العميل
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 text-xs text-white">
              <UserCheck className="w-4 h-4 text-amber-300" />
              <span className="font-bold truncate max-w-[180px]">{user?.name}</span>
            </div>

            <button
              onClick={() => {
                logout();
                onNavigate('/login');
              }}
              className="p-2 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
              title="تسجيل الخروج"
            >
              <LogOut className="w-4 h-4 text-rose-300" />
              <span className="hidden sm:inline">خروج</span>
            </button>
          </div>
        </header>

        {/* Client Main Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {React.cloneElement(children as React.ReactElement, { onShowToast: addToast })}
        </main>

        {/* Toast Container */}
        <div className="fixed bottom-6 left-6 rtl:left-6 ltr:right-6 z-50 flex flex-col gap-3 pointer-events-none">
          {toasts.map((toast) => (
            <div key={toast.id} className="pointer-events-auto">
              <Toast
                id={toast.id}
                type={toast.type}
                title={toast.title}
                message={toast.message}
                onClose={removeToast}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[var(--bg-base)] text-[var(--text-main)] transition-colors">
      {/* Sidebar */}
      <Sidebar
        currentRoute={currentRoute}
        onNavigate={onNavigate}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen overflow-x-hidden">
        <Topbar
          currentRoute={currentRoute}
          onNavigate={onNavigate}
          onOpenSearch={() => setIsSearchOpen(true)}
          onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {React.cloneElement(children as React.ReactElement, { onShowToast: addToast })}
        </main>
      </div>

      {/* Global Search Modal */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={onNavigate}
      />

      {/* Toast Notification Container */}
      <div className="fixed bottom-6 left-6 rtl:left-6 ltr:right-6 z-50 flex flex-col gap-3 pointer-events-none">
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto">
            <Toast
              id={toast.id}
              type={toast.type}
              title={toast.title}
              message={toast.message}
              onClose={removeToast}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
