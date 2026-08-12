import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Search, Building2, User, CheckSquare, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { GlobalSearchResult, RoutePath } from '../../types';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: RoutePath) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate
}) => {
  const { t, language, dir } = useLanguage();
  const { projects, clients, designTasks, employees } = useApp();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GlobalSearchResult[]>([]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const q = query.toLowerCase();
    const matches: GlobalSearchResult[] = [];

    // Search Projects
    projects.forEach((p) => {
      if (p.name.toLowerCase().includes(q) || p.code.toLowerCase().includes(q) || p.clientName.toLowerCase().includes(q)) {
        matches.push({
          id: p.id,
          title: language === 'ar' ? p.name : p.nameEn,
          subtitle: `${p.code} • ${language === 'ar' ? p.statusAr : p.status}`,
          type: 'project',
          route: `/projects?id=${p.id}`
        });
      }
    });

    // Search Clients
    clients.forEach((c) => {
      if (c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || (c.companyName && c.companyName.toLowerCase().includes(q))) {
        matches.push({
          id: c.id,
          title: language === 'ar' ? c.name : c.nameEn,
          subtitle: `${language === 'ar' ? c.typeAr : c.type} • ${c.phone}`,
          type: 'client',
          route: '/clients'
        });
      }
    });

    // Search Tasks
    designTasks.forEach((tsk) => {
      if (tsk.name.toLowerCase().includes(q) || tsk.projectName.toLowerCase().includes(q)) {
        matches.push({
          id: tsk.id,
          title: tsk.name,
          subtitle: `${tsk.projectName} • ${tsk.statusAr}`,
          type: 'task',
          route: '/design'
        });
      }
    });

    // Search Employees
    employees.forEach((emp) => {
      if (emp.name.toLowerCase().includes(q) || emp.roleAr.toLowerCase().includes(q) || emp.phone.includes(q)) {
        matches.push({
          id: emp.id,
          title: emp.name,
          subtitle: `${emp.roleAr} • ${emp.workerTypeAr}`,
          type: 'employee',
          route: '/employees'
        });
      }
    });

    setResults(matches);
  }, [query, language, projects, clients, designTasks, employees]);

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#12090C]/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Search Modal Panel - Decoupled from Layout */}
      <div className="relative z-10 w-full max-w-2xl text-right bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-strong)] shadow-2xl overflow-hidden animate-fade-in">
          {/* Input Bar */}
          <div className="flex items-center px-4 py-3.5 border-b border-[var(--border-subtle)] bg-[var(--bg-base)]">
            <Search className="w-5 h-5 text-[#5A0718] dark:text-[#F3EEE4] shrink-0" />
            <input
              type="text"
              autoFocus
              placeholder={t('searchPlaceholder')}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full px-3 text-sm bg-transparent text-[var(--text-main)] focus:outline-none placeholder:text-[var(--text-muted)]"
            />
            <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-[var(--text-muted)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded shadow-xs">
              ESC
            </kbd>
          </div>

          {/* Results List */}
          <div className="max-h-[60vh] overflow-y-auto p-2">
            {query.trim() === '' ? (
              <div className="py-12 text-center text-xs text-[var(--text-muted)]">
                ابدأ الكتابة للبحث في المشاريع المعمارية، بيانات العملاء، والمهام...
              </div>
            ) : results.length === 0 ? (
              <div className="py-12 text-center text-xs text-[var(--text-muted)]">
                لم يتم العثور على نتائج تطابق "{query}"
              </div>
            ) : (
              <div className="space-y-1">
                {results.map((res) => {
                  const Icon = res.type === 'project' ? Building2 : res.type === 'client' ? User : CheckSquare;
                  return (
                    <button
                      key={res.id}
                      onClick={() => {
                        onNavigate(res.route as RoutePath);
                        onClose();
                      }}
                      className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-[var(--bg-surface-hover)] transition-colors text-right cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#5A0718]/10 dark:bg-white/10 flex items-center justify-center text-[#5A0718] dark:text-[#F3EEE4]">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[var(--text-main)]">
                            {res.title}
                          </div>
                          <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                            {res.subtitle}
                          </div>
                        </div>
                      </div>
                      {dir === 'rtl' ? (
                        <ArrowLeft className="w-4 h-4 text-[var(--text-muted)] opacity-60" />
                      ) : (
                        <ArrowRight className="w-4 h-4 text-[var(--text-muted)] opacity-60" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>,
      document.body
    );
};
