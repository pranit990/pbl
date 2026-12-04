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
    <div className="flex h-full flex-col justify-between bg-[#C2ECEF]">
      <div>
        {/* Brand Header */}
        <div className="flex items-center justify-between border-b-2 border-[#1E293B] px-4 py-4">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[#1E293B] bg-[#FDBA74] text-[#1E293B] shadow-[2px_2px_0px_#1E293B]">
              <Recycle className="h-5 w-5" />
            </span>
            {!isCompact && (
              <div className="min-w-0">
                <span className="font-display block truncate text-lg font-extrabold leading-none text-[#1E293B]">
                  {BRAND_NAME}
                </span>
                <span className="mt-1 block text-[11px] font-bold text-[#1E293B]/80">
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
              className="pop-btn rounded-lg bg-white p-1.5 text-[#1E293B] lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="pop-btn hidden rounded-lg bg-white p-1.5 text-[#1E293B] lg:inline-flex"
            >
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          )}
        </div>

        {/* Neo-Brutalist Navigation Links */}
        <nav aria-label="Dashboard Navigation" className="mt-4 space-y-1.5 px-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const label = t(item.labelKey);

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
                    ? 'border-2 border-[#1E293B] bg-[#FDE68A] font-extrabold text-[#1E293B] shadow-[3px_3px_0px_#1E293B]'
                    : 'border-2 border-transparent font-bold text-[#1E293B] hover:border-[#1E293B] hover:bg-white'
                } ${isCompact ? 'justify-center' : ''}`}
              >
                <Icon className="h-4 w-4 shrink-0 text-[#1E293B]" />
                {!isCompact && (
                  <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
                    <span className="truncate">{label}</span>
                    {item.id === 'ecostore' && typeof ecoPoints === 'number' && (
                      <span className="rounded-full border-2 border-[#1E293B] bg-[#FEF08A] px-2 py-0.5 text-[11px] font-extrabold text-[#1E293B]">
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
      <div className="space-y-2.5 border-t-2 border-[#1E293B] p-3">
        {!isCompact && userProfile?.name && (
          <div className="rounded-xl border-2 border-[#1E293B] bg-white px-3 py-2.5 shadow-[2px_2px_0px_#1E293B]">
            <p className="truncate text-xs font-extrabold text-[#1E293B]">{userProfile.name}</p>
            <p className="truncate text-[11px] font-semibold text-[#1E293B]/75">{userProfile.facility}</p>
          </div>
        )}

        <a
          href="../../index.html"
          className={`pop-btn flex w-full items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-[#1E293B] hover:bg-[#FDE68A] ${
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
        className={`no-print hidden shrink-0 border-r-2 border-[#1E293B] bg-[#C2ECEF] transition-all duration-200 lg:block ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen overflow-y-auto">
          {renderNavContent(collapsed)}
        </div>
      </aside>

      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-[#1E293B]/40 backdrop-blur-sm" onClick={onCloseMobile} />
          <aside className="relative z-10 h-full w-72 overflow-y-auto border-r-2 border-[#1E293B] bg-[#C2ECEF] shadow-[6px_0px_0px_#1E293B]">
            {renderNavContent(false)}
          </aside>
        </div>
      )}
    </>
  );
}
