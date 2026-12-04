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

    const palette =
      variant === 'info'
        ? 'border border-[#38BDF8] bg-[#F0F9FF] text-[#0369A1] shadow-lg'
        : 'border border-[#22C55E] bg-white text-[#0F172A] shadow-lg';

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
      activeBtn: 'border-orangeBright bg-orangeBright text-white',
      idleBtn: 'border-orangeBright bg-[#FFF7ED] text-heading hover:bg-orangeBright hover:text-white',
      box: 'bright-card mt-7 border-2 border-orangeBright bg-[#FFF7ED]/50 p-6 sm:p-7',
      dot: 'h-3.5 w-3.5 rounded-full bg-orangeBright',
      keys: ['demo.i1Name', 'demo.i1Bin', 'demo.i1Where', 'demo.i1Reward'],
      fallback: {
        name: 'Chips Packet',
        bin: 'Dry Non-Recyclable Bin',
        where: 'Sent to a Cement Factory as Fuel — Zero Landfill!',
        reward: 'Log this at home to earn +15 to +30 Eco-Points',
      },
    },
    2: {
      activeBtn: 'border-greenBright bg-greenBright text-white',
      idleBtn: 'border-greenBright bg-[#F0FDF4] text-heading hover:bg-greenBright hover:text-white',
      box: 'bright-card mt-7 border-2 border-greenBright bg-[#F0FDF4]/60 p-6 sm:p-7',
      dot: 'h-3.5 w-3.5 rounded-full bg-greenBright',
      keys: ['demo.i2Name', 'demo.i2Bin', 'demo.i2Where', 'demo.i2Reward'],
      fallback: {
        name: 'Vegetable Peels',
        bin: 'Green Wet Compost Bin',
        where: 'Composted on-site or locally into rich garden soil',
        reward: 'Snap a quick compost bin photo to earn +25 Eco-Points',
      },
    },
    3: {
      activeBtn: 'border-skyBlue bg-skyBlue text-white',
      idleBtn: 'border-skyBlue bg-[#F0F9FF] text-heading hover:bg-skyBlue hover:text-white',
      box: 'bright-card mt-7 border-2 border-skyBlue bg-[#F0F9FF]/60 p-6 sm:p-7',
      dot: 'h-3.5 w-3.5 rounded-full bg-skyBlue',
      keys: ['demo.i3Name', 'demo.i3Bin', 'demo.i3Where', 'demo.i3Reward'],
      fallback: {
        name: 'Newspaper / Cardboard',
        bin: 'Light Blue Dry Recyclable Bin',
        where: 'Picked up clean by local kabadiwalas & recyclers 3x faster',
        reward: 'Sort clean paper and log it to earn +15 to +30 Eco-Points',
      },
    },
    4: {
      activeBtn: 'border-redBright bg-redBright text-white',
      idleBtn: 'border-redBright bg-[#FEF2F2] text-heading hover:bg-redBright hover:text-white',
      box: 'bright-card mt-7 border-2 border-redBright bg-[#FEF2F2]/60 p-6 sm:p-7',
      dot: 'h-3.5 w-3.5 rounded-full bg-redBright',
      keys: ['demo.i4Name', 'demo.i4Bin', 'demo.i4Where', 'demo.i4Reward'],
      fallback: {
        name: 'Old Phone Charger',
        bin: 'Red E-Waste / Hazardous Bin',
        where: 'Sent safely to licensed e-waste dismantlers (never the dump)',
        reward: 'Separate hazardous electronics to earn +30 Eco-Points',
      },
    },
    5: {
      activeBtn: 'border-cyanMain bg-cyanMain text-white',
      idleBtn: 'border-cyanMain bg-[#ECFEFF] text-heading hover:bg-cyanMain hover:text-white',
      box: 'bright-card mt-7 border-2 border-cyanMain bg-[#ECFEFF]/60 p-6 sm:p-7',
      dot: 'h-3.5 w-3.5 rounded-full bg-cyanMain',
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
      btn.className = `demo-item-btn rounded-xl border-2 px-4 py-2.5 text-sm font-bold shadow-sm transition ${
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

      // Close other FAQ panels for clean, calm spacing
      faqToggles.forEach((otherToggle) => {
        if (otherToggle === toggle) return;
        otherToggle.setAttribute('aria-expanded', 'false');
        const otherItem = otherToggle.closest('.faq-item');
        const otherPanel = otherItem?.querySelector('.faq-panel');
        const otherChevron = otherToggle.querySelector('.faq-chevron');
        otherPanel?.classList.add('hidden');
        otherChevron?.classList.remove('rotate-180', 'text-cyanMain');
        otherChevron?.classList.add('text-muted');
        if (otherItem) {
          otherItem.className = 'faq-item overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white';
        }
      });

      const nextExpanded = !isExpanded;
      toggle.setAttribute('aria-expanded', String(nextExpanded));
      panel?.classList.toggle('hidden', !nextExpanded);

      if (chevron) {
        chevron.classList.toggle('rotate-180', nextExpanded);
        chevron.classList.toggle('text-cyanMain', nextExpanded);
        chevron.classList.toggle('text-muted', !nextExpanded);
      }

      if (parentItem) {
        parentItem.className = nextExpanded
          ? 'faq-item overflow-hidden rounded-2xl border-2 border-skyBlue bg-[#F0F9FF]/50'
          : 'faq-item overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white';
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
    renderAuthState();
  }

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
        ? 'rounded-lg bg-[#06B6D4] px-3 py-2 text-xs font-semibold text-white transition'
        : 'rounded-lg px-3 py-2 text-xs font-semibold text-[#475569] transition hover:text-[#0F172A]';

      tabSignUp.className = !isSignIn
        ? 'rounded-lg bg-[#06B6D4] px-3 py-2 text-xs font-semibold text-white transition'
        : 'rounded-lg px-3 py-2 text-xs font-semibold text-[#475569] transition hover:text-[#0F172A]';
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
    if (!name || !facility || !email) return;

    const newUser = { name, facility, email };
    const existing = getRegisteredUsers().filter((u) => u.email.toLowerCase() !== email.toLowerCase());
    existing.push(newUser);
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(existing));

    saveCurrentUser(newUser);
    signUpForm.reset();
    closeAuthModal();
    showToast(`Welcome to Cyclie, ${name}!`);
  });

  // Sign In submit
  signInForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('signin-email')?.value.trim();
    if (!email) return;

    const matched = getRegisteredUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
    const fallbackName = email
      .split('@')[0]
      .replace(/[._-]/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

    const user = matched || {
      name: fallbackName || 'Facility Admin',
      facility: 'Greenwood Residency (RWA)',
      email,
    };

    saveCurrentUser(user);
    signInForm.reset();
    closeAuthModal();
    showToast(`Signed in as ${user.name}`);
  });

  // 1-Click Quick Demo Login
  quickDemoLoginBtn?.addEventListener('click', () => {
    const demoUser = {
      name: 'Aarav Mehta',
      facility: 'Greenwood Residency (RWA)',
      email: 'aarav@greenwoodrwa.in',
    };
    saveCurrentUser(demoUser);
    closeAuthModal();
    showToast('Quick Demo Login active — Greenwood Residency');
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
    window.location.href = './dashboard/dist/';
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

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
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
