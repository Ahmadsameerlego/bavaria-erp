import React, { useState } from 'react';
import { User as UserIcon, Palette, Globe, Bell, Save, Check } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

interface SettingsPageProps {
  onShowToast: (title: string, message?: string) => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ onShowToast }) => {
  const { t, language, setLanguage } = useLanguage();
  const { theme, setTheme } = useTheme();
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState<'profile' | 'appearance' | 'language' | 'notifications'>('profile');

  // Form states
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || '',
    department: user?.department || 'الإدارة الهندسية'
  });

  const [emailNotifs, setEmailNotifs] = useState(true);
  const [taskNotifs, setTaskNotifs] = useState(true);
  const [designNotifs, setDesignNotifs] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onShowToast(t('preferencesSaved'));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in pb-12">
      <div>
        <h2 className="text-xl font-bold text-[#008B8B] dark:text-[#F3EEE4]">
          {t('settingsTitle')}
        </h2>
        <p className="text-xs text-[var(--text-muted)] mt-1">
          تخصيص الهوية الشخصية، لغة المنظومة، وتفضيلات المظهر والتنبيهات
        </p>
      </div>

      {/* Settings Navigation Tabs */}
      <div className="flex border-b border-[var(--border-subtle)] gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'profile'
              ? 'bg-[#008B8B] text-[#F3EEE4]'
              : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
          }`}
        >
          <UserIcon className="w-4 h-4" />
          <span>{t('profileTab')}</span>
        </button>

        <button
          onClick={() => setActiveTab('appearance')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'appearance'
              ? 'bg-[#008B8B] text-[#F3EEE4]'
              : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
          }`}
        >
          <Palette className="w-4 h-4" />
          <span>{t('appearanceTab')}</span>
        </button>

        <button
          onClick={() => setActiveTab('language')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'language'
              ? 'bg-[#008B8B] text-[#F3EEE4]'
              : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>{t('languageTab')}</span>
        </button>

        <button
          onClick={() => setActiveTab('notifications')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'notifications'
              ? 'bg-[#008B8B] text-[#F3EEE4]'
              : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>{t('notificationsTab')}</span>
        </button>
      </div>

      {/* Tab Panels */}
      <form onSubmit={handleSave} className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 shadow-xs space-y-6">
        {activeTab === 'profile' && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-[var(--border-subtle)]">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="w-16 h-16 rounded-xl object-cover border-2 border-[#008B8B]"
              />
              <div>
                <h4 className="text-sm font-bold text-[var(--text-main)]">{user?.name}</h4>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">{user?.role}</p>
                <span className="inline-block px-2 py-0.5 text-[10px] font-semibold bg-[#008B8B]/10 text-[#008B8B] dark:text-[#F3EEE4] rounded mt-2">
                  {user?.department}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                  {t('emailLabel')}
                </label>
                <input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                المسمى الوظيفي
              </label>
              <input
                type="text"
                value={profileData.role}
                onChange={(e) => setProfileData({ ...profileData, role: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
              />
            </div>
          </div>
        )}

        {activeTab === 'appearance' && (
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-[var(--text-main)] mb-3">اختر نمط المظهر العام:</h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`p-4 rounded-xl border text-right transition-all cursor-pointer ${
                  theme === 'light'
                    ? 'border-[#008B8B] bg-[#008B8B]/5 ring-2 ring-[#008B8B]'
                    : 'border-[var(--border-subtle)] hover:bg-[var(--bg-surface-hover)]'
                }`}
              >
                <div className="w-full h-20 rounded-lg bg-[#FAF8F5] border border-gray-200 p-2 mb-3 flex flex-col justify-between">
                  <div className="h-3 w-16 bg-[#008B8B] rounded" />
                  <div className="h-6 w-full bg-white rounded border border-gray-100" />
                </div>
                <div className="flex items-center justify-between text-xs font-bold text-[var(--text-main)]">
                  <span>الوضع الفاتح المعماري (Light Mode)</span>
                  {theme === 'light' && <Check className="w-4 h-4 text-[#008B8B]" />}
                </div>
                <p className="text-[11px] text-[var(--text-muted)] mt-1">الوضع الافتراضي ذو الخلفيات العاجية والحدود العنابية الهادئة</p>
              </button>

              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`p-4 rounded-xl border text-right transition-all cursor-pointer ${
                  theme === 'dark'
                    ? 'border-[#008B8B] bg-[#008B8B]/5 ring-2 ring-[#008B8B]'
                    : 'border-[var(--border-subtle)] hover:bg-[var(--bg-surface-hover)]'
                }`}
              >
                <div className="w-full h-20 rounded-lg bg-[#0B0F19] border border-slate-800 p-2 mb-3 flex flex-col justify-between">
                  <div className="h-3 w-16 bg-[#14B8A6] rounded" />
                  <div className="h-6 w-full bg-[#0F172A] rounded border border-slate-800" />
                </div>
                <div className="flex items-center justify-between text-xs font-bold text-[var(--text-main)]">
                  <span>الوضع الداكن الفاخر (Luxury Dark Mode)</span>
                  {theme === 'dark' && <Check className="w-4 h-4 text-[#14B8A6]" />}
                </div>
                <p className="text-[11px] text-[var(--text-muted)] mt-1">أسلوب داكن معماري يناسب هوية بافاريا للإبتكار والتصميم (Bavaria Teal)</p>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'language' && (
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-[var(--text-main)] mb-3">اختر لغة واجهة النظام:</h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setLanguage('ar')}
                className={`p-4 rounded-xl border text-right transition-all cursor-pointer ${
                  language === 'ar'
                    ? 'border-[#008B8B] bg-[#008B8B]/5 ring-2 ring-[#008B8B]'
                    : 'border-[var(--border-subtle)] hover:bg-[var(--bg-surface-hover)]'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold text-[var(--text-main)] mb-1">
                  <span>اللغة العربية (RTL)</span>
                  {language === 'ar' && <Check className="w-4 h-4 text-[#008B8B]" />}
                </div>
                <p className="text-[11px] text-[var(--text-muted)]">اللغة الرسمية والافتراضية للنظام من اليمين لليسار</p>
              </button>

              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`p-4 rounded-xl border text-right transition-all cursor-pointer ${
                  language === 'en'
                    ? 'border-[#008B8B] bg-[#008B8B]/5 ring-2 ring-[#008B8B]'
                    : 'border-[var(--border-subtle)] hover:bg-[var(--bg-surface-hover)]'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold text-[var(--text-main)] mb-1">
                  <span>English (LTR)</span>
                  {language === 'en' && <Check className="w-4 h-4 text-[#008B8B]" />}
                </div>
                <p className="text-[11px] text-[var(--text-muted)]">International layout direction LTR</p>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-[var(--border-subtle)]">
              <div>
                <div className="text-xs font-bold text-[var(--text-main)]">تنبيهات البريد الإلكتروني</div>
                <div className="text-[11px] text-[var(--text-muted)] mt-0.5">استلام إشعارات المواعيد النهائية واعتمادات المالك على البريد</div>
              </div>
              <input
                type="checkbox"
                checked={emailNotifs}
                onChange={(e) => setEmailNotifs(e.target.checked)}
                className="w-4 h-4 accent-[#008B8B] cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between py-2 border-b border-[var(--border-subtle)]">
              <div>
                <div className="text-xs font-bold text-[var(--text-main)]">إشعارات إسناد المهام المعمارية</div>
                <div className="text-[11px] text-[var(--text-muted)] mt-0.5">تنبيه عند إسناد مهمة موقعية أو مكتبية جديدة</div>
              </div>
              <input
                type="checkbox"
                checked={taskNotifs}
                onChange={(e) => setTaskNotifs(e.target.checked)}
                className="w-4 h-4 accent-[#008B8B] cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between py-2 border-b border-[var(--border-subtle)]">
              <div>
                <div className="text-xs font-bold text-[var(--text-main)]">إشعارات اعتماد المخططات والراندر</div>
                <div className="text-[11px] text-[var(--text-muted)] mt-0.5">تنبيه فور موافقة العميل على الـ 3D moodboard</div>
              </div>
              <input
                type="checkbox"
                checked={designNotifs}
                onChange={(e) => setDesignNotifs(e.target.checked)}
                className="w-4 h-4 accent-[#008B8B] cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* Save Button Footer */}
        <div className="flex justify-end pt-4 border-t border-[var(--border-subtle)]">
          <button
            type="submit"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs text-[#F3EEE4] bg-[#008B8B] hover:bg-[#0F766E] transition-all shadow-md active:scale-95 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{t('savePreferences')}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
