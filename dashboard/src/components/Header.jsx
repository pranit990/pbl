import { useEffect, useRef, useState } from 'react';
import { Bell, ChevronDown, LogOut, Menu, Plus, RotateCcw, Sparkles, UserCheck } from 'lucide-react';
import { getRoleConfig, ROLES_CONFIG, VALID_ROLES } from '../config/roles';
import { useLanguage } from '../i18n/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';

export default function Header({
  currentRole = 'individual',
  onSwitchRole,
  currentTabObj,
  facilityId,
  facilities,
  onFacilityChange,
  onOpenLogModal,
  onResetDemo,
  onOpenMobileMenu,
  recentActivity,
  userProfile,
}) {
  const { t } = useLanguage();
  const [notifOpen, setNotifOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);

  const notifRef = useRef(null);
  const roleMenuRef = useRef(null);

  const roleCfg = getRoleConfig(currentRole);
  const showFacilityControls = currentRole === 'society' || currentRole === 'enterprise';

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (roleMenuRef.current && !roleMenuRef.current.contains(e.target)) {
        setRoleMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const titleLabel =
    currentTabObj && t(currentTabObj.labelKey) !== currentTabObj.labelKey
      ? t(currentTabObj.labelKey)
      : currentTabObj?.defaultLabel || 'Dashboard';

  const roleBadgeText =
    t(roleCfg.labelKey) !== roleCfg.labelKey ? t(roleCfg.labelKey) : roleCfg.defaultLabel;

  return (
    <header className="sticky top-0 z-30 border-b-2 border-[#1E293B] bg-[#C2ECEF] px-4 py-3.5 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Left: Hamburger + Title + Role Badge */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#1E293B] bg-white text-[#1E293B] shadow-[2px_2px_0px_#1E293B] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-lg font-extrabold tracking-tight text-[#1E293B] sm:text-xl">
                {titleLabel}
              </h1>
              <span
                className={`rounded-full border-2 border-[#1E293B] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1E293B] shadow-[2px_2px_0px_#1E293B] ${roleCfg.badgeClass}`}
              >
                {roleBadgeText}
              </span>
            </div>
            <p className="hidden text-xs font-bold text-[#1E293B]/75 sm:block">
              {showFacilityControls
                ? facilities?.[facilityId]?.name || 'Cyclie Facility'
                : userProfile?.name || 'Cyclie Zero-Waste App'}
            </p>
          </div>
        </div>

        {/* Right: Facility Switcher (Society/Enterprise), Language, Switch Role (Demo), Log Waste */}
        <div className="flex flex-wrap items-center gap-2.5">
          {showFacilityControls && (
            <select
              aria-label="Select Demo Facility"
              value={facilityId}
              onChange={(e) => onFacilityChange(e.target.value)}
              className="hidden sm:block rounded-xl border-2 border-[#1E293B] bg-white px-3 py-2 text-xs font-extrabold text-[#1E293B] shadow-[2px_2px_0px_#1E293B] focus:outline-none"
            >
              {Object.values(facilities).map((fac) => (
                <option key={fac.id} value={fac.id}>
                  {fac.name}
                </option>
              ))}
            </select>
          )}

          <ThemeToggle />
          <LanguageSwitcher compact />

          {showFacilityControls && (
            <button
              type="button"
              onClick={onOpenLogModal}
              className="pop-btn bg-[#FDBA74] px-3.5 py-2 text-xs font-extrabold text-[#1E293B] hover:bg-[#FB923C]"
            >
              <Plus className="h-4 w-4" strokeWidth={2.5} />
              <span className="hidden sm:inline">{t('dash.logWasteBtn')}</span>
            </button>
          )}

          {/* Switch Role (Demo) Profile Dropdown */}
          <div className="relative" ref={roleMenuRef}>
            <button
              type="button"
              data-testid="role-switcher-btn"
              onClick={() => setRoleMenuOpen((prev) => !prev)}
              aria-expanded={roleMenuOpen}
              className="flex items-center gap-2 rounded-xl border-2 border-[#1E293B] bg-[#FDE68A] px-3 py-2 text-xs font-extrabold text-[#1E293B] shadow-[2px_2px_0px_#1E293B] transition hover:bg-[#FACC15]"
            >
              <UserCheck className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{t('dash.switchRoleDemo')}</span>
              <span className="sm:hidden">{roleBadgeText}</span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0" />
            </button>

            {roleMenuOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl border-2 border-[#1E293B] bg-white p-3 shadow-[5px_5px_0px_#1E293B] z-50">
                <div className="border-b-2 border-[#1E293B]/15 pb-2.5 mb-2.5">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">
                    {t('dash.switchRoleHeading')}
                  </p>
                  {userProfile?.email && (
                    <p className="mt-0.5 truncate text-xs font-bold text-[#1E293B]">
                      {userProfile.name || 'User'} · {userProfile.email}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  {VALID_ROLES.map((rKey) => {
                    const cfg = ROLES_CONFIG[rKey];
                    const active = currentRole === rKey;
                    const lbl = t(cfg.labelKey) !== cfg.labelKey ? t(cfg.labelKey) : cfg.defaultLabel;
                    return (
                      <button
                        key={rKey}
                        type="button"
                        data-role-option={rKey}
                        onClick={() => {
                          onSwitchRole?.(rKey);
                          setRoleMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-extrabold transition ${
                          active
                            ? 'border-2 border-[#1E293B] bg-[#FDE68A] text-[#1E293B] shadow-[2px_2px_0px_#1E293B]'
                            : 'border-2 border-transparent bg-[#F8FAFC] text-[#1E293B] hover:border-[#1E293B] hover:bg-[#E6F9FA]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Sparkles className="h-3.5 w-3.5" />
                          {lbl}
                        </span>
                        {active && (
                          <span className="rounded-full border border-[#1E293B] bg-white px-2 py-0.5 text-[10px]">
                            Active
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 pt-2.5 border-t-2 border-[#1E293B]/15 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetDemo?.();
                      setRoleMenuOpen(false);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#1E293B] bg-[#F8FAFC] px-2.5 py-1.5 text-[11px] font-extrabold text-[#1E293B] hover:bg-[#E6F9FA]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset Demo
                  </button>
                  <a
                    href="/index.html"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#1E293B] bg-white px-2.5 py-1.5 text-[11px] font-extrabold text-[#1E293B] hover:bg-[#FFE4E6]"
                  >
                    <LogOut className="h-3 w-3" />
                    Landing
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Notification Bell */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="Recent notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#1E293B] bg-white text-[#1E293B] shadow-[2px_2px_0px_#1E293B] transition hover:bg-[#FEF08A]"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border border-[#1E293B] bg-[#FB923C]" />
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl border-2 border-[#1E293B] bg-white p-4 shadow-[4px_4px_0px_#1E293B] z-50">
                <div className="mb-2 flex items-center justify-between border-b-2 border-[#1E293B]/15 pb-2">
                  <span className="font-display text-xs font-extrabold uppercase tracking-wide text-[#1E293B]">
                    Recent Activity
                  </span>
                  <span className="rounded-full border border-[#1E293B] bg-[#C2ECEF] px-2 py-0.5 text-[10px] font-extrabold text-[#1E293B]">
                    Live
                  </span>
                </div>
                <ul className="max-h-56 space-y-2.5 overflow-y-auto text-xs">
                  {recentActivity.slice(0, 6).map((act) => (
                    <li
                      key={act.id}
                      className="rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] p-2.5"
                    >
                      <p className="font-bold text-[#1E293B]">{act.text}</p>
                      <span className="mt-0.5 block text-[11px] font-semibold text-[#1E293B]/65">
                        {act.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
