import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import LanguageSwitcher from './components/LanguageSwitcher';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './i18n/LanguageContext';
import './index.css';

const langDesktopRoot = document.getElementById('landing-lang-root');
if (langDesktopRoot) {
  createRoot(langDesktopRoot).render(
    <StrictMode>
      <ThemeProvider>
        <LanguageProvider>
          <LanguageSwitcher />
        </LanguageProvider>
      </ThemeProvider>
    </StrictMode>
  );
}

const langMobileRoot = document.getElementById('landing-lang-mobile-root');
if (langMobileRoot) {
  createRoot(langMobileRoot).render(
    <StrictMode>
      <ThemeProvider>
        <LanguageProvider>
          <LanguageSwitcher align="left" />
        </LanguageProvider>
      </ThemeProvider>
    </StrictMode>
  );
}
