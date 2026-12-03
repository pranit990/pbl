import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PlusCircle, X } from 'lucide-react';
import { CATEGORY_META, SUBTYPE_OPTIONS } from '../data/seedData';

const CATEGORIES = Object.keys(CATEGORY_META);

export default function LogWasteModal({ isOpen, onClose, onAddLog, facilityName }) {
  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);
  const [category, setCategory] = useState('Dry Recyclable');
  const [subType, setSubType] = useState(SUBTYPE_OPTIONS['Dry Recyclable'][0].label);
  const [weightKg, setWeightKg] = useState('35');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const opts = SUBTYPE_OPTIONS[category] || [];
    if (opts.length && !opts.some((o) => o.label === subType)) {
      setSubType(opts[0].label);
    }
  }, [category, subType]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericWeight = parseFloat(weightKg);
    if (!numericWeight || numericWeight <= 0) return;

    const subObj = (SUBTYPE_OPTIONS[category] || []).find((o) => o.label === subType);

    onAddLog({
      date,
      category,
      subType,
      isPlastic: Boolean(subObj?.isPlastic),
      weightKg: numericWeight,
      notes: notes.trim() || `${category} logged via quick entry`,
    });

    setWeightKg('25');
    setNotes('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Slide-over panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            role="dialog"
            aria-modal="true"
            aria-label="Log Today's Waste"
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l-[3px] border-black bg-[#ECFEFF] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between border-b-2 border-black pb-4">
              <div>
                <span className="inline-block rounded-full border-2 border-black bg-[#FDE047] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-black">
                  Daily Intake Entry
                </span>
                <h2 className="font-display mt-2 text-xl font-extrabold text-black">
                  Log Today&apos;s Waste
                </h2>
                <p className="mt-0.5 text-xs font-bold text-slate-700">{facilityName}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close slide-over"
                className="pop-btn rounded-xl bg-white p-2"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 flex flex-1 flex-col gap-4 overflow-y-auto pr-1">
              <div>
                <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-black">
                  Date
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="pop-input"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-black">
                  Waste Category
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {CATEGORIES.map((cat) => {
                    const meta = CATEGORY_META[cat];
                    const active = category === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`flex items-center gap-2 rounded-xl border-2 border-black px-3 py-2.5 text-left text-xs font-extrabold transition-all ${
                          active
                            ? 'bg-[#FDE047] shadow-pop-sm'
                            : 'bg-white hover:bg-[#FEF9C3]'
                        }`}
                      >
                        <span
                          className="h-3 w-3 shrink-0 rounded-full border border-black"
                          style={{ backgroundColor: meta.color }}
                        />
                        <span className="leading-tight">{cat}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-black">
                  Material Sub-type
                </label>
                <select
                  value={subType}
                  onChange={(e) => setSubType(e.target.value)}
                  className="pop-input font-bold"
                >
                  {(SUBTYPE_OPTIONS[category] || []).map((opt) => (
                    <option key={opt.label} value={opt.label}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-black">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  required
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  placeholder="e.g., 45"
                  className="pop-input font-display text-base font-extrabold"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-black">
                  Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Wing B dry room sorted and baled"
                  className="pop-input resize-none"
                />
              </div>

              <div className="rounded-xl border-2 border-black bg-[#E0F2FE] p-3 text-xs font-bold text-black">
                Destination: <span className="underline">{CATEGORY_META[category].route}</span>
              </div>

              <div className="mt-auto pt-4">
                <button
                  type="submit"
                  className="pop-btn w-full bg-[#FB923C] px-4 py-3.5 text-sm font-extrabold"
                >
                  <PlusCircle className="h-4 w-4" />
                  Save Log & Recalculate KPIs
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
