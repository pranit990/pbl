(() => {
  const THEME_STORAGE_KEY = 'cyclie_theme';
  const THEME_EVENT = 'cyclie-theme-changed';

  function readStoredTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'light';
  }

  function updateThemeMeta(theme) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#0D2626' : '#2AC3C8');
    }
  }

  function syncDomToggleButtons(theme) {
    const isDark = theme === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute(
        'aria-label',
        isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      );
      btn.setAttribute(
        'title',
        isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      );
      const sunEl = btn.querySelector('[data-theme-icon="sun"]');
      const moonEl = btn.querySelector('[data-theme-icon="moon"]');
      if (sunEl) sunEl.classList.toggle('hidden', !isDark);
      if (moonEl) moonEl.classList.toggle('hidden', isDark);
    });
  }

  function applyTheme(nextTheme, persist = true) {
    const valid = nextTheme === 'dark' ? 'dark' : 'light';
    const root = document.documentElement;
    root.classList.toggle('dark', valid === 'dark');
    root.setAttribute('data-theme', valid);
    updateThemeMeta(valid);
    syncDomToggleButtons(valid);

    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, valid);
      } catch {
        // Ignore storage errors
      }
    }
    window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: valid }));
    return valid;
  }

  window.__cyclieTheme = {
    get: () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light'),
    set: (next) => applyTheme(next, true),
    toggle: () => {
      const current = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
      return applyTheme(current === 'dark' ? 'light' : 'dark', true);
    },
  };

  // Apply saved theme immediately
  const initial = readStoredTheme();
  applyTheme(initial, false);

  document.addEventListener('DOMContentLoaded', () => {
    syncDomToggleButtons(window.__cyclieTheme.get());
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      if (btn.dataset.themeBound === '1') return;
      btn.dataset.themeBound = '1';
      btn.addEventListener('click', () => {
        window.__cyclieTheme.toggle();
      });
    });
  });

  window.addEventListener('storage', (e) => {
    if (e.key === THEME_STORAGE_KEY && (e.newValue === 'light' || e.newValue === 'dark')) {
      applyTheme(e.newValue, false);
    }
  });

  window.addEventListener(THEME_EVENT, (e) => {
    const val = e.detail === 'dark' ? 'dark' : 'light';
    syncDomToggleButtons(val);
  });
})();
