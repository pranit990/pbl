import {
  ArrowLeft,
  BarChart3,
  ClipboardList,
  Coins,
  FileCheck2,
  Hammer,
  Home,
  LayoutDashboard,
  Recycle,
  ShoppingBag,
  Truck,
  Users,
  X,
} from 'lucide-react';
import { getRoleConfig } from '../config/roles';
import { BRAND_NAME } from '../data/seedData';
import { useLanguage } from '../i18n/LanguageContext';

const ICON_MAP = {
  home: Home,
  earnpoints: Coins,
  mycrafts: Hammer,
  ecostore: ShoppingBag,
  overview: BarChart3,
  segregation: ClipboardList,
  pickups: Truck,
  community: Users,
  compliance: FileCheck2,
};

export default function Sidebar({
  role = 'individual',
  tabs = [],
  activeTab,
  onSelectTab,
  mobileOpen,
  onCloseMobile,
}) {
  const { t } = useLanguage();
  const roleCfg = getRoleConfig(role);

  const navContent = (
    <div className="flex h-full flex-col justify-between bg-[#C2ECEF] border-r-2 border-[#1E293B]">
      <div>
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b-2 border-[#1E293B] bg-[#C2ECEF] px-5">
          <a href="../../index.html" className="flex items-center gap-2.5 group">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#1E293B] bg-[#FDBA74] text-[#1E293B] shadow-[3px_3px_0px_#1E293B] transition-transform group-hover:-translate-y-0.5">
              <Recycle className="h-5 w-5" strokeWidth={2.5} />
            </span>
            <div>
              <span className="font-display block text-lg font-extrabold leading-none tracking-tight text-[#1E293B]">
                {BRAND_NAME}
              </span>
              <span className="mt-1 inline-block rounded-md border border-[#1E293B] bg-white px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#1E293B]">
                {t(roleCfg.labelKey) !== roleCfg.labelKey ? t(roleCfg.labelKey) : roleCfg.defaultLabel}
              </span>
            </div>
          </a>

          {mobileOpen && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation drawer"
              className="rounded-lg border-2 border-[#1E293B] bg-white p-1.5 text-[#1E293B] lg:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Strictly Segregated 4-Tab Navigation */}
        <nav className="space-y-2.5 p-3.5" aria-label="Dashboard Navigation">
          <p className="px-2.5 pt-1 text-[10px] font-extrabold uppercase tracking-wider text-[#1E293B]/75">
            {t('dash.workspaceLabel')}
          </p>
          {tabs.map((item) => {
            const Icon = ICON_MAP[item.id] || LayoutDashboard;
            const active = activeTab === item.id;
            const label = t(item.labelKey) !== item.labelKey ? t(item.labelKey) : item.defaultLabel;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  onCloseMobile?.();
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-sm font-extrabold transition-all ${
                  active
                    ? 'border-2 border-[#1E293B] bg-[#FDE68A] text-[#1E293B] shadow-[3px_3px_0px_#1E293B]'
                    : 'border-2 border-transparent text-[#1E293B] hover:border-[#1E293B] hover:bg-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0 text-[#1E293B]" strokeWidth={2.25} />
                <span className="whitespace-nowrap truncate">{label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Clean Footer: Home & PWA Install Link */}
      <div className="space-y-2.5 border-t-2 border-[#1E293B] p-3.5">
        <a
          href={`../../download-app/?role=${encodeURIComponent(role)}`}
          className="flex items-center justify-center gap-2 rounded-xl border-2 border-[#1E293B] bg-[#FDBA74] px-3 py-2 text-xs font-extrabold text-[#1E293B] shadow-[2px_2px_0px_#1E293B] transition hover:bg-[#FB923C]"
        >
          📱 {t('dash.getAppShortcut')}
        </a>
        <a
          href="../../index.html"
          className="flex items-center justify-center gap-2 rounded-xl border-2 border-[#1E293B] bg-white px-3 py-2.5 text-xs font-extrabold text-[#1E293B] shadow-[3px_3px_0px_#1E293B] transition hover:bg-[#FDE68A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.5} />
          {t('dash.backToLanding')}
        </a>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 lg:block">{navContent}</aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#1E293B]/35 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 w-64 max-w-[80vw] shrink-0">{navContent}</aside>
        </div>
      )}
    </>
  );
}
