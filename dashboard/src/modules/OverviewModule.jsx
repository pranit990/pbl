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
import { Award, Leaf, Recycle, TrendingUp, Trees } from 'lucide-react';
import AnimatedNumber from '../components/AnimatedNumber';
import { CATEGORY_META } from '../data/seedData';
import { useLanguage } from '../i18n/LanguageContext';
import { formatINR } from '../utils/wasteMath';

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border-2 border-[#1E293B] bg-white p-3 text-xs shadow-[3px_3px_0px_#1E293B]">
      <p className="font-display mb-1.5 font-extrabold text-[#1E293B]">{label}</p>
      <div className="space-y-1">
        {payload.map((entry) => (
          <div key={entry.name} className="flex items-center justify-between gap-4 font-bold">
            <span className="flex items-center gap-1.5 text-[#1E293B]">
              <span
                className="h-2.5 w-2.5 rounded-full border border-[#1E293B]"
                style={{ backgroundColor: entry.color }}
              />
              {entry.name}
            </span>
            <span className="font-extrabold text-[#1E293B]">{Math.round(entry.value)} kg</span>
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
    <div className="rounded-xl border-2 border-[#1E293B] bg-white px-3 py-2 text-xs shadow-[3px_3px_0px_#1E293B]">
      <p className="font-extrabold text-[#1E293B]">{item.name}</p>
      <p className="font-semibold text-[#1E293B]/80">{Math.round(item.value).toLocaleString('en-IN')} kg</p>
    </div>
  );
}

export default function OverviewModule({ metrics }) {
  const { t } = useLanguage();
  const [rangeDays, setRangeDays] = useState(14);
  const [chartType, setChartType] = useState('bar');

  const chartData = metrics.dailySeries.slice(-rangeDays);

  const clampedRate = Math.min(100, Math.max(0, metrics.diversionRatePct));
  const ringRadius = 24;
  const circumference = 2 * Math.PI * ringRadius;
  const strokeDashoffset = circumference - (clampedRate / 100) * circumference;

  const localizedComp = metrics.composition.map((item) => {
    let label = item.name;
    if (item.name === 'Dry Recyclable') label = t('dash.catDry');
    else if (item.name === 'Wet Compostable') label = t('dash.catWet');
    else if (item.name === 'Non-Recyclable (RDF)') label = t('dash.catRdf');
    else label = t('dash.catMixed');
    return { ...item, label };
  });

  return (
    <div className="space-y-6">
      {/* Row 1: 4 Clean Neo-Brutalist KPI Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {/* KPI 1: Total Waste Diverted */}
        <div className="pop-card-hover p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wide text-[#1E293B]/80">
              {t('dash.kpiDiverted')}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#1E293B] bg-[#C2ECEF] text-[#1E293B] shadow-[2px_2px_0px_#1E293B]">
              <Recycle className="h-4 w-4" />
            </span>
          </div>
          <div className="font-display mt-3 text-3xl font-extrabold text-[#1E293B]">
            <AnimatedNumber value={metrics.totalDivertedKg} suffix=" kg" />
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#1E293B] bg-[#FDE68A] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1E293B]">
              <TrendingUp className="h-3 w-3" />
              {metrics.divertedDeltaPct >= 0 ? '+' : ''}
              {metrics.divertedDeltaPct.toFixed(1)}%
            </span>
            <span className="text-xs font-bold text-[#1E293B]/75">
              / <AnimatedNumber value={metrics.totalWasteKg} suffix=" kg" />
            </span>
          </div>
        </div>

        {/* KPI 2: Landfill Diversion Rate */}
        <div className="pop-card-hover p-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wide text-[#1E293B]/80">
                {t('dash.kpiRate')}
              </span>
              <div className="font-display mt-3 text-3xl font-extrabold text-[#1E293B]">
                <AnimatedNumber value={metrics.diversionRatePct} decimals={1} suffix="%" />
              </div>
              <p className="mt-2 text-xs font-bold text-[#1E293B]/80">
                Landfill: <span className="font-extrabold">{(100 - clampedRate).toFixed(1)}%</span>
              </p>
            </div>
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
              <svg className="h-14 w-14 -rotate-90" viewBox="0 0 60 60">
                <circle
                  cx="30"
                  cy="30"
                  r={ringRadius}
                  stroke="#E0F7FA"
                  strokeWidth="7"
                  fill="none"
                />
                <circle
                  cx="30"
                  cy="30"
                  r={ringRadius}
                  stroke="#14B8A6"
                  strokeWidth="7"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  style={{ transition: 'stroke-dashoffset 0.6s ease' }}
                />
              </svg>
              <Leaf className="absolute h-4 w-4 text-[#1E293B]" />
            </div>
          </div>
        </div>

        {/* KPI 3: CO2 Emissions Saved */}
        <div className="pop-card-hover p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wide text-[#1E293B]/80">
              {t('dash.kpiCo2')}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#1E293B] bg-[#FEF08A] text-[#1E293B] shadow-[2px_2px_0px_#1E293B]">
              <Trees className="h-4 w-4" />
            </span>
          </div>
          <div className="font-display mt-3 text-3xl font-extrabold text-[#1E293B]">
            <AnimatedNumber value={metrics.co2SavedKg} suffix=" kg" />
          </div>
          <p className="mt-2 text-xs font-bold text-[#1E293B]/80">
            ≈ <AnimatedNumber value={metrics.treesEquivalent} /> trees equivalent
          </p>
        </div>

        {/* KPI 4: EPR Credits & Scrap Value */}
        <div className="pop-card-hover p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wide text-[#1E293B]/80">
              {t('dash.kpiValue')}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#1E293B] bg-[#FDBA74] text-[#1E293B] shadow-[2px_2px_0px_#1E293B]">
              <Award className="h-4 w-4" />
            </span>
          </div>
          <div className="font-display mt-3 text-3xl font-extrabold text-[#1E293B]">
            <AnimatedNumber value={metrics.totalEconomicValueInr} prefix="₹" />
          </div>
          <p className="mt-2 text-xs font-bold text-[#1E293B]/80">
            <AnimatedNumber value={metrics.eprCreditsMT} decimals={2} /> MT EPR • 8% fee{' '}
            {formatINR(metrics.platformCommissionInr)}
          </p>
        </div>
      </div>

      {/* Row 2: Recharts (Teal #14B8A6, Coral #FB923C, Warm Yellow #FACC15, Deep Ink #1E293B) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Daily Waste Diversion Trend (8 cols) */}
        <div className="pop-card p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#1E293B]/15 pb-4">
            <h2 className="font-display text-base font-extrabold text-[#1E293B] sm:text-lg">
              {t('dash.chartTrendTitle')}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] p-0.5 shadow-[2px_2px_0px_#1E293B]">
                {[7, 14].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setRangeDays(d)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-extrabold transition ${
                      rangeDays === d
                        ? 'border-2 border-[#1E293B] bg-[#FDE68A] text-[#1E293B]'
                        : 'border-2 border-transparent text-[#1E293B] hover:bg-white'
                    }`}
                  >
                    {d}D
                  </button>
                ))}
              </div>
              <div className="flex rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] p-0.5 shadow-[2px_2px_0px_#1E293B]">
                {[
                  { id: 'bar', label: 'Bar' },
                  { id: 'area', label: 'Area' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setChartType(opt.id)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-extrabold transition ${
                      chartType === opt.id
                        ? 'border-2 border-[#1E293B] bg-[#FDBA74] text-[#1E293B]'
                        : 'border-2 border-transparent text-[#1E293B] hover:bg-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'bar' ? (
                <BarChart data={chartData} margin={{ top: 8, right: 8, left: -14, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#CBD5E1" />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fontWeight: 600, fill: '#1E293B' }} />
                  <YAxis tick={{ fontSize: 11, fontWeight: 600, fill: '#1E293B' }} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="dry" name={t('dash.catDry')} stackId="a" fill="#14B8A6" stroke="#1E293B" strokeWidth={1.5} />
                  <Bar dataKey="wet" name={t('dash.catWet')} stackId="a" fill="#FACC15" stroke="#1E293B" strokeWidth={1.5} />
                  <Bar dataKey="rdf" name={t('dash.catRdf')} stackId="a" fill="#FB923C" stroke="#1E293B" strokeWidth={1.5} />
                  <Bar dataKey="mixed" name={t('dash.catMixed')} stackId="a" fill="#1E293B" stroke="#1E293B" strokeWidth={1.5} radius={[4, 4, 0, 0]} />
                </BarChart>
              ) : (
                <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -14, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#CBD5E1" />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fontWeight: 600, fill: '#1E293B' }} />
                  <YAxis tick={{ fontSize: 11, fontWeight: 600, fill: '#1E293B' }} />
                  <Tooltip content={<ChartTooltip />} />
                  <Area type="monotone" dataKey="dry" name={t('dash.catDry')} stackId="1" stroke="#1E293B" strokeWidth={2} fill="#14B8A6" fillOpacity={0.85} />
                  <Area type="monotone" dataKey="wet" name={t('dash.catWet')} stackId="1" stroke="#1E293B" strokeWidth={2} fill="#FACC15" fillOpacity={0.85} />
                  <Area type="monotone" dataKey="rdf" name={t('dash.catRdf')} stackId="1" stroke="#1E293B" strokeWidth={2} fill="#FB923C" fillOpacity={0.85} />
                  <Area type="monotone" dataKey="mixed" name={t('dash.catMixed')} stackId="1" stroke="#1E293B" strokeWidth={2} fill="#1E293B" fillOpacity={0.8} />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Waste Composition Donut Chart (4 cols) */}
        <div className="pop-card flex flex-col justify-between p-6 lg:col-span-4">
          <div className="border-b-2 border-[#1E293B]/15 pb-4">
            <h2 className="font-display text-base font-extrabold text-[#1E293B] sm:text-lg">
              {t('dash.chartCompTitle')}
            </h2>
          </div>

          <div className="my-4 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={localizedComp}
                  dataKey="value"
                  nameKey="label"
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={84}
                  paddingAngle={3}
                  stroke="#1E293B"
                  strokeWidth={2}
                >
                  {localizedComp.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<DonutTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2.5 border-t-2 border-[#1E293B]/15 pt-4">
            {localizedComp.map((item) => {
              const pct = metrics.totalWasteKg > 0 ? (item.value / metrics.totalWasteKg) * 100 : 0;
              return (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 font-bold text-[#1E293B]">
                    <span
                      className="h-3 w-3 rounded-full border-2 border-[#1E293B]"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.label}
                  </span>
                  <span className="font-extrabold text-[#1E293B]">
                    {Math.round(item.value)} kg ({pct.toFixed(0)}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
