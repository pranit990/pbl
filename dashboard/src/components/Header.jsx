import { useEffect, useRef, useState } from 'react';
import { Bell, Building2, Menu, Plus, RotateCcw } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import { NAV_ITEMS } from './Sidebar';

export default function Header({
  activeTab,
  facilityId,
  facilities,
  onSelectFacility,
  onOpenLogModal,
  onResetDemo,
  onOpenMobileMenu,
  notifications,
  unreadCount,
  onMarkNotificationsRead,
}) {
  const { t } = useLanguage();
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);

  const currentNav = NAV_ITEMS.find((i) => i.id === activeTab) || NAV_ITEMS[0];
  const todayFormatted = new Date().toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  useEffect(() => {
    const handleOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const toggleNotifs = () => {
    const next = !notifOpen;
    setNotifOpen(next);
    if (next) onMarkNotificationsRead();
  };

  return (
    <header className="no-print sticky top-0 z-30 border-b-2 border-[#1E293B] bg-[#C2ECEF] px-4 py-3 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
        {/* Left: Mobile Menu + Title & Date */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open menu"
            className="pop-btn rounded-xl bg-white p-2 text-[#1E293B] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <h1 className="font-display text-lg font-extrabold tracking-tight text-[#1E293B] sm:text-xl">
              {t(currentNav.labelKey)}
            </h1>
            <p className="text-xs font-semibold text-[#1E293B]/80">{todayFormatted}</p>
          </div>
        </div>

        {/* Right: Facility Switcher + Language + Log Waste + Notifications + Reset */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Facility Switcher */}
          <div className="relative flex items-center">
            <Building2 className="pointer-events-none absolute left-3 h-4 w-4 text-[#1E293B]" />
            <select
              aria-label="Switch Facility"
              value={facilityId}
              onChange={(e) => onSelectFacility(e.target.value)}
              className="rounded-xl border-2 border-[#1E293B] bg-white py-2 pl-9 pr-8 text-xs font-bold text-[#1E293B] shadow-[3px_3px_0px_#1E293B] transition focus:bg-[#FEF9C3] focus:outline-none sm:text-sm"
            >
              {Object.values(facilities).map((fac) => (
                <option key={fac.id} value={fac.id}>
                  {fac.name}
                </option>
              ))}
            </select>
          </div>

          {/* Multilingual Switcher */}
          <LanguageSwitcher compact />

          {/* Primary CTA: + Log Waste (Soft Coral-Peach) */}
          <button
            type="button"
            onClick={onOpenLogModal}
            className="pop-btn bg-[#FDBA74] px-3.5 py-2 text-xs font-extrabold text-[#1E293B] hover:bg-[#F59E6C] sm:text-sm"
          >
            <Plus className="h-4 w-4" />
            <span>{t('dash.logWasteBtn')}</span>
          </button>

          {/* Notification Bell */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={toggleNotifs}
              aria-label={t('dash.notifications')}
              className="pop-btn relative bg-white p-2 text-[#1E293B] hover:bg-[#FEF08A]"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#1E293B] bg-[#FDBA74] text-[10px] font-extrabold text-[#1E293B]">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-12 z-50 w-80 rounded-2xl border-2 border-[#1E293B] bg-white p-3 shadow-[4px_4px_0px_#1E293B]">
                <div className="flex items-center justify-between border-b-2 border-[#1E293B]/15 pb-2">
                  <span className="font-display text-xs font-extrabold text-[#1E293B]">
                    {t('dash.notifications')}
                  </span>
                  <span className="rounded-full border-2 border-[#1E293B] bg-[#FDE68A] px-2 py-0.5 text-[10px] font-extrabold text-[#1E293B]">
                    Live
                  </span>
                </div>
                <div className="mt-2 max-h-64 space-y-2 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="py-4 text-center text-xs font-medium text-[#1E293B]/75">No recent events.</p>
                  ) : (
                    notifications.slice(0, 8).map((n) => (
                      <div
                        key={n.id}
                        className="rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] p-2.5 text-xs shadow-[2px_2px_0px_#1E293B]"
                      >
                        <p className="font-bold text-[#1E293B]">{n.text}</p>
                        <p className="mt-0.5 text-[10px] font-semibold text-[#1E293B]/70">{n.time}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Reset Demo Button (Crisp Off-White) */}
          <button
            type="button"
            onClick={onResetDemo}
            title={t('dash.resetDemo')}
            className="pop-btn bg-[#F1F5F9] px-3 py-2 text-xs font-bold text-[#1E293B] hover:bg-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t('dash.resetDemo')}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
