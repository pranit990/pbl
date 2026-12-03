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
        ? 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#065F46] shadow-lg'
        : 'border border-[#10B981] bg-white text-[#0F172A] shadow-lg';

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
     4. INTERACTIVE WASTE-SORTER WIDGET
  ---------------------------------------------------------- */
  const sorterDatabase = [
    {
      keywords: ['chips', 'packet', 'wrapper', 'lays', 'kurkure', 'biscuit', 'snack', 'mlp', 'sachet', 'noodle'],
      name: 'Chips Packet / Multi-Layer Wrapper',
      bin: 'Dry Non-Recyclable',
      theme: 'indigo',
      route: 'Dry Non-Recyclable → Routed to Cement Kiln as RDF',
      tip: 'Empty crumbs completely and keep dry—no rinsing required.',
    },
    {
      keywords: ['milk', 'carton', 'tetra', 'tetrapak', 'juice box'],
      name: 'Milk Carton (Tetra Pak)',
      bin: 'Dry Recyclable',
      theme: 'teal',
      route: 'Dry Recyclable → Pulped at Verified Paper & Carton Mill',
      tip: 'Rinse lightly, flatten flat, and place in the Dry Recyclable bin.',
    },
    {
      keywords: ['cardboard', 'box', 'amazon', 'flipkart', 'corrugated', 'paper', 'newspaper', 'magazine'],
      name: 'Cardboard Box / Clean Paper',
      bin: 'Dry Recyclable',
      theme: 'teal',
      route: 'Dry Recyclable → Direct Bulk Pickup to Paper Mill',
      tip: 'Flatten boxes to save storage space and keep away from wet waste.',
    },
    {
      keywords: ['kitchen', 'scraps', 'food', 'peel', 'banana', 'vegetable', 'fruit', 'leftover', 'coffee', 'tea', 'organic'],
      name: 'Kitchen Scraps & Food Waste',
      bin: 'Wet / Organic',
      theme: 'emerald',
      route: 'Wet Organic → On-Site Composting or Biogas Plant',
      tip: 'Keep free of plastic bags or spoons so compost stays 100% pure.',
    },
    {
      keywords: ['glass', 'bottle', 'jar'],
      name: 'Glass Bottle / Jar',
      bin: 'Dry Recyclable',
      theme: 'teal',
      route: 'Dry Recyclable → Crushed & Remelted at Glass Foundry',
      tip: 'Empty liquids and keep intact (do not shatter) for safe handling.',
    },
    {
      keywords: ['plastic bottle', 'pet', 'water bottle', 'coke', 'soda', 'hdpe', 'shampoo', 'can', 'tin', 'aluminum'],
      name: 'PET Bottle / Metal Can',
      bin: 'Dry Recyclable',
      theme: 'teal',
      route: 'Dry Recyclable → Verified Plastic / Metal Recycler',
      tip: 'Crush bottles to reduce volume and leave caps screwed on.',
    },
    {
      keywords: ['battery', 'ewaste', 'e-waste', 'charger', 'bulb', 'phone', 'cable'],
      name: 'E-Waste / Batteries',
      bin: 'Special E-Waste',
      theme: 'purple',
      route: 'Special Collection → Certified E-Waste Dismantler',
      tip: 'Never mix with regular bins—drop in your building’s monthly e-waste box.',
    },
  ];

  const themeClasses = {
    emerald: {
      badge: 'border border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]',
      dot: 'bg-[#10B981]',
    },
    teal: {
      badge: 'border border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]',
      dot: 'bg-[#2563EB]',
    },
    indigo: {
      badge: 'border border-[#C7D2FE] bg-[#EEF2FF] text-[#4338CA]',
      dot: 'bg-[#6366F1]',
    },
    purple: {
      badge: 'border border-[#FECDD3] bg-[#FFF1F2] text-[#BE123C]',
      dot: 'bg-[#F43F5E]',
    },
  };

  const sorterForm = document.getElementById('sorter-form');
  const sorterInput = document.getElementById('sorter-input');
  const sorterChips = document.querySelectorAll('.sorter-chip');
  const resultItemName = document.getElementById('result-item-name');
  const resultBinBadge = document.getElementById('result-bin-badge');
  const resultBinDot = document.getElementById('result-bin-dot');
  const resultBinLabel = document.getElementById('result-bin-label');
  const resultRoute = document.getElementById('result-route');
  const resultTip = document.getElementById('result-tip');

  function classifyWaste(rawQuery) {
    const query = rawQuery.trim().toLowerCase();
    if (!query) return null;

    const match = sorterDatabase.find((entry) =>
      entry.keywords.some((kw) => query.includes(kw) || kw.includes(query))
    );

    if (match) {
      return {
        displayName: rawQuery.trim(),
        bin: match.bin,
        theme: match.theme,
        route: match.route,
        tip: match.tip,
      };
    }

    return {
      displayName: rawQuery.trim(),
      bin: 'Dry Non-Recyclable',
      theme: 'indigo',
      route: 'Dry Non-Recyclable → Assessed & Routed via RDF Co-Processing',
      tip: 'Keep dry and separate from wet kitchen waste. Our facility audit tags new items automatically.',
    };
  }

  function renderSorterResult(queryText, customDisplayName) {
    const result = classifyWaste(queryText);
    if (!result) return;

    const palette = themeClasses[result.theme] || themeClasses.indigo;

    if (resultItemName) resultItemName.textContent = customDisplayName || result.displayName;
    if (resultBinLabel) resultBinLabel.textContent = result.bin;
    if (resultBinBadge) {
      resultBinBadge.className = `inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${palette.badge}`;
    }
    if (resultBinDot) {
      resultBinDot.className = `h-2 w-2 rounded-full ${palette.dot}`;
    }
    if (resultRoute) resultRoute.textContent = result.route;
    if (resultTip) {
      resultTip.innerHTML = `<strong class="text-[#0F172A]">Prep tip:</strong> ${result.tip}`;
    }
  }

  sorterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = sorterInput?.value || '';
    if (val.trim()) renderSorterResult(val);
  });

  sorterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const itemKey = chip.getAttribute('data-item') || chip.textContent.trim();
      const displayLabel = chip.textContent.trim();
      if (sorterInput) sorterInput.value = displayLabel;

      sorterChips.forEach((c) => c.classList.remove('border-[#10B981]', 'bg-[#ECFDF5]', 'text-[#065F46]'));
      chip.classList.add('border-[#10B981]', 'bg-[#ECFDF5]', 'text-[#065F46]');

      renderSorterResult(itemKey, displayLabel);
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
        ? 'rounded-lg bg-[#10B981] px-3 py-2 text-xs font-semibold text-white transition'
        : 'rounded-lg px-3 py-2 text-xs font-semibold text-[#475569] transition hover:text-[#0F172A]';

      tabSignUp.className = !isSignIn
        ? 'rounded-lg bg-[#10B981] px-3 py-2 text-xs font-semibold text-white transition'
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
