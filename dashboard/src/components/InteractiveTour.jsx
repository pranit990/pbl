import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Camera,
  CheckCircle2,
  Coins,
  Cpu,
  Factory,
  LampDesk,
  Leaf,
  Pause,
  Play,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react';
import { INITIAL_FACILITIES } from '../data/seedData';
import { ECO_STORE_PRODUCTS } from '../data/ecoStoreData';
import { useLanguage } from '../i18n/LanguageContext';
import {
  COMMUNITY_EVENT,
  DASHBOARD_EVENT,
  DASHBOARD_STORAGE_KEY,
  ECO_POINTS_EVENT,
  loadEcoPointsState,
} from '../utils/ecoPointsStorage';
import { computeWasteMetrics } from '../utils/wasteMath';

const TOTAL_SECONDS = 60;

function formatClock(sec) {
  const s = Math.max(0, Math.min(TOTAL_SECONDS, Math.floor(sec)));
  const mins = Math.floor(s / 60);
  const rem = String(s % 60).padStart(2, '0');
  return `${mins}:${rem}`;
}

function readLiveDashboardFacility() {
  try {
    const raw = localStorage.getItem(DASHBOARD_STORAGE_KEY);
    if (!raw) return INITIAL_FACILITIES.greenview;
    const parsed = JSON.parse(raw);
    const activeId = parsed?.activeFacilityId || 'greenview';
    return parsed?.facilities?.[activeId] || INITIAL_FACILITIES.greenview;
  } catch {
    return INITIAL_FACILITIES.greenview;
  }
}

