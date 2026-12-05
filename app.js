/**
 * Cyclie Landing Page & Front-End Auth System
 * - Lucide vector icons
 * - Mobile/tablet drawer navigation
 * - 60-second video showcase toggle
 * - Interactive Waste-Sorter Widget (with Indigo RDF theme)
 * - Complete Sign In / Sign Up / Quick Demo Login / Profile Dropdown / Log Out (localStorage)
 * - Slide-in Toast Notifications & Scroll-Reveal Animations
 */

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  /* ---------------------------------------------------------
     1. TOAST NOTIFICATIONS
  ---------------------------------------------------------- */
  const toastContainer = document.getElementById('toast-container');

  function showToast(message, variant = 'success') {
    if (!toastContainer) return;

    let palette = 'border-2 border-[#1E293B] bg-[#FDE68A] text-[#1E293B] shadow-[3px_3px_0px_#1E293B]';
    if (variant === 'info') {
      palette = 'border-2 border-[#1E293B] bg-[#C2ECEF] text-[#1E293B] shadow-[3px_3px_0px_#1E293B]';
    } else if (variant === 'green') {
      palette = 'border-2 border-[#1E293B] bg-[#4ADE80] text-[#1E293B] font-extrabold shadow-[3px_3px_0px_#1E293B]';
    }

    const iconName = variant === 'info' ? 'log-out' : 'check-circle-2';

    const toast = document.createElement('div');
    toast.className = `pointer-events-auto flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 translate-x-6 opacity-0 ${palette}`;
    toast.innerHTML = `<i data-lucide="${iconName}" class="h-4 w-4 shrink-0"></i><span>${message}</span>`;

    toastContainer.appendChild(toast);
    if (window.lucide) window.lucide.createIcons({ nodes: [toast] });

    requestAnimationFrame(() => {
      toast.classList.remove('translate-x-6', 'opacity-0');
    });

    setTimeout(() => {
      toast.classList.add('translate-x-6', 'opacity-0');
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  /* ---------------------------------------------------------
     2. MOBILE / TABLET MENU DRAWER
  ---------------------------------------------------------- */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function setMobileMenu(open) {
    if (!mobileMenu || !mobileMenuBtn) return;
    mobileMenu.classList.toggle('hidden', !open);
    menuIconOpen?.classList.toggle('hidden', open);
    menuIconClose?.classList.toggle('hidden', !open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  }

  mobileMenuBtn?.addEventListener('click', () => {
    const isClosed = mobileMenu.classList.contains('hidden');
    setMobileMenu(isClosed);
  });

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  /* ---------------------------------------------------------
     3. VIDEO SHOWCASE PLAYER / WALKTHROUGH PREVIEW
  ---------------------------------------------------------- */
  const playVideoBtn = document.getElementById('play-video-btn');
  const closeVideoBtn = document.getElementById('close-video-btn');
  const videoPoster = document.getElementById('video-poster');
  const videoWalkthrough = document.getElementById('video-walkthrough');

  playVideoBtn?.addEventListener('click', () => {
    const customVideo = document.getElementById('demo-video');
    if (customVideo) {
      videoPoster?.classList.add('hidden');
      customVideo.play();
      return;
    }
    videoPoster?.classList.add('hidden');
    videoWalkthrough?.classList.remove('hidden');
    videoWalkthrough?.classList.add('flex');
  });

  closeVideoBtn?.addEventListener('click', () => {
    videoWalkthrough?.classList.add('hidden');
    videoWalkthrough?.classList.remove('flex');
    videoPoster?.classList.remove('hidden');
  });

  /* ---------------------------------------------------------
     4. LIVE INTERACTIVE WASTE SORTER DEMO (5 COLORFUL ITEMS)
  ---------------------------------------------------------- */
  const demoSorterMeta = {
    1: {
      activeBtn: 'bg-coralPeach text-ink',
      idleBtn: 'bg-white text-ink hover:bg-softYellow',
      box: 'neo-card mt-7 bg-white p-6 sm:p-7',
      dot: 'h-4 w-4 rounded-full border-2 border-ink bg-coralPeach',
      keys: ['demo.i1Name', 'demo.i1Bin', 'demo.i1Where', 'demo.i1Reward'],
      fallback: {
        name: 'Chips Packet',
        bin: 'Dry Non-Recyclable Bin',
        where: 'Sent to a Cement Factory as Fuel — Zero Landfill!',
        reward: 'Log this at home to earn +15 to +30 Eco-Points',
      },
    },
    2: {
      activeBtn: 'bg-pastelYellow text-ink',
      idleBtn: 'bg-white text-ink hover:bg-softYellow',
      box: 'neo-card mt-7 bg-white p-6 sm:p-7',
      dot: 'h-4 w-4 rounded-full border-2 border-ink bg-pastelYellow',
      keys: ['demo.i2Name', 'demo.i2Bin', 'demo.i2Where', 'demo.i2Reward'],
      fallback: {
        name: 'Vegetable Peels',
        bin: 'Green Wet Compost Bin',
        where: 'Composted on-site or locally into rich garden soil',
        reward: 'Snap a quick compost bin photo to earn +25 Eco-Points',
      },
    },
    3: {
      activeBtn: 'bg-mintNav text-ink',
      idleBtn: 'bg-white text-ink hover:bg-mintNav',
      box: 'neo-card mt-7 bg-white p-6 sm:p-7',
      dot: 'h-4 w-4 rounded-full border-2 border-ink bg-mintNav',
      keys: ['demo.i3Name', 'demo.i3Bin', 'demo.i3Where', 'demo.i3Reward'],
      fallback: {
        name: 'Newspaper / Cardboard',
        bin: 'Light Blue Dry Recyclable Bin',
        where: 'Picked up clean by local kabadiwalas & recyclers 3x faster',
        reward: 'Sort clean paper and log it to earn +15 to +30 Eco-Points',
      },
    },
    4: {
      activeBtn: 'bg-[#FCA5A5] text-ink',
      idleBtn: 'bg-white text-ink hover:bg-[#FECACA]',
      box: 'neo-card mt-7 bg-white p-6 sm:p-7',
      dot: 'h-4 w-4 rounded-full border-2 border-ink bg-[#FCA5A5]',
      keys: ['demo.i4Name', 'demo.i4Bin', 'demo.i4Where', 'demo.i4Reward'],
      fallback: {
        name: 'Old Phone Charger',
        bin: 'Red E-Waste / Hazardous Bin',
        where: 'Sent safely to licensed e-waste dismantlers (never the dump)',
        reward: 'Separate hazardous electronics to earn +30 Eco-Points',
      },
    },
    5: {
      activeBtn: 'bg-[#99F6E4] text-ink',
      idleBtn: 'bg-white text-ink hover:bg-iceCyan',
      box: 'neo-card mt-7 bg-white p-6 sm:p-7',
      dot: 'h-4 w-4 rounded-full border-2 border-ink bg-[#99F6E4]',
      keys: ['demo.i5Name', 'demo.i5Bin', 'demo.i5Where', 'demo.i5Reward'],
      fallback: {
        name: 'Glass Bottle',
        bin: 'Cyan Clean Dry Glass Bin',
        where: 'Sent to glass recyclers or upcycled into lamps in our Eco-Store',
        reward: 'Clean glass boosts your streak by +15 to +30 Eco-Points',
      },
    },
  };

  const demoBtns = document.querySelectorAll('.demo-item-btn');
  const demoResultBox = document.getElementById('demo-sorter-result');
  const demoSelectedName = document.getElementById('demo-selected-name');
  const demoSelectedDot = document.getElementById('demo-selected-dot');
  const demoResultBin = document.getElementById('demo-result-bin');
  const demoResultWhere = document.getElementById('demo-result-where');
  const demoResultReward = document.getElementById('demo-result-reward');

  function getLocalizedDemoText(key, fallbackText) {
    if (typeof window.__cyclieTranslate === 'function') {
      const val = window.__cyclieTranslate(key);
      if (val && val !== key) return val;
    }
    return fallbackText;
  }

  function selectDemoItem(idx) {
    const config = demoSorterMeta[idx];
    if (!config) return;

    demoBtns.forEach((btn) => {
      const bIdx = btn.getAttribute('data-demo-idx');
      const bCfg = demoSorterMeta[bIdx];
      if (!bCfg) return;
      const isSelected = String(bIdx) === String(idx);
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.className = `demo-item-btn neo-btn rounded-xl px-4 py-2.5 text-sm font-extrabold ${
        isSelected ? bCfg.activeBtn : bCfg.idleBtn
      }`;
    });

    if (demoResultBox) demoResultBox.className = config.box;
    if (demoSelectedDot) demoSelectedDot.className = config.dot;

    const [kName, kBin, kWhere, kReward] = config.keys;
    if (demoSelectedName) {
      demoSelectedName.setAttribute('data-i18n', kName);
      demoSelectedName.textContent = getLocalizedDemoText(kName, config.fallback.name);
    }
    if (demoResultBin) {
      demoResultBin.setAttribute('data-i18n', kBin);
      demoResultBin.textContent = getLocalizedDemoText(kBin, config.fallback.bin);
    }
    if (demoResultWhere) {
      demoResultWhere.setAttribute('data-i18n', kWhere);
      demoResultWhere.textContent = getLocalizedDemoText(kWhere, config.fallback.where);
    }
    if (demoResultReward) {
      demoResultReward.setAttribute('data-i18n', kReward);
      demoResultReward.textContent = getLocalizedDemoText(kReward, config.fallback.reward);
    }
  }

  demoBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = btn.getAttribute('data-demo-idx');
      if (idx) selectDemoItem(idx);
    });
  });

  /* ---------------------------------------------------------
     4B. QUICK FAQ ACCORDION
  ---------------------------------------------------------- */
  const faqToggles = document.querySelectorAll('.faq-toggle');
  faqToggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      const parentItem = toggle.closest('.faq-item');
      const panel = parentItem?.querySelector('.faq-panel');
      const chevron = toggle.querySelector('.faq-chevron');

      faqToggles.forEach((otherToggle) => {
        if (otherToggle === toggle) return;
        otherToggle.setAttribute('aria-expanded', 'false');
        const otherItem = otherToggle.closest('.faq-item');
        const otherPanel = otherItem?.querySelector('.faq-panel');
        const otherChevron = otherToggle.querySelector('.faq-chevron');
        otherPanel?.classList.add('hidden');
        otherChevron?.classList.remove('rotate-180');
        if (otherItem) {
          otherItem.className = 'faq-item neo-card overflow-hidden bg-white';
        }
      });

      const nextExpanded = !isExpanded;
      toggle.setAttribute('aria-expanded', String(nextExpanded));
      panel?.classList.toggle('hidden', !nextExpanded);

      if (chevron) {
        chevron.classList.toggle('rotate-180', nextExpanded);
      }

      if (parentItem) {
        parentItem.className = nextExpanded
          ? 'faq-item neo-card overflow-hidden bg-pastelYellow'
          : 'faq-item neo-card overflow-hidden bg-white';
      }
    });
  });

  /* ---------------------------------------------------------
     5. COMPLETE AUTH SYSTEM (SIGN IN / SIGN UP / LOG OUT)
  ---------------------------------------------------------- */
  const AUTH_STORAGE_KEY = 'cyclie_auth_user';
  const USERS_STORAGE_KEY = 'cyclie_registered_users';

  const navLoggedOut = document.getElementById('nav-auth-logged-out');
  const navLoggedIn = document.getElementById('nav-auth-logged-in');
  const mobileLoggedOut = document.getElementById('mobile-auth-logged-out');
  const mobileLoggedIn = document.getElementById('mobile-auth-logged-in');

  const profilePillBtn = document.getElementById('profile-pill-btn');
  const profileDropdown = document.getElementById('profile-dropdown');
  const profileAvatarInitials = document.getElementById('profile-avatar-initials');
  const profilePillName = document.getElementById('profile-pill-name');
  const dropdownUserName = document.getElementById('dropdown-user-name');
  const dropdownFacilityName = document.getElementById('dropdown-facility-name');
  const dropdownUserEmail = document.getElementById('dropdown-user-email');

  const mobileAvatarInitials = document.getElementById('mobile-avatar-initials');
  const mobileUserName = document.getElementById('mobile-user-name');
  const mobileFacilityName = document.getElementById('mobile-facility-name');

  const authModal = document.getElementById('auth-modal');
  const authCloseBtn = document.getElementById('auth-close-btn');
  const tabSignIn = document.getElementById('tab-signin');
  const tabSignUp = document.getElementById('tab-signup');
  const signInForm = document.getElementById('signin-form');
  const signUpForm = document.getElementById('signup-form');
  const quickDemoLoginBtn = document.getElementById('quick-demo-login-btn');

  const dashboardModal = document.getElementById('dashboard-modal');
  const dashboardCloseBtn = document.getElementById('dashboard-close-btn');
  const dashFacilityTitle = document.getElementById('dash-facility-title');
  const dashUserSubtitle = document.getElementById('dash-user-subtitle');
  const dashDivertedKg = document.getElementById('dash-diverted-kg');
  const dashLogPickupBtn = document.getElementById('dash-log-pickup-btn');

  let liveDivertedKg = 1240;

  function getInitials(name) {
    const parts = (name || 'User').trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function getCurrentUser() {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function getRegisteredUsers() {
    try {
      const raw = localStorage.getItem(USERS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCurrentUser(user) {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    if (user?.role) {
      localStorage.setItem('cyclie_active_role', user.role);
    }
    renderAuthState();
  }

  function getSelectedAuthRole() {
    const val = (document.getElementById('auth-role-input')?.value || '').trim().toLowerCase();
    return ['individual', 'society', 'ngo', 'enterprise'].includes(val) ? val : 'individual';
  }

  function setSelectedAuthRole(nextRole) {
    const safeRole = ['individual', 'society', 'ngo', 'enterprise'].includes(nextRole)
      ? nextRole
      : 'individual';
    const hiddenInput = document.getElementById('auth-role-input');
    if (hiddenInput) hiddenInput.value = safeRole;

    document.querySelectorAll('.auth-role-pill').forEach((btn) => {
      const isSelected = btn.getAttribute('data-auth-role') === safeRole;
      btn.className = isSelected
        ? 'auth-role-pill rounded-xl border-2 border-ink bg-pastelYellow px-2.5 py-2 text-xs font-extrabold text-ink shadow-[2px_2px_0px_#1E293B] transition'
        : 'auth-role-pill rounded-xl border-2 border-ink bg-white px-2.5 py-2 text-xs font-bold text-ink hover:bg-iceCyan transition';
    });
  }

  function redirectToDownloadApp(role) {
    const safeRole = ['individual', 'society', 'ngo', 'enterprise'].includes(role) ? role : 'individual';
    localStorage.setItem('cyclie_active_role', safeRole);
    window.location.href = `./download-app/?role=${encodeURIComponent(safeRole)}`;
  }

  document.querySelectorAll('.auth-role-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      setSelectedAuthRole(btn.getAttribute('data-auth-role'));
    });
  });

  function setProfileDropdown(open) {
    if (!profileDropdown || !profilePillBtn) return;
    profileDropdown.classList.toggle('hidden', !open);
    profilePillBtn.setAttribute('aria-expanded', String(open));
  }

  function renderAuthState() {
    const user = getCurrentUser();
    const isLoggedIn = Boolean(user);

    // Desktop navbar toggle
    navLoggedOut?.classList.toggle('hidden', isLoggedIn);
    navLoggedIn?.classList.toggle('hidden', !isLoggedIn);
    navLoggedIn?.classList.toggle('flex', isLoggedIn);

    // Mobile drawer toggle
    mobileLoggedOut?.classList.toggle('hidden', isLoggedIn);
    mobileLoggedIn?.classList.toggle('hidden', !isLoggedIn);
    mobileLoggedIn?.classList.toggle('flex', isLoggedIn);

    if (user) {
      const initials = getInitials(user.name);
      if (profileAvatarInitials) profileAvatarInitials.textContent = initials;
      if (profilePillName) profilePillName.textContent = user.name;
      if (dropdownUserName) dropdownUserName.textContent = user.name;
      if (dropdownFacilityName) dropdownFacilityName.textContent = user.facility;
      if (dropdownUserEmail) dropdownUserEmail.textContent = user.email;

      if (mobileAvatarInitials) mobileAvatarInitials.textContent = initials;
      if (mobileUserName) mobileUserName.textContent = user.name;
      if (mobileFacilityName) mobileFacilityName.textContent = user.facility;

      if (dashFacilityTitle) dashFacilityTitle.textContent = user.facility;
      if (dashUserSubtitle) dashUserSubtitle.textContent = `Managed by ${user.name} (${user.email})`;
    } else {
      setProfileDropdown(false);
    }
  }

  function switchAuthTab(tab) {
    const isSignIn = tab === 'signin';

    signInForm?.classList.toggle('hidden', !isSignIn);
    signUpForm?.classList.toggle('hidden', isSignIn);

    if (tabSignIn && tabSignUp) {
      tabSignIn.className = isSignIn
        ? 'rounded-lg border-2 border-[#1E293B] bg-[#FDE68A] px-3 py-2 text-xs font-extrabold text-[#1E293B] shadow-[2px_2px_0px_#1E293B] transition'
        : 'rounded-lg px-3 py-2 text-xs font-bold text-[#1E293B] transition hover:bg-white';

      tabSignUp.className = !isSignIn
        ? 'rounded-lg border-2 border-[#1E293B] bg-[#FDE68A] px-3 py-2 text-xs font-extrabold text-[#1E293B] shadow-[2px_2px_0px_#1E293B] transition'
        : 'rounded-lg px-3 py-2 text-xs font-bold text-[#1E293B] transition hover:bg-white';
    }
  }

  function openAuthModal(defaultTab = 'signin') {
    if (!authModal) return;
    switchAuthTab(defaultTab);
    authModal.classList.remove('hidden');
    authModal.classList.add('flex');
    setMobileMenu(false);
  }

  function closeAuthModal() {
    if (!authModal) return;
    authModal.classList.add('hidden');
    authModal.classList.remove('flex');
  }

  function openDashboardModal() {
    if (!dashboardModal) return;
    setProfileDropdown(false);
    setMobileMenu(false);
    dashboardModal.classList.remove('hidden');
    dashboardModal.classList.add('flex');
  }

  function closeDashboardModal() {
    if (!dashboardModal) return;
    dashboardModal.classList.add('hidden');
    dashboardModal.classList.remove('flex');
  }

  function performLogout() {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setProfileDropdown(false);
    setMobileMenu(false);
    closeDashboardModal();
    renderAuthState();
    showToast('Successfully logged out', 'info');
  }

  // Open Auth Modal triggers
  document.querySelectorAll('[data-open-auth]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-open-auth') || 'signin';
      openAuthModal(mode);
    });
  });

  // Tab switch triggers
  tabSignIn?.addEventListener('click', () => switchAuthTab('signin'));
  tabSignUp?.addEventListener('click', () => switchAuthTab('signup'));
  authCloseBtn?.addEventListener('click', closeAuthModal);
  authModal?.addEventListener('click', (e) => {
    if (e.target === authModal) closeAuthModal();
  });

  // Sign Up submit
  signUpForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signup-name')?.value.trim();
    const facility = document.getElementById('signup-facility')?.value.trim();
    const email = document.getElementById('signup-email')?.value.trim();
    const role = getSelectedAuthRole();
    if (!name || !facility || !email) return;

    const newUser = { name, facility, email, role };
    const existing = getRegisteredUsers().filter((u) => u.email.toLowerCase() !== email.toLowerCase());
    existing.push(newUser);
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(existing));

    saveCurrentUser(newUser);
    signUpForm.reset();
    closeAuthModal();
    showToast(`Welcome to Cyclie, ${name}!`);
    redirectToDownloadApp(role);
  });

  // Sign In submit
  signInForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('signin-email')?.value.trim();
    const role = getSelectedAuthRole();
    if (!email) return;

    const matched = getRegisteredUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
    const fallbackName = email
      .split('@')[0]
      .replace(/[._-]/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

    const user = matched
      ? { ...matched, role }
      : {
          name: fallbackName || 'Facility Admin',
          facility: 'Greenwood Residency (RWA)',
          email,
          role,
        };

    saveCurrentUser(user);
    signInForm.reset();
    closeAuthModal();
    showToast(`Signed in as ${user.name}`);
    redirectToDownloadApp(role);
  });

  // 1-Click Quick Demo Login
  quickDemoLoginBtn?.addEventListener('click', () => {
    const role = getSelectedAuthRole();
    const demoUser = {
      name: 'Aarav Mehta',
      facility: 'Greenwood Residency (RWA)',
      email: 'aarav@greenwoodrwa.in',
      role,
    };
    saveCurrentUser(demoUser);
    closeAuthModal();
    showToast(`Quick Demo Login active (${role})`);
    redirectToDownloadApp(role);
  });

  // Profile dropdown & Dashboard triggers
  profilePillBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isClosed = profileDropdown?.classList.contains('hidden');
    setProfileDropdown(Boolean(isClosed));
  });

  document.addEventListener('click', (e) => {
    if (profileDropdown && !profileDropdown.classList.contains('hidden')) {
      if (!navLoggedIn?.contains(e.target)) {
        setProfileDropdown(false);
      }
    }
  });

  const openFullDashboard = () => {
    let role = localStorage.getItem('cyclie_active_role') || 'individual';
    try {
      const savedUser = JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY) || 'null');
      if (savedUser?.role) role = savedUser.role;
    } catch {
      // Ignore parse errors
    }
    window.location.href = `./dashboard/dist/?role=${encodeURIComponent(role)}`;
  };

  document.getElementById('nav-dashboard-btn')?.addEventListener('click', openFullDashboard);
  document.getElementById('dropdown-open-dashboard')?.addEventListener('click', openFullDashboard);
  document.getElementById('mobile-dashboard-btn')?.addEventListener('click', openFullDashboard);

  dashboardCloseBtn?.addEventListener('click', closeDashboardModal);
  dashboardModal?.addEventListener('click', (e) => {
    if (e.target === dashboardModal) closeDashboardModal();
  });

  dashLogPickupBtn?.addEventListener('click', () => {
    liveDivertedKg += 25;
    if (dashDivertedKg) {
      dashDivertedKg.textContent = `${liveDivertedKg.toLocaleString('en-IN')} kg`;
    }
    showToast('+25 kg Dry Recyclable batch logged to ledger');
  });

  // Log Out triggers (Dropdown, Mobile Drawer, Dashboard Modal)
  document.getElementById('logout-btn')?.addEventListener('click', performLogout);
  document.getElementById('mobile-logout-btn')?.addEventListener('click', performLogout);
  document.getElementById('dash-logout-btn')?.addEventListener('click', performLogout);

  // Restore saved auth session on load
  renderAuthState();

  /* ---------------------------------------------------------
     6. DEMO & LEGAL MODALS
  ---------------------------------------------------------- */
  const appModal = document.getElementById('app-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalPanels = document.querySelectorAll('.modal-panel');
  const modalTriggers = document.querySelectorAll('[data-open-modal]');

  function openModal(panelKey) {
    if (!appModal) return;
    modalPanels.forEach((panel) => panel.classList.add('hidden'));
    const target = document.getElementById(`modal-${panelKey}`);
    target?.classList.remove('hidden');
    appModal.classList.remove('hidden');
    appModal.classList.add('flex');
    setMobileMenu(false);
  }

  function closeModal() {
    if (!appModal) return;
    appModal.classList.add('hidden');
    appModal.classList.remove('flex');
  }

  modalTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-open-modal');
      if (target) openModal(target);
    });
  });

  modalCloseBtn?.addEventListener('click', closeModal);
  appModal?.addEventListener('click', (e) => {
    if (e.target === appModal) closeModal();
  });

  const auditModal = document.getElementById('audit-modal');
  const auditCloseBtn = document.getElementById('audit-close-btn');
  const pricingAuditForm = document.getElementById('pricing-audit-form');
  const auditPlanSelect = document.getElementById('audit-plan-select');
  const auditUserName = document.getElementById('audit-user-name');
  const auditOrgName = document.getElementById('audit-org-name');
  const auditContact = document.getElementById('audit-contact');

  function openAuditModal(planValue) {
    if (!auditModal) return;
    if (auditPlanSelect && planValue) {
      auditPlanSelect.value = planValue;
    }
    const currentUser = getCurrentUser();
    if (currentUser) {
      if (auditUserName && !auditUserName.value) auditUserName.value = currentUser.name || '';
      if (auditOrgName && !auditOrgName.value) auditOrgName.value = currentUser.facility || '';
      if (auditContact && !auditContact.value) auditContact.value = currentUser.email || '';
    }
    auditModal.classList.remove('hidden');
    auditModal.classList.add('flex');
    setMobileMenu(false);
    if (window.lucide) window.lucide.createIcons({ nodes: [auditModal] });
  }

  function closeAuditModal() {
    if (!auditModal) return;
    auditModal.classList.add('hidden');
    auditModal.classList.remove('flex');
  }

  document.querySelectorAll('[data-open-audit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedPlan = btn.getAttribute('data-open-audit');
      openAuditModal(selectedPlan);
    });
  });

  auditCloseBtn?.addEventListener('click', closeAuditModal);
  auditModal?.addEventListener('click', (e) => {
    if (e.target === auditModal) closeAuditModal();
  });

  pricingAuditForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const org = auditOrgName?.value.trim() || 'your facility';
    const plan = auditPlanSelect?.value || 'Pro';
    closeAuditModal();
    pricingAuditForm.reset();

    const localizedToast = getLocalizedDemoText('audit.toastMsg', '');
    const toastMessage =
      localizedToast && document.documentElement.lang !== 'en'
        ? `${localizedToast} (${org})`
        : `Free 1-week audit booked for ${org} (${plan})!`;
    showToast(toastMessage, 'green');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeAuditModal();
      closeAuthModal();
      closeDashboardModal();
      setProfileDropdown(false);
    }
  });

  /* ---------------------------------------------------------
     7. FORM SUBMISSIONS (DEMO & AUDIT)
  ---------------------------------------------------------- */
  const demoForm = document.getElementById('demo-form');
  const demoFeedback = document.getElementById('demo-feedback');
  demoForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (demoFeedback) {
      demoFeedback.textContent = 'Demo request received! Our team will reach out within 24 hours.';
      demoFeedback.classList.remove('hidden');
    }
    demoForm.reset();
  });

  const auditForm = document.getElementById('audit-form');
  const auditEmail = document.getElementById('audit-email');
  const auditFeedback = document.getElementById('audit-feedback');
  auditForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = auditEmail?.value.trim();
    if (email && auditFeedback) {
      auditFeedback.textContent = `Thanks! We've queued a free waste audit for ${email}.`;
      auditFeedback.classList.remove('hidden');
      auditForm.reset();
    }
  });

  /* ---------------------------------------------------------
     8. SCROLL REVEAL ANIMATIONS
  ---------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }
});
