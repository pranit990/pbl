import {
  Award,
  BarChart3,
  ClipboardList,
  Coins,
  FileCheck2,
  Hammer,
  Home,
  LayoutDashboard,
  ShoppingBag,
  Truck,
  Users,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const TAB_ICONS = {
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

export default function BottomNav({ tabs = [], activeTab, onSelectTab }) {
  const { t } = useLanguage();

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t-2 border-[#1E293B] bg-[#C2ECEF] px-2 py-2 lg:hidden"
    >
      <div className="mx-auto grid max-w-xl grid-cols-4 gap-1.5">
        {tabs.map((tab) => {
          const Icon = TAB_ICONS[tab.id] || LayoutDashboard || Award;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              aria-label={t(tab.labelKey)}
              className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1.5 py-1.5 text-[11px] font-extrabold transition-all ${
                active
                  ? 'border-2 border-[#1E293B] bg-[#FDE68A] text-[#1E293B] shadow-[2px_2px_0px_#1E293B]'
                  : 'border-2 border-transparent text-[#1E293B] hover:bg-white/70'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={2.25} />
              <span className="truncate max-w-full leading-tight">
                {t(tab.shortLabelKey) !== tab.shortLabelKey
                  ? t(tab.shortLabelKey)
                  : tab.defaultShortLabel}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
