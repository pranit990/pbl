import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../i18n/LanguageContext';

export default function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();

  const label = isDark
    ? t('theme.switchLight') !== 'theme.switchLight'
      ? t('theme.switchLight')
      : 'Light Mode'
    : t('theme.switchDark') !== 'theme.switchDark'
      ? t('theme.switchDark')
      : 'Dark Mode';

  return (
    <button
      type="button"
      data-testid="theme-toggle-btn"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={label}
      title={label}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#1E293B] bg-white text-[#1E293B] shadow-[3px_3px_0px_#1E293B] transition-all duration-300 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:bg-[#FEF08A] active:translate-x-[1px] active:translate-y-[1px] dark:border-[#2DD4BF] dark:bg-[#113131] dark:text-[#FDE047] dark:shadow-[3px_3px_0px_#020A0A] dark:hover:bg-[#164242] ${className}`}
    >
      {isDark ? (
        <Sun className="h-4 w-4 shrink-0" strokeWidth={2.5} />
      ) : (
        <Moon className="h-4 w-4 shrink-0" strokeWidth={2.5} />
      )}
    </button>
  );
}
