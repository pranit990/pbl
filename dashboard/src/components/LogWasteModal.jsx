import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PlusCircle, X } from 'lucide-react';
import { CATEGORY_META, SUBTYPE_OPTIONS } from '../data/seedData';
import { useLanguage } from '../i18n/LanguageContext';

const CATEGORIES = Object.keys(CATEGORY_META);

export default function LogWasteModal({ isOpen, onClose, onAddLog, facilityName }) {
  const { t } = useLanguage();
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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F172A]/25 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            role="dialog"
            aria-modal="true"
            aria-label={t('dash.logWasteBtn')}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l-2 border-[#1E293B] bg-white p-6 shadow-xl"
          >
            <div className="flex items-start justify-between border-b-2 border-[#1E293B] pb-4">
              <div>
                <span className="inline-block rounded-full bg-[#E0F7FA] px-3 py-0.5 text-[11px] font-semibold text-[#1E293B]">
                  Daily Entry
                </span>
                <h2 className="font-display mt-2 text-xl font-bold text-[#1E293B]">
                  {t('dash.logWasteBtn')}
                </h2>
                <p className="mt-0.5 text-xs text-[#1E293B]/80">{facilityName}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close slide-over"
                className="rounded-xl border-2 border-[#1E293B] bg-white p-2 text-[#1E293B]/80 hover:bg-[#F8FAFC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 flex flex-1 flex-col gap-4 overflow-y-auto pr-1">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1E293B]">Date</label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="pop-input"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1E293B]">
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
                        className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-all ${
                          active
                            ? 'border-2 border-[#1E293B] bg-[#FDE68A] text-[#1E293B] shadow-[2px_2px_0px_#1E293B]'
                            : 'border-2 border-[#1E293B] bg-white text-[#1E293B]/80 hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: meta.color }}
                        />
                        <span className="leading-tight">{cat}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1E293B]">
                  Material Sub-type
                </label>
                <select
                  value={subType}
                  onChange={(e) => setSubType(e.target.value)}
                  className="pop-input"
                >
                  {(SUBTYPE_OPTIONS[category] || []).map((opt) => (
                    <option key={opt.label} value={opt.label}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1E293B]">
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
                  className="pop-input font-display text-base font-bold"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1E293B]">
                  Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Tower B clean dry room"
                  className="pop-input resize-none"
                />
              </div>

              <div className="rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] p-3 text-xs font-medium text-[#1E293B]/80">
                Destination: <strong className="text-[#1E293B]">{CATEGORY_META[category].route}</strong>
              </div>

              <div className="mt-auto pt-4">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FDBA74] border-2 border-[#1E293B] text-[#1E293B] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#F59E6C]"
                >
                  <PlusCircle className="h-4 w-4" />
                  Save Log &amp; Recalculate
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
