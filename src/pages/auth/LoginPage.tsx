import React, { useState } from 'react';
import { Mail, Lock, AlertCircle, ArrowLeft, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Logo } from '../../components/common/Logo';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { RoutePath } from '../../types';

interface LoginPageProps {
  onNavigate: (route: RoutePath) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onNavigate }) => {
  const { t, dir, language, setLanguage } = useLanguage();
  const { login, isLoading } = useAuth();

  const [email, setEmail] = useState('admin@luxnest.com');
  const [password, setPassword] = useState('demo123');
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};
    if (!email.trim()) {
      newErrors.email = language === 'ar' ? 'البريد الإلكتروني مطلوب' : 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = language === 'ar' ? 'الرجاء إدخال بريد إلكتروني صحيح' : 'Please enter a valid email';
    }

    if (!password) {
      newErrors.password = language === 'ar' ? 'كلمة المرور مطلوبة' : 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const success = await login(email, password);
    if (success) {
      onNavigate('/dashboard');
    } else {
      setErrors({
        general: language === 'ar'
          ? 'بيانات الاعتماد غير صحيحة. استخدم البيانات التجريبية المعروضة بالأسفل.'
          : 'Invalid credentials. Please use the demo credentials shown below.'
      });
    }
  };

  const fillDemoUser = (userType: 'admin' | 'designer') => {
    if (userType === 'admin') {
      setEmail('admin@luxnest.com');
      setPassword('demo123');
    } else {
      setEmail('designer@luxnest.com');
      setPassword('demo123');
    }
    setErrors({});
  };

  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen w-full flex bg-[#FAF8F5] dark:bg-[#11080A] text-[#2A171C] dark:text-[#F3EEE4] transition-colors">
      {/* Visual Architectural Showcase (Left in LTR, Right in RTL) */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#5A0718] relative flex-col justify-between p-12 overflow-hidden text-[#F3EEE4]">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        {/* Decorative architectural circle accent */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full border border-white/10 pointer-events-none" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full border border-white/10 pointer-events-none" />

        {/* Top Branding */}
        <div className="relative z-10">
          <Logo variant="full" size="lg" lightOnDark={true} />
        </div>

        {/* Center Editorial Quote */}
        <div className="relative z-10 max-w-lg space-y-6 my-auto">
          <div className="w-12 h-1 bg-[#F3EEE4] mb-6" />
          <h2 className="text-3xl font-serif leading-snug tracking-tight">
            "التصميم المعماري ليس مجرد توزيع فراغات، بل صياغة تجارب حية تتنفس بالجمال والدقة."
          </h2>
          <p className="text-sm font-sans text-white/70 leading-relaxed">
            المنظومة الإدارية المتكاملة لمشاريع الهندسة المعمارية والتصميم الداخلي والديكور المتقدم.
          </p>
        </div>

        {/* Bottom Metadata */}
        <div className="relative z-10 flex items-center justify-between text-xs text-white/50 border-t border-white/15 pt-6">
          <span>LUXNEST Architectural ERP • Demo Edition</span>
          <span>© 2026 LUXNEST Studio</span>
        </div>
      </div>

      {/* Form Area */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between p-6 sm:p-12 md:p-16">
        {/* Language Switcher Header */}
        <div className="flex items-center justify-between">
          <div className="lg:hidden">
            <Logo variant="horizontal" size="sm" lightOnDark={false} />
          </div>
          <button
            onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[#5A0718] dark:hover:text-[#F3EEE4] transition-colors"
          >
            {language === 'ar' ? 'English' : 'العربية'}
          </button>
        </div>

        {/* Login Form Center Container */}
        <div className="max-w-md w-full mx-auto my-auto py-8">
          <div className="mb-8 text-right">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#5A0718] dark:text-[#F3EEE4] tracking-tight">
              {t('loginTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
              {t('loginSubtitle')}
            </p>
          </div>

          {/* General Error Banner */}
          {errors.general && (
            <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-300 text-xs flex items-start gap-3">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errors.general}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-xs font-bold text-[var(--text-main)] mb-1.5">
                {t('emailLabel')}
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  placeholder={t('emailPlaceholder')}
                  className={`w-full px-4 py-3 text-xs bg-[var(--bg-surface)] border ${
                    errors.email ? 'border-rose-500' : 'border-[var(--border-strong)]'
                  } rounded-xl text-[var(--text-main)] focus:outline-none focus:border-[#5A0718] transition-colors`}
                />
                <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3 rtl:left-3 ltr:right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
              {errors.email && (
                <p className="text-[11px] text-rose-500 mt-1 font-medium">{errors.email}</p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-[var(--text-main)]">
                  {t('passwordLabel')}
                </label>
                <button
                  type="button"
                  onClick={() => onNavigate('/forgot-password')}
                  className="text-xs text-[#5A0718] dark:text-[#F3EEE4] hover:underline font-semibold"
                >
                  {t('forgotPasswordLink')}
                </button>
              </div>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors({ ...errors, password: undefined });
                  }}
                  placeholder={t('passwordPlaceholder')}
                  className={`w-full px-4 py-3 text-xs bg-[var(--bg-surface)] border ${
                    errors.password ? 'border-rose-500' : 'border-[var(--border-strong)]'
                  } rounded-xl text-[var(--text-main)] focus:outline-none focus:border-[#5A0718] transition-colors`}
                />
                <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3 rtl:left-3 ltr:right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
              {errors.password && (
                <p className="text-[11px] text-rose-500 mt-1 font-medium">{errors.password}</p>
              )}
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded accent-[#5A0718] cursor-pointer"
              />
              <label htmlFor="remember" className="text-xs text-[var(--text-muted)] cursor-pointer select-none">
                {t('rememberMe')}
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-bold text-xs text-[#F3EEE4] bg-[#5A0718] hover:bg-[#72091F] active:scale-[0.99] transition-all shadow-md disabled:opacity-70 cursor-pointer"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>{t('loginButton')}</span>
                  <ArrowIcon className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Interactive Demo Credentials Box */}
          <div className="mt-8 p-4 rounded-xl bg-[#5A0718]/5 dark:bg-white/5 border border-[#5A0718]/15 dark:border-white/10">
            <div className="flex items-center gap-2 text-xs font-bold text-[#5A0718] dark:text-[#F3EEE4] mb-3">
              <ShieldCheck className="w-4 h-4" />
              <span>{t('demoCredentialsTitle')}</span>
            </div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => fillDemoUser('admin')}
                className="w-full text-right p-2.5 rounded-lg bg-[var(--bg-surface)] hover:bg-[#5A0718]/10 transition-colors border border-[var(--border-subtle)] flex items-center justify-between text-xs cursor-pointer"
              >
                <div>
                  <div className="font-bold text-[var(--text-main)]">مدير النظام (Admin)</div>
                  <div className="text-[11px] text-[var(--text-muted)] font-mono">admin@luxnest.com / demo123</div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-[#5A0718] dark:text-[#F3EEE4] opacity-60" />
              </button>
              <button
                type="button"
                onClick={() => fillDemoUser('designer')}
                className="w-full text-right p-2.5 rounded-lg bg-[var(--bg-surface)] hover:bg-[#5A0718]/10 transition-colors border border-[var(--border-subtle)] flex items-center justify-between text-xs cursor-pointer"
              >
                <div>
                  <div className="font-bold text-[var(--text-main)]">المصممة الرئيسية (Designer)</div>
                  <div className="text-[11px] text-[var(--text-muted)] font-mono">designer@luxnest.com / demo123</div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-[#5A0718] dark:text-[#F3EEE4] opacity-60" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmail('client@demo.com');
                  setPassword('demo123');
                  setErrors({});
                }}
                className="w-full text-right p-2.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 transition-colors border border-amber-500/30 flex items-center justify-between text-xs cursor-pointer"
              >
                <div>
                  <div className="font-bold text-amber-800 dark:text-amber-300">منظور العميل (Client Portal Demo)</div>
                  <div className="text-[11px] text-[var(--text-muted)] font-mono">client@demo.com / demo123</div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-amber-600 opacity-80" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-[11px] text-[var(--text-muted)]">
          نظام لوكس نِست الإداري للمقاولات والتصميم الداخلي • النسخة التجريبية 2026
        </div>
      </div>
    </div>
  );
};
