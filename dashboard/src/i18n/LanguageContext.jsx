import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { LANG_EVENT, LANG_STORAGE_KEY, LANGUAGES } from './languages';
import { translate } from './translations';

const LanguageContext = createContext({
  lang: 'en',
  dir: 'ltr',
  setLang: () => {},
  t: (key) => key,
  currentLanguage: LANGUAGES[0],
});

function readSavedLanguage() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && LANGUAGES.some((l) => l.code === saved)) return saved;
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

function applyDocumentLanguage(langCode) {
  const meta = LANGUAGES.find((l) => l.code === langCode) || LANGUAGES[0];
  document.documentElement.lang = meta.code;
  document.documentElement.dir = meta.dir;
  window.__cyclieTranslate = (key) => translate(meta.code, key);

  // Sync static landing page elements annotated with data-i18n
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) {
      el.textContent = translate(meta.code, key);
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) {
      el.setAttribute('placeholder', translate(meta.code, key));
    }
  });
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readSavedLanguage);

  const currentLanguage = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  useEffect(() => {
    applyDocumentLanguage(lang);
  }, [lang]);

  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === LANG_STORAGE_KEY && e.newValue) {
        setLangState(e.newValue);
      }
    };
    const handleExternalChange = (e) => {
      if (e.detail && LANGUAGES.some((l) => l.code === e.detail)) {
        setLangState(e.detail);
      }
    };
    window.addEventListener('storage', handleStorage);
    window.addEventListener(LANG_EVENT, handleExternalChange);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(LANG_EVENT, handleExternalChange);
    };
  }, []);

  const setLang = useCallback((nextLang) => {
    const valid = LANGUAGES.some((l) => l.code === nextLang) ? nextLang : 'en';
    setLangState(valid);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, valid);
    } catch {
      // Ignore storage errors
    }
    applyDocumentLanguage(valid);
    window.dispatchEvent(new CustomEvent(LANG_EVENT, { detail: valid }));
  }, []);

  const t = useCallback((key) => translate(lang, key), [lang]);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        dir: currentLanguage.dir,
        setLang,
        t,
        currentLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
