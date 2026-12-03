import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import LanguageSwitcher from './components/LanguageSwitcher';
import { LanguageProvider } from './i18n/LanguageContext';
import './index.css';

const langDesktopRoot = document.getElementById('landing-lang-root');
if (langDesktopRoot) {
  createRoot(langDesktopRoot).render(
    <StrictMode>
      <LanguageProvider>
        <LanguageSwitcher />
      </LanguageProvider>
    </StrictMode>
  );
}

const langMobileRoot = document.getElementById('landing-lang-mobile-root');
if (langMobileRoot) {
  createRoot(langMobileRoot).render(
    <StrictMode>
      <LanguageProvider>
        <LanguageSwitcher align="left" />
      </LanguageProvider>
    </StrictMode>
  );
}
