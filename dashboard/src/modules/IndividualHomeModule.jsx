import { Award, Flame, Hammer, Leaf, ShoppingBag, Sparkles, UploadCloud } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function IndividualHomeModule({ ecoState, onNavigate }) {
  const { t } = useLanguage();

  const points = Number(ecoState?.points || 0);
  const streakDays = Number(ecoState?.streakDays || 4);
  const submissions = Array.isArray(ecoState?.submissions) ? ecoState.submissions : [];
  const totalKgSegregated = submissions.reduce(
    (sum, sub) => sum + Number(sub.weightKg || 0),
    0,
  );
  const craftsPublished = Array.isArray(ecoState?.publishedProducts)
    ? ecoState.publishedProducts.length
    : 0;
  const recentOrders = Array.isArray(ecoState?.orders) ? ecoState.orders : [];

  const nextMegaGoal = 900;
  const megaProgressPct = Math.min(100, Math.round((points / nextMegaGoal) * 100));

  return (
    <div className="space-y-8">
      {/* Warm Neo-Brutalist Hero Banner */}
      <section className="rounded-[22px] border-2 border-[#1E293B] bg-gradient-to-br from-[#FFFFFF] via-[#E6F9FA] to-[#FDE68A]/50 p-6 sm:p-8 shadow-[4px_4px_0px_#1E293B]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#1E293B] bg-[#FDE68A] px-3.5 py-1 text-xs font-extrabold text-[#1E293B] shadow-[2px_2px_0px_#1E293B]">
              <Sparkles className="h-3.5 w-3.5" />
              {t('dash.indBannerBadge')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B] tracking-tight">
              {t('dash.indWelcomeTitle')}
            </h2>
            <p className="text-sm sm:text-base font-medium text-[#334155]">
              {t('dash.indWelcomeSub')}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('earnpoints')}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#1E293B] bg-[#FDBA74] px-5 py-3 text-sm font-extrabold text-[#1E293B] shadow-[3px_3px_0px_#1E293B] hover:bg-[#FB923C] active:translate-x-[1px] active:translate-y-[1px]"
            >
              <UploadCloud className="h-4 w-4" />
              {t('dash.indQuickEarn')}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('ecostore')}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#1E293B] bg-white px-5 py-3 text-sm font-extrabold text-[#1E293B] shadow-[3px_3px_0px_#1E293B] hover:bg-[#FDE68A]"
            >
              <ShoppingBag className="h-4 w-4" />
              {t('nav.ecoStore')}
            </button>
          </div>
        </div>
      </section>

      {/* 3 Primary Impact Cards (Max 3 per row for calm airflow) */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-[20px] border-2 border-[#1E293B] bg-[#FDE68A] p-6 sm:p-7 shadow-[4px_4px_0px_#1E293B]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#1E293B]">
              {t('dash.indWalletLabel')}
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#1E293B] bg-white">
              <Award className="h-5 w-5 text-[#1E293B]" />
            </span>
          </div>
          <div className="mt-4 text-4xl font-extrabold text-[#1E293B]">
            {points} <span className="text-lg font-bold">pts</span>
          </div>
          <p className="mt-2 text-xs font-bold text-[#334155]">
            {t('dash.indWalletHint')}
          </p>
        </div>

        <div className="rounded-[20px] border-2 border-[#1E293B] bg-[#DCFCE7] p-6 sm:p-7 shadow-[4px_4px_0px_#1E293B]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#1E293B]">
              {t('dash.indKgLabel')}
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#1E293B] bg-white">
              <Leaf className="h-5 w-5 text-[#15803D]" />
            </span>
          </div>
          <div className="mt-4 text-4xl font-extrabold text-[#1E293B]">
            {totalKgSegregated.toFixed(1)} <span className="text-lg font-bold">kg</span>
          </div>
          <p className="mt-2 text-xs font-bold text-[#334155]">
            {submissions.length} {t('dash.indVerifiedCount')} · {craftsPublished} {t('dash.indCraftsCount')}
          </p>
        </div>

        <div className="rounded-[20px] border-2 border-[#1E293B] bg-white p-6 sm:p-7 shadow-[4px_4px_0px_#1E293B]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#1E293B]">
              {t('dash.indStreakLabel')}
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#1E293B] bg-[#FDBA74]">
              <Flame className="h-5 w-5 text-[#1E293B]" />
            </span>
          </div>
          <div className="mt-4 text-4xl font-extrabold text-[#1E293B]">
            {streakDays} <span className="text-lg font-bold">{t('dash.indDaysUnit')}</span>
          </div>
          <p className="mt-2 text-xs font-bold text-[#334155]">
            {t('dash.indStreakHint')}
          </p>
        </div>
      </section>

      {/* Mega Tech Reward Progress Strip */}
      <section className="rounded-[20px] border-2 border-[#1E293B] bg-white p-6 sm:p-8 shadow-[4px_4px_0px_#1E293B]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-block rounded-lg border-2 border-[#1E293B] bg-[#C2ECEF] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1E293B]">
              {t('store.catMegaTech')}
            </span>
            <h3 className="mt-2 text-lg font-extrabold text-[#1E293B]">
              {t('dash.indMegaGoalTitle')}
            </h3>
            <p className="text-sm font-medium text-[#475569]">
              {points} / {nextMegaGoal} pts — {Math.max(0, nextMegaGoal - points)} pts {t('dash.indMegaRemaining')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('ecostore')}
            className="shrink-0 rounded-xl border-2 border-[#1E293B] bg-[#FDE68A] px-4 py-2.5 text-xs font-extrabold text-[#1E293B] shadow-[3px_3px_0px_#1E293B] hover:bg-[#FACC15]"
          >
            {t('dash.indViewTechRewards')} →
          </button>
        </div>
        <div className="mt-4 h-4 w-full overflow-hidden rounded-full border-2 border-[#1E293B] bg-[#E6F9FA]">
          <div
            className="h-full bg-gradient-to-r from-[#2AC3C8] to-[#FDBA74] transition-all duration-300"
            style={{ width: `${megaProgressPct}%` }}
          />
        </div>
      </section>

      {/* Recent Verifications + Quick Shortcuts */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-[20px] border-2 border-[#1E293B] bg-white p-6 sm:p-7 shadow-[4px_4px_0px_#1E293B]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-extrabold text-[#1E293B]">
              {t('dash.indRecentActivity')}
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('earnpoints')}
              className="text-xs font-extrabold text-[#0E7490] underline"
            >
              + {t('dash.indAddPhoto')}
            </button>
          </div>

          <div className="space-y-3">
            {submissions.slice(0, 4).map((sub) => (
              <div
                key={sub.id}
                className="flex items-center justify-between gap-3 rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] p-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {sub.thumbnail && (
                    <img
                      src={sub.thumbnail}
                      alt={sub.actionType}
                      className="h-12 w-14 shrink-0 rounded-lg border border-[#1E293B] object-cover"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-extrabold text-[#1E293B]">
                      {sub.actionType}
                    </p>
                    <p className="text-xs font-semibold text-[#64748B]">
                      {sub.date} · {Number(sub.weightKg || 0).toFixed(1)} kg
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border-2 border-[#1E293B] bg-[#DCFCE7] px-3 py-1 text-xs font-extrabold text-[#1E293B]">
                  +{sub.pointsEarned} pts
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[20px] border-2 border-[#1E293B] bg-white p-6 sm:p-7 shadow-[4px_4px_0px_#1E293B] flex flex-col justify-between gap-5">
          <div>
            <h3 className="text-base font-extrabold text-[#1E293B]">
              {t('dash.indCraftsBoxTitle')}
            </h3>
            <p className="mt-2 text-sm font-medium text-[#475569]">
              {t('dash.indCraftsBoxSub')}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border-2 border-[#1E293B] bg-[#E6F9FA] p-4">
              <div className="text-2xl font-extrabold text-[#1E293B]">{craftsPublished}</div>
              <div className="text-xs font-bold text-[#334155]">{t('dash.indPublishedCrafts')}</div>
            </div>
            <div className="rounded-xl border-2 border-[#1E293B] bg-[#FEF9C3] p-4">
              <div className="text-2xl font-extrabold text-[#1E293B]">{recentOrders.length}</div>
              <div className="text-xs font-bold text-[#334155]">{t('store.myOrders')}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('mycrafts')}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#1E293B] bg-[#C2ECEF] px-5 py-3 text-sm font-extrabold text-[#1E293B] shadow-[3px_3px_0px_#1E293B] hover:bg-[#2AC3C8]"
          >
            <Hammer className="h-4 w-4" />
            {t('dash.indOpenCraftsBtn')}
          </button>
        </div>
      </section>
    </div>
  );
}
