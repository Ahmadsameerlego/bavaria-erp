import React, { useState } from 'react';
import { Mail, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Logo } from '../../components/common/Logo';
import { useLanguage } from '../../context/LanguageContext';
import { RoutePath } from '../../types';

interface ForgotPasswordPageProps {
  onNavigate: (route: RoutePath) => void;
}

export const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({ onNavigate }) => {
  const { t, dir, language } = useLanguage();
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setError(language === 'ar' ? 'الرجاء إدخال بريد إلكتروني صحيح' : 'Please enter a valid email address');
      return;
    }
    setError('');
    setIsSubmitted(true);
  };

  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 bg-[#FAF8F5] dark:bg-[#11080A] text-[#2A171C] dark:text-[#F3EEE4]">
      <div className="w-full max-w-md bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-strong)] shadow-xl p-8 animate-fade-in">
        <div className="flex justify-center mb-6">
          <Logo variant="mark" size="lg" lightOnDark={false} />
        </div>

        <div className="text-center mb-6">
          <h2 className="text-xl font-bold text-[#5A0718] dark:text-[#F3EEE4]">
            {t('forgotTitle')}
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-2 leading-relaxed">
            {t('forgotSubtitle')}
          </p>
        </div>

        {isSubmitted ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-bold text-[var(--text-main)]">
              {t('resetSuccessTitle')}
            </h3>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              {t('resetSuccessDesc')}
            </p>
            <button
              onClick={() => onNavigate('/login')}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-[#F3EEE4] bg-[#5A0718] hover:bg-[#72091F] transition-colors mt-4"
            >
              {t('backToLogin')}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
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
                    if (error) setError('');
                  }}
                  placeholder={t('emailPlaceholder')}
                  className="w-full px-4 py-3 text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-xl focus:outline-none focus:border-[#5A0718]"
                />
                <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3 rtl:left-3 ltr:right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
              {error && <p className="text-[11px] text-rose-500 mt-1 font-medium">{error}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3 px-6 rounded-xl font-bold text-xs text-[#F3EEE4] bg-[#5A0718] hover:bg-[#72091F] transition-colors shadow-md"
            >
              {t('sendResetLink')}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/login')}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-[var(--text-muted)] hover:text-[#5A0718] dark:hover:text-[#F3EEE4] transition-colors mt-2"
            >
              <BackIcon className="w-4 h-4" />
              <span>{t('backToLogin')}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
