import {
  ArrowLeft,
  Award,
  Camera,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Factory,
  LayoutDashboard,
  Recycle,
  ShoppingBag,
  Sparkles,
  Truck,
  Users,
  X,
} from 'lucide-react';
import { BRAND_NAME } from '../data/seedData';
import { useLanguage } from '../i18n/LanguageContext';

export const NAV_ITEMS = [
  { id: 'overview', labelKey: 'dash.navOverview', label: 'Overview', icon: LayoutDashboard },
  { id: 'segregation', labelKey: 'dash.navSegregation', label: 'Segregation Log', icon: ClipboardList },
  { id: 'sorter', labelKey: 'dash.navSorter', label: 'Smart Sorter', icon: Sparkles },
  { id: 'pickups', labelKey: 'dash.navPickups', label: 'Recycler Pickups', icon: Truck },
  { id: 'rdf', labelKey: 'dash.navRdf', label: 'RDF Diversion', icon: Factory },
  { id: 'community', labelKey: 'dash.navCommunity', label: 'Community & Drives', icon: Users },
  { id: 'ecostore', labelKey: 'dash.navEcoStore', label: 'Eco-Store', icon: ShoppingBag },
  { id: 'earnpoints', labelKey: 'dash.navEarnPoints', label: 'Earn Points', icon: Camera },
  { id: 'compliance', labelKey: 'dash.navCompliance', label: 'Compliance & EPR', icon: Award },
];

export default function Sidebar({
  activeTab,
  onSelectTab,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  facilityShortName,
  userProfile,
  ecoPoints,
}) {
  const { t } = useLanguage();

  const renderNavContent = (isCompact) => (
    <div className="flex h-full flex-col justify-between bg-white">
      <div>
        {/* Brand Header */}
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-4 py-4">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#06B6D4] text-white">
              <Recycle className="h-5 w-5" />
            </span>
            {!isCompact && (
              <div className="min-w-0">
                <span className="font-display block truncate text-lg font-bold leading-none text-[#0F172A]">
                  {BRAND_NAME}
                </span>
                <span className="mt-1 block text-[11px] font-medium text-[#475569]">
                  {facilityShortName}
                </span>
              </div>
            )}
          </div>

          {mobileOpen ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation"
              className="rounded-lg border border-[#E2E8F0] bg-white p-1.5 text-[#475569] hover:bg-[#F8FAFC] lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="hidden rounded-lg border border-[#E2E8F0] bg-white p-1.5 text-[#475569] transition hover:border-[#E2E8F0] hover:bg-[#F8FAFC] lg:inline-flex"
            >
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          )}
        </div>

        {/* Clean Minimal Navigation Links */}
        <nav aria-label="Dashboard Navigation" className="mt-4 space-y-1 px-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const label = t(item.labelKey);
            const isEcoStore = item.id === 'ecostore';
            const isEarn = item.id === 'earnpoints';
            const activeStyle = isEcoStore
              ? 'bg-[#FFF7ED] font-semibold text-[#C2410C] ring-1 ring-[#FED7AA]'
              : isEarn
              ? 'bg-[#F0FDF4] font-semibold text-[#15803D] ring-1 ring-[#BBF7D0]'
              : 'bg-[#ECFEFF] font-semibold text-[#0E7490] ring-1 ring-[#A5F3FC]';
            const activeIcon = isEcoStore
              ? 'text-[#F97316]'
              : isEarn
              ? 'text-[#22C55E]'
              : 'text-[#06B6D4]';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  onCloseMobile();
                }}
                title={isCompact ? label : undefined}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-all ${
                  isActive
                    ? activeStyle
                    : 'font-medium text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                } ${isCompact ? 'justify-center' : ''}`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? activeIcon : 'text-[#64748B]'
                  }`}
                />
                {!isCompact && (
                  <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
                    <span className="truncate">{label}</span>
                    {item.id === 'ecostore' && typeof ecoPoints === 'number' && (
                      <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-bold text-[#15803D]">
                        {ecoPoints}
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom User & Back Link */}
      <div className="space-y-2.5 border-t border-[#E2E8F0] p-3">
        {!isCompact && userProfile?.name && (
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5">
            <p className="truncate text-xs font-semibold text-[#0F172A]">{userProfile.name}</p>
            <p className="truncate text-[11px] text-[#475569]">{userProfile.facility}</p>
          </div>
        )}

        <a
          href="../../index.html"
          className={`flex w-full items-center gap-2 rounded-xl border border-[#38BDF8] bg-[#F0F9FF] px-3 py-2 text-xs font-semibold text-[#0369A1] transition hover:bg-[#E0F2FE] ${
            isCompact ? 'justify-center' : ''
          }`}
          title={t('dash.backToLanding')}
        >
          <ArrowLeft className="h-4 w-4 shrink-0" />
          {!isCompact && <span>{t('dash.backToLanding')}</span>}
        </a>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={`no-print hidden shrink-0 border-r border-[#E2E8F0] bg-white transition-all duration-200 lg:block ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen overflow-y-auto">
          {renderNavContent(collapsed)}
        </div>
      </aside>

      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-[#0F172A]/25 backdrop-blur-sm" onClick={onCloseMobile} />
          <aside className="relative z-10 h-full w-72 overflow-y-auto border-r border-[#E2E8F0] bg-white shadow-xl">
            {renderNavContent(false)}
          </aside>
        </div>
      )}
    </>
  );
}
