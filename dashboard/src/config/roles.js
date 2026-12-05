export const VALID_ROLES = ['individual', 'society', 'ngo', 'enterprise'];

export const AUTH_STORAGE_KEY = 'cyclie_auth_user';
export const ACTIVE_ROLE_KEY = 'cyclie_active_role';

export const ROLES_CONFIG = {
  individual: {
    id: 'individual',
    labelKey: 'role.individual',
    defaultLabel: 'Individual',
    badgeClass: 'bg-[#FDE68A]',
    defaultTab: 'home',
    tabs: [
      {
        id: 'home',
        labelKey: 'dash.indTabHome',
        defaultLabel: 'Home / My Impact',
        shortLabelKey: 'dash.indShortHome',
        defaultShortLabel: 'Home',
      },
      {
        id: 'earnpoints',
        labelKey: 'dash.indTabEarn',
        defaultLabel: 'Earn Points',
        shortLabelKey: 'dash.indShortEarn',
        defaultShortLabel: 'Earn',
      },
      {
        id: 'mycrafts',
        labelKey: 'dash.indTabCrafts',
        defaultLabel: 'My Crafts',
        shortLabelKey: 'dash.indShortCrafts',
        defaultShortLabel: 'Crafts',
      },
      {
        id: 'ecostore',
        labelKey: 'nav.ecoStore',
        defaultLabel: 'Eco-Store',
        shortLabelKey: 'dash.shortStore',
        defaultShortLabel: 'Store',
      },
    ],
  },
  society: {
    id: 'society',
    labelKey: 'role.society',
    defaultLabel: 'Society',
    badgeClass: 'bg-[#C2ECEF]',
    defaultTab: 'overview',
    tabs: [
      {
        id: 'overview',
        labelKey: 'dash.socTabOverview',
        defaultLabel: 'Society Overview',
        shortLabelKey: 'dash.shortOverview',
        defaultShortLabel: 'Overview',
      },
      {
        id: 'segregation',
        labelKey: 'dash.socTabSegregation',
        defaultLabel: 'Daily Segregation Log',
        shortLabelKey: 'dash.shortSegregation',
        defaultShortLabel: 'Segregation',
      },
      {
        id: 'pickups',
        labelKey: 'dash.socTabPickups',
        defaultLabel: 'Pickups & Compliance',
        shortLabelKey: 'dash.shortPickups',
        defaultShortLabel: 'Pickups',
      },
      {
        id: 'ecostore',
        labelKey: 'nav.ecoStore',
        defaultLabel: 'Eco-Store',
        shortLabelKey: 'dash.shortStore',
        defaultShortLabel: 'Store',
      },
    ],
  },
  ngo: {
    id: 'ngo',
    labelKey: 'role.ngo',
    defaultLabel: 'NGO',
    badgeClass: 'bg-[#DCFCE7]',
    defaultLabelFallback: 'NGO',
    defaultTab: 'overview',
    tabs: [
      {
        id: 'overview',
        labelKey: 'dash.ngoTabOverview',
        defaultLabel: 'NGO Overview',
        shortLabelKey: 'dash.shortOverview',
        defaultShortLabel: 'Overview',
      },
      {
        id: 'mycrafts',
        labelKey: 'dash.ngoTabPublish',
        defaultLabel: 'Publish & Manage Products',
        shortLabelKey: 'dash.shortPublish',
        defaultShortLabel: 'Publish',
      },
      {
        id: 'community',
        labelKey: 'dash.ngoTabCommunity',
        defaultLabel: 'Community Drives',
        shortLabelKey: 'dash.shortDrives',
        defaultShortLabel: 'Drives',
      },
      {
        id: 'ecostore',
        labelKey: 'nav.ecoStore',
        defaultLabel: 'Eco-Store',
        shortLabelKey: 'dash.shortStore',
        defaultShortLabel: 'Store',
      },
    ],
  },
  enterprise: {
    id: 'enterprise',
    labelKey: 'role.enterprise',
    defaultLabel: 'Enterprise',
    badgeClass: 'bg-[#FDBA74]',
    defaultTab: 'overview',
    tabs: [
      {
        id: 'overview',
        labelKey: 'dash.entTabOverview',
        defaultLabel: 'Enterprise Analytics',
        shortLabelKey: 'dash.shortAnalytics',
        defaultShortLabel: 'Analytics',
      },
      {
        id: 'pickups',
        labelKey: 'dash.entTabPickups',
        defaultLabel: 'Bulk Pickups',
        shortLabelKey: 'dash.shortPickups',
        defaultShortLabel: 'Pickups',
      },
      {
        id: 'compliance',
        labelKey: 'dash.entTabCompliance',
        defaultLabel: 'Compliance & EPR',
        shortLabelKey: 'dash.shortEpr',
        defaultShortLabel: 'EPR',
      },
      {
        id: 'ecostore',
        labelKey: 'nav.ecoStore',
        defaultLabel: 'Eco-Store',
        shortLabelKey: 'dash.shortStore',
        defaultShortLabel: 'Store',
      },
    ],
  },
};

export function normalizeRole(candidate) {
  const clean = String(candidate || '').trim().toLowerCase();
  return VALID_ROLES.includes(clean) ? clean : 'individual';
}

export function resolveActiveRole() {
  if (typeof window === 'undefined') return 'individual';

  const params = new URLSearchParams(window.location.search);
  const urlRole = (params.get('role') || '').trim().toLowerCase();
  if (VALID_ROLES.includes(urlRole)) {
    return urlRole;
  }

  try {
    const savedRole = (localStorage.getItem(ACTIVE_ROLE_KEY) || '').trim().toLowerCase();
    if (VALID_ROLES.includes(savedRole)) {
      return savedRole;
    }

    const authRaw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (authRaw) {
      const parsed = JSON.parse(authRaw);
      const userRole = (parsed?.role || '').trim().toLowerCase();
      if (VALID_ROLES.includes(userRole)) {
        return userRole;
      }
    }
  } catch {
    // Ignore storage read errors
  }

  return 'individual';
}

export function persistActiveRole(role) {
  const safeRole = normalizeRole(role);
  try {
    localStorage.setItem(ACTIVE_ROLE_KEY, safeRole);
    const authRaw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (authRaw) {
      const parsed = JSON.parse(authRaw);
      parsed.role = safeRole;
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(parsed));
    }
  } catch {
    // Ignore storage errors
  }
  return safeRole;
}

export function getRoleConfig(role) {
  return ROLES_CONFIG[normalizeRole(role)];
}

export function normalizeTabForRole(role, candidateTab) {
  const cfg = getRoleConfig(role);
  const raw = String(candidateTab || '').replace(/^#/, '').trim().toLowerCase();
  const validIds = cfg.tabs.map((tab) => tab.id);

  if (validIds.includes(raw)) return raw;
  if (raw === 'overview' && validIds.includes('home')) return 'home';
  if (raw === 'home' && validIds.includes('overview')) return 'overview';
  if (raw === 'publish' && validIds.includes('mycrafts')) return 'mycrafts';
  return cfg.defaultTab;
}
