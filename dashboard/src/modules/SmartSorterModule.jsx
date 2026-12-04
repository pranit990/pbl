import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Camera,
  CheckCircle2,
  Clock,
  Info,
  Plus,
  Route,
  ScanLine,
  Search,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import { SORTER_PRESETS } from '../data/seedData';
import { useLanguage } from '../i18n/LanguageContext';

const BIN_THEMES = {
  DRY: { badge: 'border-2 border-[#1E293B] bg-[#CCFBF1] text-[#1E293B] shadow-[2px_2px_0px_#1E293B]' },
  WET: { badge: 'border-2 border-[#1E293B] bg-[#FEF08A] text-[#1E293B] shadow-[2px_2px_0px_#1E293B]' },
  RDF: { badge: 'border-2 border-[#1E293B] bg-[#FDBA74] text-[#1E293B] shadow-[2px_2px_0px_#1E293B]' },
  HAZARDOUS: { badge: 'border-2 border-[#1E293B] bg-[#FCA5A5] text-[#1E293B] shadow-[2px_2px_0px_#1E293B]' },
};

function classifyInput(raw) {
  const q = raw.trim().toLowerCase();
  if (!q) return SORTER_PRESETS[0];

  const found = SORTER_PRESETS.find(
    (p) =>
      p.item.toLowerCase() === q ||
      p.keywords.some((kw) => q.includes(kw) || kw.includes(q))
  );

  if (found) return found;

  return {
    item: raw.trim(),
    bin: 'Non-Recyclable RDF Bin',
    binKey: 'RDF',
    category: 'Non-Recyclable MLP/RDF',
    subType: 'Composite Packaging',
    isPlastic: true,
    destination: 'Pooled for Cement Kiln Co-Processing as RDF',
    prepTip: 'Keep dry and free of food moisture before placing in the non-recyclable bin.',
    speedImpact: 'Diverts hard-to-sort mixed packaging out of landfills into industrial fuel.',
  };
}