export default function InteractiveTour() {
  const { t } = useLanguage();
  const [elapsed, setElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [facility, setFacility] = useState(readLiveDashboardFacility);
  const [ecoState, setEcoState] = useState(loadEcoPointsState);

  const chapters = [
    { id: 0, start: 0, label: `0:00 ${t('tour.ch1')}`, short: t('tour.ch1') },
    { id: 1, start: 15, label: `0:15 ${t('tour.ch2')}`, short: t('tour.ch2') },
    { id: 2, start: 30, label: `0:30 ${t('tour.ch3')}`, short: t('tour.ch3') },
    { id: 3, start: 45, label: `0:45 ${t('tour.ch4')}`, short: t('tour.ch4') },
  ];

  useEffect(() => {
    const refreshLiveData = () => {
      setFacility(readLiveDashboardFacility());
      setEcoState(loadEcoPointsState());
    };
    window.addEventListener('storage', refreshLiveData);
    window.addEventListener(ECO_POINTS_EVENT, refreshLiveData);
    window.addEventListener(DASHBOARD_EVENT, refreshLiveData);
    window.addEventListener(COMMUNITY_EVENT, refreshLiveData);
    return () => {
      window.removeEventListener('storage', refreshLiveData);
      window.removeEventListener(ECO_POINTS_EVENT, refreshLiveData);
      window.removeEventListener(DASHBOARD_EVENT, refreshLiveData);
      window.removeEventListener(COMMUNITY_EVENT, refreshLiveData);
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const interval = setInterval(() => {
      setElapsed((prev) => {
        if (prev >= TOTAL_SECONDS) return 0;
        return Number((prev + 0.25).toFixed(2));
      });
    }, 250);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const metrics = useMemo(() => computeWasteMetrics(facility.logs), [facility.logs]);

  const activeScene = Math.min(3, Math.floor(elapsed / 15));
  const totalProgressPct = Math.min(100, (elapsed / TOTAL_SECONDS) * 100);

  const featuredOrder = ecoState.orders?.[0];
  const shampooBar = ECO_STORE_PRODUCTS[0];
  const glassLamp = ECO_STORE_PRODUCTS[3];

  const handleTimelineClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setElapsed(Math.round(ratio * TOTAL_SECONDS));
  };

  const handleRestart = () => {
    setElapsed(0);
    setIsPlaying(true);
  };

  return (
    <div className="flex min-h-[380px] w-full flex-col justify-between bg-[#F0F9FF] text-[#0F172A] sm:aspect-video">
      {/* Calm Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E0F2FE] bg-white px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-[#06B6D4]" />
          <span className="font-display text-xs font-bold text-[#0F172A] sm:text-sm">
            {facility.shortName}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-[#ECFEFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0284C7]">
            {activeScene + 1} / 4
          </span>
          <span className="rounded-full border border-[#BAE6FD] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#475569]">
            {t('tour.liveDataBadge')}
          </span>
        </div>
      </div>

      {/* 4 Animated Scenes (15s each = 60s total) */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-5 sm:p-8">
        <AnimatePresence mode="wait">
          {activeScene === 0 && (
            <motion.div
              key="scene-0"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="grid w-full max-w-3xl grid-cols-1 items-center gap-5 sm:grid-cols-12"
            >
              <div className="rounded-2xl border border-[#BAE6FD] bg-white p-5 shadow-sm sm:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFEFF] px-3 py-0.5 text-[11px] font-semibold text-[#0284C7]">
                  <Camera className="h-3 w-3" />
                  0:00–0:15 • {t('tour.ch1')}
                </span>
                <h3 className="font-display mt-3 text-lg font-bold text-[#0F172A]">
                  {t('tour.s1Title')}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">{t('tour.s1Desc')}</p>

                <div className="mt-4 grid grid-cols-4 gap-2 text-center text-[11px] font-semibold">
                  <div className="rounded-xl border border-[#BAE6FD] bg-[#ECFEFF] py-2 text-[#0284C7]">
                    Wet
                  </div>
                  <div className="rounded-xl border border-[#BAE6FD] bg-[#E0F2FE] py-2 text-[#0284C7]">
                    Dry
                  </div>
                  <div className="rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] py-2 text-[#0284C7]">
                    Sanitary
                  </div>
                  <div className="rounded-xl border border-[#E0F2FE] bg-white py-2 text-[#475569]">
                    Hazard
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#BAE6FD] bg-white p-5 shadow-sm sm:col-span-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFEFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0284C7]">
                    <CheckCircle2 className="h-3 w-3" />
                    {t('earn.verified')}
                  </span>
                  <Sparkles className="h-4 w-4 text-[#06B6D4]" />
                </div>
                <p className="font-display mt-3 text-2xl font-bold text-[#0284C7]">
                  +30 Eco-Points
                </p>
                <p className="mt-1 text-xs text-[#475569]">
                  {t('store.walletLabel')}: <strong className="text-[#0F172A]">{ecoState.points} pts</strong>
                </p>
              </div>
            </motion.div>
          )}

          {activeScene === 1 && (
            <motion.div
              key="scene-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="w-full max-w-3xl"
            >
              <div className="mb-4 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0284C7] border border-[#BAE6FD]">
                  <BarChart3 className="h-3.5 w-3.5" />
                  0:15–0:30 • {t('tour.s2Title')}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                <div className="rounded-2xl border border-[#BAE6FD] bg-white p-4 shadow-sm">
                  <p className="text-[11px] font-semibold text-[#475569]">
                    {t('dash.kpiDiverted')}
                  </p>
                  <p className="font-display mt-1.5 text-2xl font-bold text-[#0F172A]">
                    {Math.round(metrics.totalDivertedKg).toLocaleString('en-IN')} kg
                  </p>
                </div>

                <div className="rounded-2xl border border-[#BAE6FD] bg-white p-4 shadow-sm">
                  <p className="text-[11px] font-semibold text-[#475569]">
                    {t('dash.kpiRate')}
                  </p>
                  <p className="font-display mt-1.5 text-2xl font-bold text-[#0284C7]">
                    {metrics.diversionRatePct.toFixed(1)}%
                  </p>
                </div>

                <div className="rounded-2xl border border-[#BAE6FD] bg-white p-4 shadow-sm">
                  <p className="text-[11px] font-semibold text-[#475569]">
                    {t('dash.kpiCo2')}
                  </p>
                  <p className="font-display mt-1.5 text-2xl font-bold text-[#0F172A]">
                    {Math.round(metrics.co2SavedKg).toLocaleString('en-IN')} kg
                  </p>
                </div>

                <div className="rounded-2xl border border-[#BAE6FD] bg-[#ECFEFF] p-4 shadow-sm">
                  <p className="flex items-center gap-1 text-[11px] font-semibold text-[#0284C7]">
                    <Leaf className="h-3 w-3" /> {t('dash.catWet')}
                  </p>
                  <p className="font-display mt-1.5 text-2xl font-bold text-[#0F172A]">
                    {Math.round(metrics.wetKg).toLocaleString('en-IN')} kg
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {activeScene === 2 && (
            <motion.div
              key="scene-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="w-full max-w-3xl space-y-3"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-white px-3 py-1 text-xs font-semibold text-[#0284C7]">
                <Truck className="h-3.5 w-3.5" />
                0:30–0:45 • {t('tour.s3Title')}
              </span>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#BAE6FD] bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-bold text-[#0F172A]">
                      Kabadiwala
                    </span>
                    <span className="rounded-full bg-[#ECFEFF] px-2 py-0.5 text-[11px] font-semibold text-[#0284C7]">
                      {Math.round(metrics.dryKg).toLocaleString('en-IN')} kg
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[#475569]">
                    Clean paper, cartons &amp; plastic sold directly without middlemen.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#BAE6FD] bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-bold text-[#0F172A]">
                      NCR E-Waste
                    </span>
                    <Cpu className="h-4 w-4 text-[#06B6D4]" />
                  </div>
                  <p className="mt-2 text-xs text-[#475569]">
                    Phones, chargers &amp; batteries sent to licensed Ghaziabad dismantlers.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#BAE6FD] bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-bold text-[#0F172A]">
                      Cement Kiln RDF
                    </span>
                    <span className="rounded-full bg-[#ECFEFF] px-2 py-0.5 text-[11px] font-semibold text-[#0284C7]">
                      {Math.round(metrics.rdfKg).toLocaleString('en-IN')} kg
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[#475569]">
                    <Factory className="mr-1 inline h-3.5 w-3.5 text-[#06B6D4]" />
                    Dry MLP wrappers pooled for RDF co-processing.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {activeScene === 3 && (
            <motion.div
              key="scene-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="grid w-full max-w-3xl grid-cols-1 items-center gap-5 sm:grid-cols-12"
            >
              <div className="rounded-2xl border border-[#BAE6FD] bg-white p-5 shadow-sm sm:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFEFF] px-3 py-0.5 text-[11px] font-semibold text-[#0284C7]">
                  <ShoppingBag className="h-3 w-3" />
                  0:45–1:00 • {t('tour.s4Title')}
                </span>
                <h3 className="font-display mt-2.5 text-lg font-bold text-[#0F172A]">
                  {featuredOrder ? featuredOrder.productName : t(shampooBar.nameKey)}
                </h3>
                <p className="mt-1 text-xs text-[#475569]">
                  {featuredOrder
                    ? `${featuredOrder.partner} • ${featuredOrder.id}`
                    : `${shampooBar.partner} (${shampooBar.points} pts) • ${t(glassLamp.nameKey)} (${glassLamp.points} pts)`}
                </p>
                <div className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[#E0F2FE] bg-[#F0F9FF] px-3 py-1.5 text-xs font-medium text-[#0284C7]">
                  <LampDesk className="h-4 w-4" />
                  <span>
                    {featuredOrder
                      ? `-${featuredOrder.pointsSpent} pts`
                      : `${shampooBar.points} Eco-Points`}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#BAE6FD] bg-white p-5 shadow-sm sm:col-span-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0284C7]">
                  <Coins className="h-4 w-4" />
                  {t('store.walletLabel')}
                </div>
                <p className="font-display mt-2 text-2xl font-bold text-[#0F172A]">
                  {ecoState.points} pts
                </p>
                <a
                  href="#eco-store"
                  className="mt-3 inline-flex items-center gap-1 rounded-xl bg-[#06B6D4] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#0EA5E9]"
                >
                  {t('tour.openStoreBtn')} →
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Controls */}
      <div className="border-t border-[#E0F2FE] bg-white px-4 py-3 sm:px-6">
        <div
          role="slider"
          aria-label="Tour Timeline"
          aria-valuemin={0}
          aria-valuemax={TOTAL_SECONDS}
          aria-valuenow={Math.round(elapsed)}
          tabIndex={0}
          onClick={handleTimelineClick}
          className="relative mb-2.5 h-2 w-full cursor-pointer overflow-hidden rounded-full bg-[#E0F2FE]"
        >
          <div
            className="h-full bg-[#06B6D4] transition-all duration-150"
            style={{ width: `${totalProgressPct}%` }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? t('tour.pause') : t('tour.play')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#06B6D4] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#0EA5E9]"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isPlaying ? t('tour.pause') : t('tour.play')}</span>
            </button>

            <button
              type="button"
              onClick={handleRestart}
              aria-label={t('tour.restart')}
              className="inline-flex items-center gap-1 rounded-lg border border-[#BAE6FD] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#475569] hover:bg-[#F0F9FF] hover:text-[#0F172A]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t('tour.restart')}</span>
            </button>

            <span className="font-display ml-1 text-xs font-semibold text-[#475569]">
              {formatClock(elapsed)} / 1:00
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {chapters.map((chap) => {
              const active = activeScene === chap.id;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => {
                    setElapsed(chap.start);
                    setIsPlaying(true);
                  }}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                    active
                      ? 'border-[#06B6D4] bg-[#ECFEFF] text-[#0284C7]'
                      : 'border-[#E0F2FE] bg-white text-[#475569] hover:bg-[#F0F9FF]'
                  }`}
                >
                  <span className="hidden md:inline">{chap.label}</span>
                  <span className="md:hidden">{chap.short}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
