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
    <header className="no-print sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/95 px-4 py-3 backdrop-blur-md sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
        {/* Left: Mobile Menu + Title & Date */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open menu"
            className="rounded-xl border border-[#E2E8F0] bg-white p-2 text-[#065F46] hover:bg-[#F8FAFC] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <h1 className="font-display text-lg font-bold tracking-tight text-[#0F172A] sm:text-xl">
              {t(currentNav.labelKey)}
            </h1>
            <p className="text-xs text-[#475569]">{todayFormatted}</p>
          </div>
        </div>

        {/* Right: Facility Switcher + Language + Log Waste + Notifications + Reset */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Facility Switcher */}
          <div className="relative flex items-center">
            <Building2 className="pointer-events-none absolute left-3 h-4 w-4 text-[#065F46]" />
            <select
              aria-label="Switch Facility"
              value={facilityId}
              onChange={(e) => onSelectFacility(e.target.value)}
              className="rounded-xl border border-[#E2E8F0] bg-white py-2 pl-9 pr-8 text-xs font-semibold text-[#0F172A] transition hover:border-[#10B981] focus:border-[#10B981] focus:outline-none sm:text-sm"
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

          {/* Primary CTA: + Log Waste */}
          <button
            type="button"
            onClick={onOpenLogModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#10B981] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#059669] sm:text-sm"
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
              className="relative rounded-xl border border-[#E2E8F0] bg-white p-2 text-[#475569] transition hover:border-[#10B981] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#10B981] text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-12 z-50 w-80 rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-lg">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                  <span className="font-display text-xs font-bold text-[#0F172A]">
                    {t('dash.notifications')}
                  </span>
                  <span className="rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-semibold text-[#065F46]">
                    Live
                  </span>
                </div>
                <div className="mt-2 max-h-64 space-y-2 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="py-4 text-center text-xs text-[#475569]">No recent events.</p>
                  ) : (
                    notifications.slice(0, 8).map((n) => (
                      <div
                        key={n.id}
                        className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 text-xs"
                      >
                        <p className="font-medium text-[#0F172A]">{n.text}</p>
                        <p className="mt-0.5 text-[10px] text-[#475569]">{n.time}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Subtle Reset Demo Button */}
          <button
            type="button"
            onClick={onResetDemo}
            title={t('dash.resetDemo')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-[#475569] transition hover:border-[#10B981] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t('dash.resetDemo')}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
