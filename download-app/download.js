(() => {
  const VALID_ROLES = ['individual', 'society', 'ngo', 'enterprise'];
  const AUTH_STORAGE_KEY = 'cyclie_auth_user';
  const ACTIVE_ROLE_KEY = 'cyclie_active_role';

  const ROLE_META = {
    individual: {
      labelKey: 'role.individual',
      defaultLabel: 'Individual',
      firstHash: 'home',
      highlights: [
        { icon: '🏆', key: 'dl.indHighlight1', fallback: 'Wallet & Eco-Points Streak' },
        { icon: '📸', key: 'dl.indHighlight2', fallback: 'Photo-Verify Sorting & Compost' },
        { icon: '🛍️', key: 'dl.indHighlight3', fallback: 'Redeem Crafts & Mega Tech' },
      ],
    },
    society: {
      labelKey: 'role.society',
      defaultLabel: 'Society',
      firstHash: 'overview',
      highlights: [
        { icon: '🏢', key: 'dl.socHighlight1', fallback: 'Building Diversion & Flat Logs' },
        { icon: '🚛', key: 'dl.socHighlight2', fallback: 'Verified Pickups & SWM Cert' },
        { icon: '🧺', key: 'dl.socHighlight3', fallback: 'Bulk Bins & Composter Store' },
      ],
    },
    ngo: {
      labelKey: 'role.ngo',
      defaultLabel: 'NGO',
      firstHash: 'overview',
      highlights: [
        { icon: '♻️', key: 'dl.ngoHighlight1', fallback: 'Upcycling Impact Metrics' },
        { icon: '🎨', key: 'dl.ngoHighlight2', fallback: 'Publish Artisan Eco-Products' },
        { icon: '🤝', key: 'dl.ngoHighlight3', fallback: 'Lead Neighborhood Drives' },
      ],
    },
    enterprise: {
      labelKey: 'role.enterprise',
      defaultLabel: 'Enterprise',
      firstHash: 'overview',
      highlights: [
        { icon: '📊', key: 'dl.entHighlight1', fallback: 'Multi-Building ESG & Revenue' },
        { icon: '📦', key: 'dl.entHighlight2', fallback: 'Bulk Scrap & E-Waste Pickups' },
        { icon: '📄', key: 'dl.entHighlight3', fallback: 'CPCB EPR Credits & CSR Kits' },
      ],
    },
  };

  function getTranslator() {
    if (typeof window.__cyclieTranslate === 'function') {
      return window.__cyclieTranslate;
    }
    return (_key, fallback) => fallback;
  }

  function resolveInitialRole() {
    const params = new URLSearchParams(window.location.search);
    const paramRole = (params.get('role') || '').toLowerCase();
    if (VALID_ROLES.includes(paramRole)) return paramRole;

    try {
      const storedRole = (localStorage.getItem(ACTIVE_ROLE_KEY) || '').toLowerCase();
      if (VALID_ROLES.includes(storedRole)) return storedRole;

      const authRaw = localStorage.getItem(AUTH_STORAGE_KEY);
      if (authRaw) {
        const parsed = JSON.parse(authRaw);
        const userRole = (parsed?.role || '').toLowerCase();
        if (VALID_ROLES.includes(userRole)) return userRole;
      }
    } catch {
      // Ignore storage read errors
    }

    return 'individual';
  }

  let activeRole = resolveInitialRole();

  function persistRole(role) {
    activeRole = VALID_ROLES.includes(role) ? role : 'individual';
    try {
      localStorage.setItem(ACTIVE_ROLE_KEY, activeRole);
      const authRaw = localStorage.getItem(AUTH_STORAGE_KEY);
      if (authRaw) {
        const parsed = JSON.parse(authRaw);
        parsed.role = activeRole;
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(parsed));
      }
    } catch {
      // Ignore storage write errors
    }
  }

  function renderRoleUI() {
    const meta = ROLE_META[activeRole] || ROLE_META.individual;
    const t = getTranslator();
    const roleLabel = t(meta.labelKey, meta.defaultLabel);

    const pillEl = document.getElementById('dl-role-pill');
    const headlineEl = document.getElementById('dl-role-headline');
    const openRoleEl = document.getElementById('dl-open-role-name');
    const openBtn = document.getElementById('open-dashboard-btn');
    const highlightsEl = document.getElementById('dl-role-highlights');

    if (pillEl) pillEl.textContent = roleLabel;
    if (headlineEl) headlineEl.textContent = roleLabel;
    if (openRoleEl) openRoleEl.textContent = roleLabel;
    if (openBtn) {
      openBtn.href = `../dashboard/dist/?role=${encodeURIComponent(activeRole)}#overview`;
    }

    if (highlightsEl) {
      highlightsEl.innerHTML = meta.highlights
        .map(
          (item) => `
          <div class="rounded-xl bg-[#E6F9FA] border-2 border-[#1E293B] p-3 flex items-center gap-2.5">
            <span class="w-8 h-8 shrink-0 rounded-lg bg-white border-2 border-[#1E293B] flex items-center justify-center text-sm">${item.icon}</span>
            <span class="text-xs font-extrabold text-[#1E293B] leading-snug">${t(item.key, item.fallback)}</span>
          </div>
        `,
        )
        .join('');
    }

    document.querySelectorAll('.dl-role-chip').forEach((btn) => {
      const isSelected = btn.getAttribute('data-role') === activeRole;
      btn.className = isSelected
        ? 'dl-role-chip px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-extrabold bg-[#FDE68A] shadow-[2px_2px_0px_#1E293B] transition-all'
        : 'dl-role-chip px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-extrabold bg-white hover:bg-[#E6F9FA] transition-all';
    });
  }

  function showInstallBanner(message, isSuccess = true) {
    const banner = document.getElementById('install-status-banner');
    if (!banner) return;
    banner.textContent = message;
    banner.className = isSuccess
      ? 'mt-5 rounded-2xl bg-[#DCFCE7] border-2 border-[#1E293B] p-4 text-sm font-bold text-[#1E293B] shadow-[3px_3px_0px_#1E293B]'
      : 'mt-5 rounded-2xl bg-[#FEF9C3] border-2 border-[#1E293B] p-4 text-sm font-bold text-[#1E293B] shadow-[3px_3px_0px_#1E293B]';
  }

  document.addEventListener('DOMContentLoaded', () => {
    persistRole(activeRole);
    renderRoleUI();

    document.querySelectorAll('.dl-role-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextRole = btn.getAttribute('data-role');
        persistRole(nextRole);
        const url = new URL(window.location.href);
        url.searchParams.set('role', activeRole);
        window.history.replaceState(null, '', url.toString());
        renderRoleUI();
      });
    });

    const iosSteps = document.getElementById('ios-guide-steps');
    const toggleIosBtn = document.getElementById('toggle-ios-guide-btn');
    toggleIosBtn?.addEventListener('click', () => {
      if (!iosSteps) return;
      const hidden = iosSteps.classList.toggle('hidden');
      const t = getTranslator();
      toggleIosBtn.textContent = hidden
        ? t('dl.showSteps', 'View Steps')
        : t('dl.hideSteps', 'Hide Steps');
    });

    const installBtn = document.getElementById('install-pwa-btn');
    installBtn?.addEventListener('click', async () => {
      const t = getTranslator();
      const promptEvent = window.__cyclieDeferredPrompt;

      if (promptEvent) {
        try {
          promptEvent.prompt();
          const { outcome } = await promptEvent.userChoice;
          window.__cyclieDeferredPrompt = null;
          if (outcome === 'accepted') {
            showInstallBanner(
              t('dl.installSuccess', 'Cyclie App installed! Opening from your Home Screen or tap Open App below.'),
              true,
            );
          } else {
            showInstallBanner(
              t('dl.installCancelled', 'Install dismissed — you can install anytime or tap Open App below.'),
              false,
            );
          }
          return;
        } catch {
          // Fall through to manual instructions
        }
      }

      if (iosSteps) {
        iosSteps.classList.remove('hidden');
      }
      showInstallBanner(
        t(
          'dl.manualInstallHint',
          'To install: tap Share → "Add to Home Screen" on iPhone/Safari, or use the Install icon in Chrome\'s address bar.',
        ),
        false,
      );
    });

    window.addEventListener('cyclie:pwa-installed', () => {
      const t = getTranslator();
      showInstallBanner(
        t('dl.installSuccess', 'Cyclie App installed! You can now launch it from your desktop or Home Screen.'),
        true,
      );
    });

    window.addEventListener('cyclie-language-changed', () => {
      setTimeout(renderRoleUI, 0);
    });
  });
})();
