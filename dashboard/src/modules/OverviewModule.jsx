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
    <div className="rounded-xl border border-[#E2E8F0] bg-white p-3 text-xs shadow-md">
      <p className="font-display mb-1.5 font-bold text-[#0F172A]">{label}</p>
      <div className="space-y-1">
        {payload.map((entry) => (
          <div key={entry.name} className="flex items-center justify-between gap-4 font-medium">
            <span className="flex items-center gap-1.5 text-[#475569]">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              {entry.name}
            </span>
            <span className="font-semibold text-[#0F172A]">{Math.round(entry.value)} kg</span>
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
    <div className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs shadow-md">
      <p className="font-bold text-[#0F172A]">{item.name}</p>
      <p className="text-[#475569]">{Math.round(item.value).toLocaleString('en-IN')} kg</p>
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
      {/* Row 1: ONLY 4 Clean KPI Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {/* KPI 1: Total Waste Diverted */}
        <div className="pop-card-hover p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#475569]">
              {t('dash.kpiDiverted')}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#22C55E]">
              <Recycle className="h-4 w-4" />
            </span>
          </div>
          <div className="font-display mt-3 text-3xl font-bold text-[#0F172A]">
            <AnimatedNumber value={metrics.totalDivertedKg} suffix=" kg" />
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-semibold text-[#15803D]">
              <TrendingUp className="h-3 w-3" />
              {metrics.divertedDeltaPct >= 0 ? '+' : ''}
              {metrics.divertedDeltaPct.toFixed(1)}%
            </span>
            <span className="text-xs text-[#475569]">
              / <AnimatedNumber value={metrics.totalWasteKg} suffix=" kg" />
            </span>
          </div>
        </div>

        {/* KPI 2: Landfill Diversion Rate */}
        <div className="pop-card-hover p-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-[#475569]">
                {t('dash.kpiRate')}
              </span>
              <div className="font-display mt-3 text-3xl font-bold text-[#0F172A]">
                <AnimatedNumber value={metrics.diversionRatePct} decimals={1} suffix="%" />
              </div>
              <p className="mt-2 text-xs text-[#475569]">
                Landfill: <span className="font-semibold text-[#EF4444]">{(100 - clampedRate).toFixed(1)}%</span>
              </p>
            </div>
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
              <svg className="h-14 w-14 -rotate-90" viewBox="0 0 60 60">
                <circle
                  cx="30"
                  cy="30"
                  r={ringRadius}
                  stroke="#E2E8F0"
                  strokeWidth="6"
                  fill="none"
                />
                <circle
                  cx="30"
                  cy="30"
                  r={ringRadius}
                  stroke="#06B6D4"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  style={{ transition: 'stroke-dashoffset 0.6s ease' }}
                />
              </svg>
              <Leaf className="absolute h-4 w-4 text-[#0284C7]" />
            </div>
          </div>
        </div>

        {/* KPI 3: CO2 Emissions Saved */}
        <div className="pop-card-hover p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#475569]">
              {t('dash.kpiCo2')}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0284C7]">
              <Trees className="h-4 w-4" />
            </span>
          </div>
          <div className="font-display mt-3 text-3xl font-bold text-[#0F172A]">
            <AnimatedNumber value={metrics.co2SavedKg} suffix=" kg" />
          </div>
          <p className="mt-2 text-xs text-[#475569]">
            ≈ <AnimatedNumber value={metrics.treesEquivalent} /> trees equivalent
          </p>
        </div>

        {/* KPI 4: EPR Credits & Scrap Value */}
        <div className="pop-card-hover p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#475569]">
              {t('dash.kpiValue')}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFEDD5] text-[#F97316]">
              <Award className="h-4 w-4" />
            </span>
          </div>
          <div className="font-display mt-3 text-3xl font-bold text-[#0F172A]">
            <AnimatedNumber value={metrics.totalEconomicValueInr} prefix="₹" />
          </div>
          <p className="mt-2 text-xs text-[#475569]">
            <AnimatedNumber value={metrics.eprCreditsMT} decimals={2} /> MT EPR • 8% fee{' '}
            {formatINR(metrics.platformCommissionInr)}
          </p>
        </div>
      </div>

      {/* Row 2: ONLY 2 Spacious Monochromatic Cyan & Sky Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Daily Waste Diversion Trend (8 cols) */}
        <div className="pop-card p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
            <h2 className="font-display text-base font-bold text-[#0F172A] sm:text-lg">
              {t('dash.chartTrendTitle')}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-0.5">
                {[7, 14].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setRangeDays(d)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      rangeDays === d
                        ? 'bg-[#06B6D4] text-white'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {d}D
                  </button>
                ))}
              </div>
              <div className="flex rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-0.5">
                {[
                  { id: 'bar', label: 'Bar' },
                  { id: 'area', label: 'Area' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setChartType(opt.id)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      chartType === opt.id
                        ? 'bg-[#38BDF8] text-white'
                        : 'text-[#475569] hover:text-[#0F172A]'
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
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#475569' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="dry" name={t('dash.catDry')} stackId="a" fill={CATEGORY_META['Dry Recyclable'].color} />
                  <Bar dataKey="wet" name={t('dash.catWet')} stackId="a" fill={CATEGORY_META['Wet Compostable'].color} />
                  <Bar dataKey="rdf" name={t('dash.catRdf')} stackId="a" fill={CATEGORY_META['Non-Recyclable MLP/RDF'].color} />
                  <Bar dataKey="mixed" name={t('dash.catMixed')} stackId="a" fill={CATEGORY_META['Mixed/Contaminated'].color} radius={[4, 4, 0, 0]} />
                </BarChart>
              ) : (
                <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -14, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#475569' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
                  <Tooltip content={<ChartTooltip />} />
                  <Area type="monotone" dataKey="dry" name={t('dash.catDry')} stackId="1" stroke="#38BDF8" fill="#38BDF8" fillOpacity={0.8} />
                  <Area type="monotone" dataKey="wet" name={t('dash.catWet')} stackId="1" stroke="#22C55E" fill="#22C55E" fillOpacity={0.8} />
                  <Area type="monotone" dataKey="rdf" name={t('dash.catRdf')} stackId="1" stroke="#F97316" fill="#F97316" fillOpacity={0.75} />
                  <Area type="monotone" dataKey="mixed" name={t('dash.catMixed')} stackId="1" stroke="#EF4444" fill="#EF4444" fillOpacity={0.75} />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Waste Composition Donut Chart (4 cols) */}
        <div className="pop-card flex flex-col justify-between p-6 lg:col-span-4">
          <div className="border-b border-[#E2E8F0] pb-4">
            <h2 className="font-display text-base font-bold text-[#0F172A] sm:text-lg">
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
                  stroke="#FFFFFF"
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

          <div className="space-y-2.5 border-t border-[#E2E8F0] pt-4">
            {localizedComp.map((item) => {
              const pct = metrics.totalWasteKg > 0 ? (item.value / metrics.totalWasteKg) * 100 : 0;
              return (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 font-medium text-[#475569]">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.label}
                  </span>
                  <span className="font-semibold text-[#0F172A]">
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
