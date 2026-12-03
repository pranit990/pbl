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
      <form onSubmit={handleQuickSubmit} className="pop-card bg-[#FEF9C3] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black pb-3">
          <div>
            <h2 className="font-display text-base font-extrabold text-black">
              Smart Source-Segregation Entry
            </h2>
            <p className="text-xs font-bold text-slate-700">
              Every log recalculates diversion %, CO₂ saved, EPR credits, and pickup inventory immediately.
            </p>
          </div>
          <span className="rounded-full border-2 border-black bg-[#67E8F9] px-3 py-1 text-xs font-extrabold text-black">
            {logs.length} Entries Recorded
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label className="mb-1 block text-[11px] font-extrabold uppercase text-black">Date</label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="pop-input"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-extrabold uppercase text-black">Category</label>
            <select
              value={category}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="pop-input font-bold"
            >
              {Object.keys(CATEGORY_META).map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-extrabold uppercase text-black">Sub-Type</label>
            <select
              value={subType}
              onChange={(e) => setSubType(e.target.value)}
              className="pop-input font-bold"
            >
              {(SUBTYPE_OPTIONS[category] || []).map((o) => (
                <option key={o.label} value={o.label}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-extrabold uppercase text-black">Weight (kg)</label>
            <input
              type="number"
              min="1"
              step="0.5"
              required
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              className="pop-input font-extrabold"
            />
          </div>

          <div className="flex items-end">
            <button type="submit" className="pop-btn w-full bg-[#FB923C] px-4 py-2.5 text-sm">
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
            placeholder="Optional notes (e.g., Block C collection, rinsed bottles)..."
            className="pop-input"
          />
        </div>
      </form>

      {/* Filter & Search Bar + Interactive Data Table */}
      <div className="pop-card overflow-hidden bg-white">
        <div className="flex flex-col justify-between gap-3 border-b-2 border-black bg-[#E0F2FE] p-4 sm:flex-row sm:items-center">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {FILTER_OPTIONS.map((pill) => {
              const active = filterCat === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setFilterCat(pill.id)}
                  className={`rounded-full border-2 border-black px-3.5 py-1 text-xs font-extrabold transition ${
                    active ? 'bg-[#FDE047] shadow-pop-sm' : 'bg-white hover:bg-[#CFFAFE]'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-black" />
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
              <tr className="border-b-2 border-black bg-[#CFFAFE] text-xs font-extrabold uppercase tracking-wider text-black">
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Sub-type &amp; Notes</th>
                <th className="px-4 py-3">Weight</th>
                <th className="px-4 py-3">Routing Destination</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-sm font-bold text-slate-600">
                    No matching waste logs found. Try clearing your filter or adding a new entry above.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((row) => {
                  const meta = CATEGORY_META[row.category] || CATEGORY_META['Mixed/Contaminated'];
                  const co2 = (Number(row.weightKg) || 0) * meta.co2Factor;
                  return (
                    <tr key={row.id} className="transition hover:bg-[#F0FDFA]">
                      <td className="whitespace-nowrap px-4 py-3 text-xs font-bold text-slate-800">
                        {formatShortDate(row.date)}
                        <div className="text-[10px] font-medium text-slate-500">{row.date}</div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border-2 border-black px-2.5 py-0.5 text-xs font-extrabold ${meta.badgeBg}`}
                        >
                          <span
                            className="h-2 w-2 rounded-full border border-black"
                            style={{ backgroundColor: meta.color }}
                          />
                          {meta.short}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-bold text-black">{row.subType}</div>
                        <div className="text-xs font-medium text-slate-600">{row.notes}</div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <div className="font-display font-extrabold text-black">{row.weightKg} kg</div>
                        <div className="text-[11px] font-bold text-emerald-700">
                          {co2 > 0 ? `+${co2.toFixed(1)} kg CO₂` : '0 kg CO₂'}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs font-bold text-slate-800">{meta.route}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onDeleteLog(row.id)}
                          aria-label={`Delete ${row.subType} entry`}
                          className="inline-flex items-center justify-center rounded-lg border-2 border-black bg-[#FFE4E6] p-1.5 text-black transition hover:bg-[#F43F5E] hover:text-white"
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
