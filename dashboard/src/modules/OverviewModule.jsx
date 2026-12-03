import { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  Award,
  CalendarClock,
  Factory,
  Leaf,
  Recycle,
  TrendingUp,
  Trees,
} from 'lucide-react';
import AnimatedNumber from '../components/AnimatedNumber';
import { CATEGORY_META, PICKUP_STEPS } from '../data/seedData';
import { formatINR } from '../utils/wasteMath';

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border-2 border-black bg-white p-3 text-xs shadow-pop">
      <p className="font-display mb-1.5 font-extrabold text-black">{label}</p>
      <div className="space-y-1">
        {payload.map((entry) => (
          <div key={entry.name} className="flex items-center justify-between gap-4 font-bold">
            <span className="flex items-center gap-1.5 text-slate-800">
              <span
                className="h-2.5 w-2.5 rounded-full border border-black"
                style={{ backgroundColor: entry.color }}
              />
              {entry.name}
            </span>
            <span className="text-black">{Math.round(entry.value)} kg</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DonutTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="rounded-xl border-2 border-black bg-white px-3 py-2 text-xs shadow-pop">
      <p className="font-extrabold text-black">{item.name}</p>
      <p className="font-bold text-slate-700">{Math.round(item.value).toLocaleString('en-IN')} kg</p>
    </div>
  );
}

export default function OverviewModule({
  metrics,
  facility,
  onNavigateTab,
  pendingRdfPoolKg,
}) {
  const [rangeDays, setRangeDays] = useState(14);
  const [chartType, setChartType] = useState('bar');

  const chartData = metrics.dailySeries.slice(-rangeDays);

  // Circular SVG progress ring calculation
  const clampedRate = Math.min(100, Math.max(0, metrics.diversionRatePct));
  const ringRadius = 26;
  const circumference = 2 * Math.PI * ringRadius;
  const strokeDashoffset = circumference - (clampedRate / 100) * circumference;

  // Next active pickup
  const activePickup =
    facility.pickups.find((p) => p.statusIndex < PICKUP_STEPS.length - 1) ||
    facility.pickups[0];

  // RDF Pool calculation
  const rdfThreshold = 1000;
  const rdfPct = Math.min(100, Math.round((pendingRdfPoolKg / rdfThreshold) * 100));

  return (
    <div className="space-y-6">
      {/* 4 Animated KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* KPI 1: Total Waste Diverted */}
        <div className="pop-card-hover bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              Total Waste Diverted
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-black bg-[#67E8F9]">
              <Recycle className="h-4 w-4 text-black" />
            </span>
          </div>
          <div className="font-display mt-3 text-3xl font-extrabold text-black">
            <AnimatedNumber value={metrics.totalDivertedKg} suffix=" kg" />
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-black bg-[#D1FAE5] px-2 py-0.5 text-[11px] font-extrabold text-[#065F46]">
              <TrendingUp className="h-3 w-3" />
              {metrics.divertedDeltaPct >= 0 ? '+' : ''}
              {metrics.divertedDeltaPct.toFixed(1)}%
            </span>
            <span className="text-xs font-semibold text-slate-600">
              of <AnimatedNumber value={metrics.totalWasteKg} suffix=" kg" /> total
            </span>
          </div>
        </div>

        {/* KPI 2: Landfill Diversion Rate with Circular Ring */}
        <div className="pop-card-hover bg-[#FEF08A] p-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                Landfill Diversion Rate
              </span>
              <div className="font-display mt-3 text-3xl font-extrabold text-black">
                <AnimatedNumber value={metrics.diversionRatePct} decimals={1} suffix="%" />
              </div>
              <p className="mt-2 text-xs font-bold text-slate-900">
                Mixed landfill kept at {(100 - clampedRate).toFixed(1)}%
              </p>
            </div>
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
              <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
                <circle
                  cx="32"
                  cy="32"
                  r={ringRadius}
                  stroke="#FFFFFF"
                  strokeWidth="7"
                  fill="none"
                />
                <circle
                  cx="32"
                  cy="32"
                  r={ringRadius}
                  stroke="#10B981"
                  strokeWidth="7"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  style={{ transition: 'stroke-dashoffset 0.6s ease' }}
                />
              </svg>
              <Leaf className="absolute h-4 w-4 text-black" />
            </div>
          </div>
        </div>

        {/* KPI 3: CO2 Emissions Saved */}
        <div className="pop-card-hover bg-[#E0F2FE] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
              CO₂ Emissions Saved
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-black bg-[#10B981]">
              <Trees className="h-4 w-4 text-white" />
            </span>
          </div>
          <div className="font-display mt-3 text-3xl font-extrabold text-black">
            <AnimatedNumber value={metrics.co2SavedKg} suffix=" kg" />
          </div>
          <p className="mt-2 text-xs font-bold text-slate-800">
            ≈ <AnimatedNumber value={metrics.treesEquivalent} /> mature trees planted
          </p>
        </div>

        {/* KPI 4: EPR Credits & Scrap Value */}
        <div className="pop-card-hover bg-[#FFEDD5] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
              EPR &amp; Scrap Value
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-black bg-[#FB923C]">
              <Award className="h-4 w-4 text-black" />
            </span>
          </div>
          <div className="font-display mt-3 text-3xl font-extrabold text-black">
            <AnimatedNumber value={metrics.totalEconomicValueInr} prefix="₹" />
          </div>
          <p className="mt-2 text-xs font-bold text-slate-900">
            <AnimatedNumber value={metrics.eprCreditsMT} decimals={2} /> MT EPR Credits • 8% fee{' '}
            {formatINR(metrics.platformCommissionInr)}
          </p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Stacked Bar / Area Chart (8 cols) */}
        <div className="pop-card p-5 sm:p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-black pb-4">
            <div>
              <h2 className="font-display text-base font-extrabold text-black sm:text-lg">
                Daily Waste Diversion Trend
              </h2>
              <p className="text-xs font-semibold text-slate-600">
                Stacked breakdown across Wet, Dry Recyclable, RDF, and Mixed waste (kg)
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex rounded-xl border-2 border-black bg-[#ECFEFF] p-0.5">
                {[7, 14].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setRangeDays(d)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-extrabold transition ${
                      rangeDays === d ? 'bg-[#FDE047] text-black shadow-pop-sm' : 'text-slate-700'
                    }`}
                  >
                    {d}D
                  </button>
                ))}
              </div>
              <div className="flex rounded-xl border-2 border-black bg-[#ECFEFF] p-0.5">
                {[
                  { id: 'bar', label: 'Bar' },
                  { id: 'area', label: 'Area' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setChartType(t.id)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-extrabold transition ${
                      chartType === t.id ? 'bg-[#67E8F9] text-black shadow-pop-sm' : 'text-slate-700'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'bar' ? (
                <BarChart data={chartData} margin={{ top: 10, right: 8, left: -14, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#CBD5E1" />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fontWeight: 700, fill: '#0F172A' }} />
                  <YAxis tick={{ fontSize: 11, fontWeight: 700, fill: '#0F172A' }} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="wet" name="Wet Compostable" stackId="a" fill={CATEGORY_META['Wet Compostable'].color} radius={[0, 0, 0, 0]} />
                  <Bar dataKey="dry" name="Dry Recyclable" stackId="a" fill={CATEGORY_META['Dry Recyclable'].color} />
                  <Bar dataKey="rdf" name="Non-Recyclable (RDF)" stackId="a" fill={CATEGORY_META['Non-Recyclable MLP/RDF'].color} />
                  <Bar dataKey="mixed" name="Mixed / Landfill" stackId="a" fill={CATEGORY_META['Mixed/Contaminated'].color} radius={[4, 4, 0, 0]} />
                </BarChart>
              ) : (
                <AreaChart data={chartData} margin={{ top: 10, right: 8, left: -14, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#CBD5E1" />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fontWeight: 700, fill: '#0F172A' }} />
                  <YAxis tick={{ fontSize: 11, fontWeight: 700, fill: '#0F172A' }} />
                  <Tooltip content={<ChartTooltip />} />
                  <Area type="monotone" dataKey="wet" name="Wet Compostable" stackId="1" stroke="#065F46" fill={CATEGORY_META['Wet Compostable'].color} fillOpacity={0.8} />
                  <Area type="monotone" dataKey="dry" name="Dry Recyclable" stackId="1" stroke="#1E3A8A" fill={CATEGORY_META['Dry Recyclable'].color} fillOpacity={0.8} />
                  <Area type="monotone" dataKey="rdf" name="Non-Recyclable (RDF)" stackId="1" stroke="#312E81" fill={CATEGORY_META['Non-Recyclable MLP/RDF'].color} fillOpacity={0.8} />
                  <Area type="monotone" dataKey="mixed" name="Mixed / Landfill" stackId="1" stroke="#881337" fill={CATEGORY_META['Mixed/Contaminated'].color} fillOpacity={0.85} />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Waste Composition Donut Chart (4 cols) */}
        <div className="pop-card flex flex-col justify-between bg-[#F0FDFA] p-5 sm:p-6 lg:col-span-4">
          <div className="border-b-2 border-black pb-4">
            <h2 className="font-display text-base font-extrabold text-black sm:text-lg">
              Waste Composition
            </h2>
            <p className="text-xs font-semibold text-slate-600">
              Live share across 4 waste streams
            </p>
          </div>

          <div className="my-2 h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={metrics.composition}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={80}
                  paddingAngle={3}
                  stroke="#000000"
                  strokeWidth={2}
                >
                  {metrics.composition.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<DonutTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 border-t-2 border-black pt-3">
            {metrics.composition.map((item) => {
              const pct = metrics.totalWasteKg > 0 ? (item.value / metrics.totalWasteKg) * 100 : 0;
              return (
                <div key={item.name} className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-2 text-black">
                    <span
                      className="h-3 w-3 rounded-full border border-black"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.name}
                  </span>
                  <span className="text-black">
                    {Math.round(item.value)} kg ({pct.toFixed(0)}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Status Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Card 1: Next Scheduled Recycler Pickup */}
        <div className="pop-card flex flex-col justify-between bg-[#CFFAFE] p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-black bg-[#FDE047]">
                <CalendarClock className="h-5 w-5 text-black" />
              </span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  Next Scheduled Recycler Pickup
                </p>
                <h3 className="font-display text-base font-extrabold text-black">
                  {activePickup ? `${activePickup.recyclerName} • ${activePickup.scheduledFor}` : 'Ready to Schedule'}
                </h3>
              </div>
            </div>
            {activePickup && (
              <span className="rounded-full border-2 border-black bg-white px-2.5 py-1 text-[11px] font-extrabold text-black">
                {PICKUP_STEPS[activePickup.statusIndex]}
              </span>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-black bg-white px-4 py-3 text-xs font-bold">
            <span>
              {activePickup
                ? `${activePickup.weightKg} kg (${activePickup.materialSummary})`
                : `${Math.round(metrics.dryKg)} kg Dry Scrap ready for dispatch`}
            </span>
            <button
              type="button"
              onClick={() => onNavigateTab('pickups')}
              className="inline-flex items-center gap-1 font-extrabold text-[#1D4ED8] hover:underline"
            >
              Manage Pickups <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Card 2: Neighborhood RDF Truckload Progress */}
        <div className="pop-card flex flex-col justify-between bg-[#FEF9C3] p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-black bg-[#6366F1] text-white">
                <Factory className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  Neighborhood RDF Truckload
                </p>
                <h3 className="font-display text-base font-extrabold text-black">
                  <AnimatedNumber value={pendingRdfPoolKg} suffix=" kg" /> / 1,000 kg Dispatch Threshold
                </h3>
              </div>
            </div>
            <span className="rounded-full border-2 border-black bg-[#FB923C] px-2.5 py-1 text-[11px] font-extrabold text-black">
              {rdfPct}% Full
            </span>
          </div>

          <div className="mt-4 space-y-2">
            <div className="h-4 w-full overflow-hidden rounded-full border-2 border-black bg-white">
              <div
                className="h-full border-r-2 border-black bg-[#6366F1] transition-all duration-500"
                style={{ width: `${rdfPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs font-bold">
              <span>Pooled with 4 partner buildings</span>
              <button
                type="button"
                onClick={() => onNavigateTab('rdf')}
                className="inline-flex items-center gap-1 font-extrabold text-indigo-800 hover:underline"
              >
                Open RDF Hub <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
