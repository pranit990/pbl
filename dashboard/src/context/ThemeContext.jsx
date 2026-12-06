import { createContext, useCallback, useContext, useEffect, useState } from 'react';

export const THEME_STORAGE_KEY = 'cyclie_theme';
export const THEME_EVENT = 'cyclie-theme-changed';

function readInitialTheme() {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return 'dark';
  }
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'light';
}

function applyThemeToDocument(nextTheme) {
  const valid = nextTheme === 'dark' ? 'dark' : 'light';
  const root = document.documentElement;
  root.classList.toggle('dark', valid === 'dark');
  root.setAttribute('data-theme', valid);

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', valid === 'dark' ? '#0D2626' : '#2AC3C8');
  }
}

const ThemeContext = createContext({
  theme: 'light',
  isDark: false,
  setTheme: () => {},
  toggleTheme: () => {},
});

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(readInitialTheme);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === THEME_STORAGE_KEY && (e.newValue === 'light' || e.newValue === 'dark')) {
        setThemeState(e.newValue);
      }
    };
    const onThemeEvent = (e) => {
      if (e.detail === 'dark' || e.detail === 'light') {
        setThemeState(e.detail);
      }
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener(THEME_EVENT, onThemeEvent);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(THEME_EVENT, onThemeEvent);
    };
  }, []);

  const setTheme = useCallback((nextTheme) => {
    const valid = nextTheme === 'dark' ? 'dark' : 'light';
    setThemeState(valid);
    applyThemeToDocument(valid);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, valid);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: valid }));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark: theme === 'dark',
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
