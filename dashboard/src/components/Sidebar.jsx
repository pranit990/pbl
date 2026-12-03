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

export const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', subtitle: 'Live Impact', icon: LayoutDashboard },
  { id: 'segregation', label: 'Segregation Log', subtitle: 'Daily Tracker', icon: ClipboardList },
  { id: 'sorter', label: 'Smart Sorter', subtitle: 'AI Classifier', icon: Sparkles },
  { id: 'pickups', label: 'Recycler Pickups', subtitle: 'Marketplace', icon: Truck },
  { id: 'rdf', label: 'RDF Diversion', subtitle: 'Pooling Hub', icon: Factory },
  { id: 'community', label: 'Community & Drives', subtitle: 'Kabadi & E-Waste', icon: Users },
  { id: 'ecostore', label: 'Eco-Store', subtitle: 'Redeem Points', icon: ShoppingBag },
  { id: 'earnpoints', label: 'Earn Points', subtitle: 'Photo Proof', icon: Camera },
  { id: 'compliance', label: 'Compliance & EPR', subtitle: 'Certificates', icon: Award },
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
  const renderNavContent = (isCompact) => (
    <div className="flex h-full flex-col justify-between">
      <div>
        {/* Brand Header */}
        <div className="flex items-center justify-between border-b-2 border-black px-4 py-4">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-[#FB923C] text-black shadow-pop-sm">
              <Recycle className="h-5 w-5" />
            </span>
            {!isCompact && (
              <div className="min-w-0">
                <span className="font-display block truncate text-lg font-extrabold leading-none text-black">
                  {BRAND_NAME}
                </span>
                <span className="mt-1 block text-[10px] font-extrabold uppercase tracking-wider text-slate-700">
                  Eco-Logistics OS
                </span>
              </div>
            )}
          </div>

          {mobileOpen ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation"
              className="pop-btn rounded-lg bg-white p-1.5 lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="hidden rounded-lg border-2 border-black bg-white p-1.5 shadow-pop-sm transition hover:bg-[#FDE047] lg:inline-flex"
            >
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav aria-label="Dashboard Navigation" className="mt-3 space-y-1 px-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  onCloseMobile();
                }}
                title={isCompact ? item.label : undefined}
                className={`flex w-full items-center gap-3 rounded-xl border-2 px-3 py-2 text-left transition-all ${
                  isActive
                    ? 'border-black bg-[#FDE047] text-black shadow-pop-sm'
                    : 'border-transparent text-slate-900 hover:border-black hover:bg-white'
                } ${isCompact ? 'justify-center' : ''}`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!isCompact && (
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="truncate text-[13px] font-extrabold leading-tight">
                        {item.label}
                      </span>
                      {item.id === 'ecostore' && typeof ecoPoints === 'number' && (
                        <span className="rounded-full border border-black bg-[#67E8F9] px-1.5 py-0.5 text-[10px] font-extrabold text-black">
                          {ecoPoints}
                        </span>
                      )}
                    </div>
                    <div className="truncate text-[10px] font-semibold text-slate-700">
                      {item.subtitle}
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Status & Back to Landing */}
      <div className="space-y-2.5 border-t-2 border-black p-3">
        {!isCompact && (
          <div className="rounded-xl border-2 border-black bg-white p-3 shadow-pop-sm">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full border border-black bg-[#10B981]" />
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-black">
                Live Sync Active
              </span>
            </div>
            <p className="mt-1 truncate text-xs font-bold text-slate-800">{facilityShortName}</p>
            {userProfile?.name && (
              <p className="truncate text-[11px] font-semibold text-slate-600">
                User: {userProfile.name}
              </p>
            )}
          </div>
        )}

        <a
          href="../../index.html"
          className={`pop-btn w-full bg-[#BAE6FD] px-3 py-2 text-xs ${
            isCompact ? 'justify-center' : ''
          }`}
          title="Back to Landing Page"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" />
          {!isCompact && <span>Back to Landing Page</span>}
        </a>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={`no-print hidden shrink-0 border-r-[2.5px] border-black bg-[#67E8F9] transition-all duration-200 lg:block ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen overflow-y-auto">
          {renderNavContent(collapsed)}
        </div>
      </aside>

      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onCloseMobile} />
          <aside className="relative z-10 h-full w-72 overflow-y-auto border-r-[3px] border-black bg-[#67E8F9] shadow-2xl">
            {renderNavContent(false)}
          </aside>
        </div>
      )}
    </>
  );
}
