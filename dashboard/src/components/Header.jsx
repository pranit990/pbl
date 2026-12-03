import { useEffect, useRef, useState } from 'react';
import { Bell, Building2, Menu, Plus, RotateCcw } from 'lucide-react';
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
    <header className="no-print sticky top-0 z-30 border-b-[2.5px] border-black bg-[#ECFEFF]/95 px-4 py-3 backdrop-blur-md sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
        {/* Left: Mobile Menu + Title & Date */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open menu"
            className="pop-btn rounded-xl bg-[#FDE047] p-2 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-lg font-extrabold tracking-tight text-black sm:text-xl">
                {currentNav.label}
              </h1>
              <span className="hidden rounded-full border-2 border-black bg-[#FEF08A] px-2.5 py-0.5 text-[11px] font-extrabold text-black sm:inline-block">
                {currentNav.subtitle}
              </span>
            </div>
            <p className="text-xs font-bold text-slate-700">{todayFormatted}</p>
          </div>
        </div>

        {/* Right: Facility Switcher + Actions */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Facility Switcher Dropdown */}
          <div className="relative flex items-center">
            <Building2 className="pointer-events-none absolute left-3 h-4 w-4 text-black" />
            <select
              aria-label="Switch Facility"
              value={facilityId}
              onChange={(e) => onSelectFacility(e.target.value)}
              className="rounded-xl border-2 border-black bg-white py-2 pl-9 pr-8 text-xs font-extrabold text-black shadow-pop-sm focus:bg-[#FEF9C3] focus:outline-none sm:text-sm"
            >
              {Object.values(facilities).map((fac) => (
                <option key={fac.id} value={fac.id}>
                  {fac.name}
                </option>
              ))}
            </select>
          </div>

          {/* Primary CTA: + Log Today's Waste */}
          <button
            type="button"
            onClick={onOpenLogModal}
            className="pop-btn bg-[#FB923C] px-3.5 py-2 text-xs sm:text-sm"
          >
            <Plus className="h-4 w-4" />
            <span>Log Today&apos;s Waste</span>
          </button>

          {/* Notification Bell */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={toggleNotifs}
              aria-label="Notifications"
              className="pop-btn relative bg-white p-2"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-black bg-[#FB923C] text-[10px] font-extrabold text-black">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="pop-card absolute right-0 top-12 z-50 w-80 bg-white p-3">
                <div className="flex items-center justify-between border-b-2 border-black pb-2">
                  <span className="font-display text-xs font-extrabold uppercase tracking-wider text-black">
                    Live Activity Feed
                  </span>
                  <span className="rounded-full border border-black bg-[#67E8F9] px-2 py-0.5 text-[10px] font-extrabold">
                    Real-Time
                  </span>
                </div>
                <div className="mt-2 max-h-64 space-y-2 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="py-4 text-center text-xs font-semibold text-slate-500">
                      No recent events yet.
                    </p>
                  ) : (
                    notifications.slice(0, 8).map((n) => (
                      <div
                        key={n.id}
                        className="rounded-xl border border-black bg-[#F0FDFA] p-2.5 text-xs"
                      >
                        <p className="font-bold text-black">{n.text}</p>
                        <p className="mt-0.5 text-[10px] font-semibold text-slate-600">{n.time}</p>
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
            title="Reset Demo Data"
            className="pop-btn bg-[#E0F2FE] px-3 py-2 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset Demo</span>
          </button>
        </div>
      </div>
    </header>
  );
}
