import { useMemo, useState } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import { CATEGORY_META, SUBTYPE_OPTIONS } from '../data/seedData';
import { formatShortDate } from '../utils/wasteMath';

const FILTER_OPTIONS = [
  { id: 'All', label: 'All Entries' },
  { id: 'Dry Recyclable', label: 'Dry' },
  { id: 'Wet Compostable', label: 'Wet' },
  { id: 'Non-Recyclable MLP/RDF', label: 'RDF' },
  { id: 'Mixed/Contaminated', label: 'Mixed' },
];

export default function SegregationLogModule({ logs, onAddLog, onDeleteLog }) {
  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);
  const [category, setCategory] = useState('Dry Recyclable');
  const [subType, setSubType] = useState(SUBTYPE_OPTIONS['Dry Recyclable'][0].label);
  const [weightKg, setWeightKg] = useState('40');
  const [notes, setNotes] = useState('');

  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('All');

  const handleCategoryChange = (newCat) => {
    setCategory(newCat);
    const first = SUBTYPE_OPTIONS[newCat]?.[0]?.label || '';
    setSubType(first);
  };

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    const numeric = parseFloat(weightKg);
    if (!numeric || numeric <= 0) return;

    const subObj = (SUBTYPE_OPTIONS[category] || []).find((o) => o.label === subType);
    onAddLog({
      date,
      category,
      subType,
      isPlastic: Boolean(subObj?.isPlastic),
      weightKg: numeric,
      notes: notes.trim() || `${subType} logged cleanly`,
    });

    setWeightKg('30');
    setNotes('');
  };

  const filteredLogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return logs.filter((row) => {
      const catMatch = filterCat === 'All' || row.category === filterCat;
      if (!catMatch) return false;
      if (!q) return true;
      const route = CATEGORY_META[row.category]?.route || '';
      return (
        row.subType.toLowerCase().includes(q) ||
        row.category.toLowerCase().includes(q) ||
        (row.notes || '').toLowerCase().includes(q) ||
        row.date.includes(q) ||
        route.toLowerCase().includes(q)
      );
    });
  }, [logs, filterCat, search]);

  return (
    <div className="space-y-6">
      {/* Inline Quick Log Form */}
      <form onSubmit={handleQuickSubmit} className="pop-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
          <div>
            <h2 className="font-display text-base font-bold text-[#0F172A]">
              Smart Source-Segregation Entry
            </h2>
            <p className="text-xs text-[#475569]">
              Adding an entry recalculates all KPIs, charts, and compliance certificates automatically.
            </p>
          </div>
          <span className="rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#065F46]">
            {logs.length} Entries
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#0F172A]">Date</label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="pop-input"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#0F172A]">Category</label>
            <select
              value={category}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="pop-input"
            >
              {Object.keys(CATEGORY_META).map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#0F172A]">Sub-Type</label>
            <select
              value={subType}
              onChange={(e) => setSubType(e.target.value)}
              className="pop-input"
            >
              {(SUBTYPE_OPTIONS[category] || []).map((o) => (
                <option key={o.label} value={o.label}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#0F172A]">Weight (kg)</label>
            <input
              type="number"
              min="1"
              step="0.5"
              required
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              className="pop-input font-semibold"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#059669]"
            >
              <Plus className="h-4 w-4" />
              Add Entry
            </button>
          </div>
        </div>

        <div className="mt-3">
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Optional notes..."
            className="pop-input"
          />
        </div>
      </form>

      {/* Filter & Search Bar + Table */}
      <div className="pop-card overflow-hidden">
        <div className="flex flex-col justify-between gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2">
            {FILTER_OPTIONS.map((pill) => {
              const active = filterCat === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setFilterCat(pill.id)}
                  className={`rounded-full border px-3.5 py-1 text-xs font-semibold transition ${
                    active
                      ? 'border-[#10B981] bg-[#10B981] text-white'
                      : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#10B981] hover:text-[#0F172A]'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search subtype, notes, date..."
              className="pop-input pl-9"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#ECFDF5] text-xs font-semibold text-[#065F46]">
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Sub-type &amp; Notes</th>
                <th className="px-4 py-3">Weight</th>
                <th className="px-4 py-3">Routing Destination</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-sm text-[#475569]">
                    No matching waste logs found.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((row) => {
                  const meta = CATEGORY_META[row.category] || CATEGORY_META['Mixed/Contaminated'];
                  const co2 = (Number(row.weightKg) || 0) * meta.co2Factor;
                  return (
                    <tr key={row.id} className="transition hover:bg-[#F8FAFC]">
                      <td className="whitespace-nowrap px-4 py-3 text-xs font-semibold text-[#0F172A]">
                        {formatShortDate(row.date)}
                        <div className="text-[10px] font-normal text-[#475569]">{row.date}</div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] px-2.5 py-0.5 text-xs font-semibold ${meta.badgeBg}`}
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: meta.color }}
                          />
                          {meta.short}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[#0F172A]">{row.subType}</div>
                        <div className="text-xs text-[#475569]">{row.notes}</div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <div className="font-display font-bold text-[#0F172A]">{row.weightKg} kg</div>
                        <div className="text-[11px] font-medium text-[#065F46]">
                          {co2 > 0 ? `+${co2.toFixed(1)} kg CO₂` : '0 kg CO₂'}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-[#475569]">{meta.route}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onDeleteLog(row.id)}
                          aria-label={`Delete ${row.subType} entry`}
                          className="inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] bg-white p-1.5 text-[#475569] transition hover:border-[#10B981] hover:bg-[#F8FAFC] hover:text-[#065F46]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