export default function SmartSorterModule({ onQuickLogItem }) {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [activeResult, setActiveResult] = useState(SORTER_PRESETS[0]);
  const [scanning, setScanning] = useState(false);
  const [scanLabel, setScanLabel] = useState('Shampoo Bottle');
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setActiveResult(classifyInput(query));
  };

  const handleSelectPreset = (preset) => {
    setQuery(preset.item);
    setActiveResult(preset);
  };

  const runSimulatedScan = (targetItemName, previewUrl = null) => {
    setScanning(true);
    setScanLabel(targetItemName);
    if (previewUrl) setUploadedPreviewUrl(previewUrl);

    setTimeout(() => {
      const classified = classifyInput(targetItemName);
      setActiveResult(classified);
      setQuery(classified.item);
      setScanning(false);
    }, 1500);
  };

  const handleTrySampleScan = () => {
    setUploadedPreviewUrl(null);
    const samples = ['Shampoo Bottle', 'Chips Packet', 'Milk Carton', 'Old Phone Charger'];
    const currentIdx = samples.indexOf(activeResult.item);
    const nextSample = samples[(currentIdx + 1) % samples.length];
    runSimulatedScan(nextSample, null);
  };

  const handleFile = (file) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const nameHint = file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ');
    const matched = SORTER_PRESETS.find((p) =>
      p.keywords.some((kw) => nameHint.toLowerCase().includes(kw))
    );
    runSimulatedScan(matched ? matched.item : 'Chips Packet', url);
  };

  const theme = BIN_THEMES[activeResult.binKey] || BIN_THEMES.RDF;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-7">
        <div className="pop-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-[#1E293B]">
                {t('dash.navSorter')}
              </h2>
              <p className="text-xs text-[#1E293B]/80">{t('sorter.subtitle')}</p>
            </div>
            <span className="rounded-full bg-[#E0F7FA] px-3 py-1 text-xs font-semibold text-[#1E293B]">
              10 Presets
            </span>
          </div>

          <form onSubmit={handleSearch} className="mt-4 flex gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1E293B]/80" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('sorter.placeholder')}
                className="pop-input pl-10"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#FDBA74] border-2 border-[#1E293B] text-[#1E293B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#F59E6C]"
            >
              {t('sorter.checkBtn')}
            </button>
          </form>

          <div className="mt-4">
            <p className="text-xs font-semibold text-[#1E293B]/80">{t('sorter.tryLabel')}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {SORTER_PRESETS.map((preset) => {
                const isSelected = activeResult.item === preset.item;
                return (
                  <button
                    key={preset.item}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                      isSelected
                        ? 'border-[#1E293B] border-2 border-[#1E293B] bg-[#FDBA74] text-[#1E293B] shadow-[3px_3px_0px_#1E293B]'
                        : 'border-2 border-[#1E293B] bg-[#F8FAFC] text-[#1E293B] hover:border-[#1E293B] hover:bg-[#E0F7FA]'
                    }`}
                  >
                    {preset.item}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <motion.div
          key={activeResult.item}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="pop-card bg-[#F8FAFC] p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#1E293B] pb-4">
            <h3 className="font-display text-xl font-bold text-[#1E293B]">{activeResult.item}</h3>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold ${theme.badge}`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {activeResult.bin}
            </span>
          </div>

          <div className="mt-4 space-y-3">
            <div className="rounded-xl border-2 border-[#1E293B] bg-white p-4">
              <div className="flex items-start gap-2.5">
                <Route className="mt-0.5 h-4 w-4 shrink-0 text-[#1E293B]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1E293B]/80">
                    {t('sorter.routeLabel')}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#1E293B]">
                    {activeResult.destination}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border-2 border-[#1E293B] bg-white p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1E293B]">
                  <Info className="h-3.5 w-3.5" />
                  {t('sorter.tipLabel')}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#1E293B]/80">
                  {activeResult.prepTip}
                </p>
              </div>

              <div className="rounded-xl border-2 border-[#1E293B] bg-[#E0F7FA] p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1E293B]">
                  <Clock className="h-3.5 w-3.5" />
                  Speed Impact
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#1E293B]">
                  {activeResult.speedImpact}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs text-[#1E293B]/80">
              Category: <strong className="text-[#1E293B]">{activeResult.category}</strong>
            </span>
            <button
              type="button"
              onClick={() =>
                onQuickLogItem({
                  date: new Date().toISOString().slice(0, 10),
                  category: activeResult.category,
                  subType: activeResult.subType,
                  isPlastic: Boolean(activeResult.isPlastic),
                  weightKg: 12,
                  notes: `Logged from Smart Sorter (${activeResult.item})`,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FDBA74] border-2 border-[#1E293B] text-[#1E293B] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#F59E6C]"
            >
              <Plus className="h-3.5 w-3.5" />
              Log 12 kg Batch
            </button>
          </div>
        </motion.div>
      </div>

      {/* Right 5 Cols: Simulated AI Photo Scanner */}
      <div className="lg:col-span-5">
        <div className="pop-card flex h-full flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E0F7FA] text-[#1E293B]">
                  <Camera className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-[#1E293B]">
                    AI Photo Scanner
                  </h3>
                  <p className="text-[11px] text-[#1E293B]/80">Vision bin detection</p>
                </div>
              </div>
              <span className="rounded-full bg-[#F8FAFC] px-2.5 py-0.5 text-[11px] font-semibold text-[#1E293B] border-2 border-[#1E293B]">
                1.5s Demo
              </span>
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                const file = e.dataTransfer?.files?.[0];
                if (file) handleFile(file);
              }}
              onClick={() => !scanning && fileInputRef.current?.click()}
              className={`relative mt-5 flex h-64 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[#1E293B] p-4 text-center transition ${
                dragActive ? 'bg-[#E0F7FA]' : 'bg-[#F8FAFC] hover:bg-[#E0F7FA]'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFile(file);
                }}
              />

              {uploadedPreviewUrl ? (
                <img
                  src={uploadedPreviewUrl}
                  alt="Uploaded waste sample"
                  className="h-full w-full rounded-xl object-contain"
                />
              ) : (
                <div className="flex flex-col items-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#1E293B] bg-white text-[#1E293B]">
                    {scanning ? (
                      <ScanLine className="h-7 w-7 animate-pulse" />
                    ) : (
                      <UploadCloud className="h-7 w-7" />
                    )}
                  </div>
                  <p className="font-display mt-3 text-sm font-bold text-[#1E293B]">
                    {scanning ? `Scanning "${scanLabel}"...` : 'Drop a photo or click to upload'}
                  </p>
                  <p className="mt-1 text-xs text-[#1E293B]/80">Or try a live sample scan below</p>
                </div>
              )}

              {scanning && (
                <div className="pointer-events-none absolute inset-0 bg-[#0891B2]/10">
                  <div className="animate-scan-beam absolute left-0 right-0 h-1 bg-[#FDBA74] border-2 border-[#1E293B] text-[#1E293B] shadow-[0_0_12px_2px_rgba(6,182,212,0.8)]" />
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            disabled={scanning}
            onClick={handleTrySampleScan}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FDBA74] border-2 border-[#1E293B] text-[#1E293B] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#F59E6C] disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" />
            {scanning ? 'Scanning Item...' : 'Try Sample Scan (1.5s Vision AI)'}
          </button>
        </div>
      </div>
    </div>
  );
}
