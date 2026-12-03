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
import {
  COMMUNITY_EVENT,
  DASHBOARD_EVENT,
  DASHBOARD_STORAGE_KEY,
  ECO_POINTS_EVENT,
  loadEcoPointsState,
} from '../utils/ecoPointsStorage';
import { computeWasteMetrics } from '../utils/wasteMath';

const TOTAL_SECONDS = 60;

const CHAPTERS = [
  { id: 0, start: 0, label: '0:00 4-Way Home Sort', short: '4-Way Sort' },
  { id: 1, start: 15, label: '0:15 Live Compost & Math', short: 'Compost & KPIs' },
  { id: 2, start: 30, label: '0:30 Kabadi, E-Waste & RDF', short: 'NCR Routing' },
  { id: 3, start: 45, label: '0:45 Eco-Store', short: 'Eco-Store' },
];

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
  const [elapsed, setElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [facility, setFacility] = useState(readLiveDashboardFacility);
  const [ecoState, setEcoState] = useState(loadEcoPointsState);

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

  const metrics = useMemo(
    () => computeWasteMetrics(facility.logs),
    [facility.logs]
  );

  const activeScene = Math.min(3, Math.floor(elapsed / 15));
  const sceneProgressPct = ((elapsed % 15) / 15) * 100;
  const totalProgressPct = Math.min(100, (elapsed / TOTAL_SECONDS) * 100);

  const featuredOrder = ecoState.orders?.[0];
  const shampooBar = ECO_STORE_PRODUCTS[0]; // pH-Balanced Solid Shampoo Bar + Bamboo Tray
  const glassLamp = ECO_STORE_PRODUCTS[3]; // Recycled Glass Bottle Desk Lamp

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
    <div className="flex min-h-[400px] w-full flex-col justify-between bg-[#ECFEFF] text-black sm:aspect-video">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black bg-[#67E8F9] px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2.5 w-2.5 animate-pulse rounded-full border border-black bg-[#FB923C]" />
          <span className="font-display text-xs font-extrabold uppercase tracking-wider text-black sm:text-sm">
            60s Interactive Live Tour • {facility.shortName}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border-2 border-black bg-[#FEF08A] px-2.5 py-0.5 text-[11px] font-extrabold text-black">
            Scene {activeScene + 1} / 4
          </span>
          <span className="rounded-full border-2 border-black bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-black">
            Real Dashboard State
          </span>
        </div>
      </div>

      {/* 4 Animated Scenes (15s each = 60s total) */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-7">
        <AnimatePresence mode="wait">
          {/* Scene 1: 4-Way Home Segregation & Photo Proof (+30 Eco-Points) */}
          {activeScene === 0 && (
            <motion.div
              key="scene-0"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3 }}
              className="grid w-full max-w-3xl grid-cols-1 items-center gap-4 sm:grid-cols-12"
            >
              <div className="rounded-2xl border-2 border-black bg-white p-4 shadow-[4px_4px_0px_#000] sm:col-span-7 sm:p-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-black bg-[#FEF08A] px-2.5 py-0.5 text-[11px] font-extrabold">
                  <Camera className="h-3 w-3" />
                  0:00–0:15 • 4-Way Home Segregation &amp; Photo Proof
                </span>
                <h3 className="font-display mt-2.5 text-lg font-extrabold text-black sm:text-xl">
                  Resident Uploads 4-Bin Home Photo
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-700">
                  Separating Wet, Clean Dry, Sanitary, and Domestic Hazardous waste stops contamination at the kitchen door.
                </p>

                <div className="mt-3 grid grid-cols-2 gap-2 text-center text-[11px] font-extrabold sm:grid-cols-4">
                  <div className="rounded-xl border-2 border-black bg-[#D1FAE5] p-2">Wet</div>
                  <div className="rounded-xl border-2 border-black bg-[#DBEAFE] p-2">Dry</div>
                  <div className="rounded-xl border-2 border-black bg-[#FEF08A] p-2">Sanitary</div>
                  <div className="rounded-xl border-2 border-black bg-[#FFE4E6] p-2">Hazardous</div>
                </div>
              </div>

              <div className="rounded-2xl border-2 border-black bg-[#FEF08A] p-4 shadow-[4px_4px_0px_#000] sm:col-span-5 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full border border-black bg-[#10B981] px-2 py-0.5 text-[10px] font-extrabold text-white">
                    <CheckCircle2 className="h-3 w-3" />
                    Verified Proof
                  </span>
                  <Sparkles className="h-4 w-4 text-black" />
                </div>
                <p className="font-display mt-3 text-2xl font-extrabold text-black">
                  +30 Eco-Points
                </p>
                <p className="mt-1 text-xs font-bold text-slate-800">
                  Live Wallet: <strong>{ecoState.points} Eco-Points</strong> ({ecoState.submissions.length} verified uploads)
                </p>
              </div>
            </motion.div>
          )}

          {/* Scene 2: Live Dashboard & On-Site Composting */}
          {activeScene === 1 && (
            <motion.div
              key="scene-1"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-3xl"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-[#67E8F9] px-3 py-0.5 text-[11px] font-extrabold">
                  <BarChart3 className="h-3.5 w-3.5" />
                  0:15–0:30 • Live Dashboard &amp; On-Site Composting
                </span>
                <span className="text-xs font-extrabold text-slate-700">
                  Live totals across {facility.logs.length} facility entries
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl border-2 border-black bg-white p-3.5 shadow-[4px_4px_0px_#000]">
                  <p className="text-[10px] font-extrabold uppercase text-slate-600">
                    Total Diverted
                  </p>
                  <p className="font-display mt-1 text-xl font-extrabold text-black sm:text-2xl">
                    {Math.round(metrics.totalDivertedKg).toLocaleString('en-IN')} kg
                  </p>
                  <p className="mt-0.5 text-[11px] font-bold text-[#065F46]">
                    of {Math.round(metrics.totalWasteKg).toLocaleString('en-IN')} kg
                  </p>
                </div>

                <div className="rounded-2xl border-2 border-black bg-[#FEF08A] p-3.5 shadow-[4px_4px_0px_#000]">
                  <p className="text-[10px] font-extrabold uppercase text-slate-800">
                    Diversion Rate
                  </p>
                  <p className="font-display mt-1 text-xl font-extrabold text-black sm:text-2xl">
                    {metrics.diversionRatePct.toFixed(1)}%
                  </p>
                  <p className="mt-0.5 text-[11px] font-bold text-slate-900">Zero-landfill pace</p>
                </div>

                <div className="rounded-2xl border-2 border-black bg-[#E0F2FE] p-3.5 shadow-[4px_4px_0px_#000]">
                  <p className="text-[10px] font-extrabold uppercase text-slate-700">
                    CO₂ Saved
                  </p>
                  <p className="font-display mt-1 text-xl font-extrabold text-black sm:text-2xl">
                    {Math.round(metrics.co2SavedKg).toLocaleString('en-IN')} kg
                  </p>
                  <p className="mt-0.5 text-[11px] font-bold text-slate-700">
                    ≈ {metrics.treesEquivalent} trees
                  </p>
                </div>

                <div className="rounded-2xl border-2 border-black bg-[#D1FAE5] p-3.5 shadow-[4px_4px_0px_#000]">
                  <p className="text-[10px] font-extrabold uppercase text-[#065F46] flex items-center gap-1">
                    <Leaf className="h-3 w-3" /> Society Compost
                  </p>
                  <p className="font-display mt-1 text-xl font-extrabold text-black sm:text-2xl">
                    {Math.round(metrics.wetKg).toLocaleString('en-IN')} kg
                  </p>
                  <p className="mt-0.5 text-[11px] font-bold text-[#065F46]">
                    ~{Math.round(metrics.wetKg * 0.25)} kg manure
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Scene 3: Kabadiwala, E-Waste & Cement Kiln (RDF) Routing */}
          {activeScene === 2 && (
            <motion.div
              key="scene-2"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-3xl space-y-3"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-[#FFEDD5] px-3 py-0.5 text-[11px] font-extrabold">
                <Truck className="h-3.5 w-3.5" />
                0:30–0:45 • Kabadiwala, E-Waste &amp; Cement Kiln (RDF) Routing
              </span>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border-2 border-black bg-[#DBEAFE] p-4 shadow-[4px_4px_0px_#000]">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-extrabold text-black">
                      Local Kabadiwala
                    </span>
                    <span className="rounded border border-black bg-white px-1.5 py-0.5 text-[10px] font-extrabold">
                      {Math.round(metrics.dryKg).toLocaleString('en-IN')} kg
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-bold text-[#1E3A8A]">
                    Clean newspapers, cartons, metal &amp; bottles sold directly without dump-yard middlemen.
                  </p>
                </div>

                <div className="rounded-2xl border-2 border-black bg-[#FFE4E6] p-4 shadow-[4px_4px_0px_#000]">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-extrabold text-black">
                      Licensed E-Waste
                    </span>
                    <Cpu className="h-4 w-4 text-black" />
                  </div>
                  <p className="mt-2 text-xs font-bold text-[#881337]">
                    Phones, chargers &amp; batteries routed to CPCB-authorized Ghaziabad/NCR dismantlers.
                  </p>
                </div>

                <div className="rounded-2xl border-2 border-black bg-[#E0E7FF] p-4 shadow-[4px_4px_0px_#000]">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-extrabold text-black">
                      Cement Kiln (RDF)
                    </span>
                    <span className="rounded border border-black bg-white px-1.5 py-0.5 text-[10px] font-extrabold">
                      {Math.round(metrics.rdfKg).toLocaleString('en-IN')} kg
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-bold text-[#312E81]">
                    <Factory className="mr-1 inline h-3.5 w-3.5" />
                    Clean dry wrappers pooled across partner societies for RDF co-processing.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Scene 4: Eco-Store Redemption (Shampoo Bar + Bamboo Tray or Glass Lamp) */}
          {activeScene === 3 && (
            <motion.div
              key="scene-3"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3 }}
              className="grid w-full max-w-3xl grid-cols-1 items-center gap-4 sm:grid-cols-12"
            >
              <div className="rounded-2xl border-2 border-black bg-[#FEF9C3] p-5 shadow-[4px_4px_0px_#000] sm:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-black bg-[#FB923C] px-2.5 py-0.5 text-[11px] font-extrabold">
                  <ShoppingBag className="h-3 w-3" />
                  0:45–1:00 • Eco-Store Redemption
                </span>
                <h3 className="font-display mt-2.5 text-lg font-extrabold text-black">
                  {featuredOrder
                    ? `Redeemed: ${featuredOrder.productName}`
                    : `${shampooBar.name}`}
                </h3>
                <p className="mt-1 text-xs font-bold text-slate-800">
                  {featuredOrder
                    ? `Crafted by ${featuredOrder.partner} • Order ${featuredOrder.id}`
                    : `${shampooBar.partner} (${shampooBar.points} pts) or ${glassLamp.name} (${glassLamp.points} pts).`}
                </p>
                <div className="mt-3 inline-flex items-center gap-2 rounded-xl border-2 border-black bg-white px-3 py-1.5 text-xs font-extrabold">
                  <LampDesk className="h-4 w-4" />
                  <span>
                    {featuredOrder
                      ? `${featuredOrder.pointsSpent} Eco-Points Redeemed`
                      : `${shampooBar.impact}`}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border-2 border-black bg-white p-5 shadow-[4px_4px_0px_#000] sm:col-span-5">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#065F46]">
                  <Coins className="h-4 w-4 text-black" />
                  Eco-Points Wallet
                </div>
                <p className="font-display mt-2 text-2xl font-extrabold text-black">
                  {ecoState.points} pts
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-600">
                  {ecoState.orders.length} order(s) redeemed so far
                </p>
                <a
                  href="#eco-store"
                  className="mt-3 inline-flex items-center gap-1 rounded-xl border-2 border-black bg-[#67E8F9] px-3 py-1.5 text-xs font-extrabold text-black shadow-[2px_2px_0px_#000] hover:bg-[#FDE047]"
                >
                  Open Eco-Store →
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Video-Player Control Bar */}
      <div className="border-t-2 border-black bg-white px-3 py-2.5 sm:px-5">
        <div
          role="slider"
          aria-label="Tour Timeline"
          aria-valuemin={0}
          aria-valuemax={TOTAL_SECONDS}
          aria-valuenow={Math.round(elapsed)}
          tabIndex={0}
          onClick={handleTimelineClick}
          className="relative mb-2.5 h-2.5 w-full cursor-pointer overflow-hidden rounded-full border border-black bg-[#E2E8F0]"
        >
          <div
            className="h-full bg-gradient-to-r from-[#22D3EE] via-[#10B981] to-[#FB923C] transition-all duration-150"
            style={{ width: `${totalProgressPct}%` }}
          />
          {[25, 50, 75].map((pct) => (
            <span
              key={pct}
              className="absolute bottom-0 top-0 w-0.5 bg-black/50"
              style={{ left: `${pct}%` }}
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pause tour' : 'Play tour'}
              className="inline-flex items-center gap-1.5 rounded-lg border-2 border-black bg-[#FDE047] px-3 py-1 text-xs font-extrabold text-black shadow-[2px_2px_0px_#000] hover:bg-[#FB923C]"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <button
              type="button"
              onClick={handleRestart}
              aria-label="Restart tour"
              className="inline-flex items-center gap-1 rounded-lg border-2 border-black bg-white px-2.5 py-1 text-xs font-extrabold text-black shadow-[2px_2px_0px_#000] hover:bg-[#ECFEFF]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Restart</span>
            </button>

            <span className="font-display ml-1 text-xs font-extrabold text-black">
              {formatClock(elapsed)} / 1:00
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {CHAPTERS.map((chap) => {
              const active = activeScene === chap.id;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => {
                    setElapsed(chap.start);
                    setIsPlaying(true);
                  }}
                  className={`rounded-lg border border-black px-2 py-1 text-[11px] font-extrabold transition ${
                    active
                      ? 'bg-[#67E8F9] text-black shadow-[2px_2px_0px_#000]'
                      : 'bg-[#F8FAFC] text-slate-700 hover:bg-[#FEF9C3]'
                  }`}
                >
                  <span className="hidden md:inline">{chap.label}</span>
                  <span className="md:hidden">{chap.short}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full bg-black/40 transition-all duration-150"
            style={{ width: `${sceneProgressPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
