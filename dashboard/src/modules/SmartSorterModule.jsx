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

const BIN_THEMES = {
  DRY: {
    badge: 'bg-[#3B82F6] text-white',
    card: 'bg-[#DBEAFE]',
    label: 'Blue Dry Bin',
  },
  WET: {
    badge: 'bg-[#10B981] text-white',
    card: 'bg-[#D1FAE5]',
    label: 'Green Wet Bin',
  },
  RDF: {
    badge: 'bg-[#6366F1] text-white',
    card: 'bg-[#E0E7FF]',
    label: 'Purple RDF Bin',
  },
  HAZARDOUS: {
    badge: 'bg-[#F43F5E] text-white',
    card: 'bg-[#FFE4E6]',
    label: 'Red Special / Inert Bin',
  },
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
    bin: 'Purple Non-Recyclable RDF Bin (Assessed)',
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
  const [query, setQuery] = useState('');
  const [activeResult, setActiveResult] = useState(SORTER_PRESETS[0]);
  const [scanning, setScanning] = useState(false);
  const [scanLabel, setScanLabel] = useState('Shampoo Bottle (Sample)');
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
    // Use filename hints or default to Shampoo Bottle / Chips Packet
    const nameHint = file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ');
    const matched = SORTER_PRESETS.find((p) =>
      p.keywords.some((kw) => nameHint.toLowerCase().includes(kw))
    );
    runSimulatedScan(matched ? matched.item : 'Chips Packet', url);
  };

  const theme = BIN_THEMES[activeResult.binKey] || BIN_THEMES.RDF;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left 7 Cols: Search Classifier + Result Card */}
      <div className="space-y-6 lg:col-span-7">
        <div className="pop-card bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-extrabold text-black">
                AI Waste Classifier &amp; Routing Guide
              </h2>
              <p className="text-xs font-semibold text-slate-600">
                Type any item or click a preset chip to check its exact bin and processing destination.
              </p>
            </div>
            <span className="rounded-full border-2 border-black bg-[#FDE047] px-3 py-1 text-xs font-extrabold text-black">
              10+ Instant Presets
            </span>
          </div>

          <form onSubmit={handleSearch} className="mt-4 flex gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-black" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any waste item (e.g., Chips Packet, Milk Carton, Charger)..."
                className="pop-input pl-10"
              />
            </div>
            <button type="submit" className="pop-btn bg-[#FB923C] px-5 py-2.5 text-sm">
              Classify
            </button>
          </form>

          {/* 10 Preset Chips */}
          <div className="mt-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              Quick-Tag Presets:
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {SORTER_PRESETS.map((preset) => {
                const isSelected = activeResult.item === preset.item;
                return (
                  <button
                    key={preset.item}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className={`rounded-xl border-2 border-black px-3 py-1.5 text-xs font-extrabold transition ${
                      isSelected
                        ? 'bg-[#FDE047] shadow-pop-sm'
                        : 'bg-[#ECFEFF] hover:bg-[#FEF9C3]'
                    }`}
                  >
                    {preset.item}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Animated Classification Result Card */}
        <motion.div
          key={activeResult.item}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className={`pop-card p-6 ${theme.card}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-black pb-4">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
                Classified Item
              </span>
              <h3 className="font-display text-2xl font-extrabold text-black">
                {activeResult.item}
              </h3>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border-2 border-black px-3.5 py-1.5 text-xs font-extrabold shadow-pop-sm ${theme.badge}`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {activeResult.bin}
            </span>
          </div>

          <div className="mt-4 space-y-3">
            <div className="rounded-xl border-2 border-black bg-white p-4">
              <div className="flex items-start gap-2.5">
                <Route className="mt-0.5 h-4 w-4 shrink-0 text-black" />
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                    Exact Processing Destination
                  </p>
                  <p className="mt-0.5 text-sm font-extrabold text-black">
                    {activeResult.destination}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border-2 border-black bg-white p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                  <Info className="h-3.5 w-3.5 text-black" />
                  Preparation Tip
                </div>
                <p className="mt-1.5 text-xs font-semibold leading-relaxed text-slate-800">
                  {activeResult.prepTip}
                </p>
              </div>

              <div className="rounded-xl border-2 border-black bg-[#FEF08A] p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-black">
                  <Clock className="h-3.5 w-3.5" />
                  Speed Impact
                </div>
                <p className="mt-1.5 text-xs font-bold leading-relaxed text-black">
                  {activeResult.speedImpact}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs font-bold text-slate-800">
              Maps to tracker category: <strong>{activeResult.category}</strong>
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
              className="pop-btn bg-[#FB923C] px-3.5 py-2 text-xs"
            >
              <Plus className="h-3.5 w-3.5" />
              Log 12 kg Batch to Tracker
            </button>
          </div>
        </motion.div>
      </div>

      {/* Right 5 Cols: Simulated AI Photo Scanner */}
      <div className="lg:col-span-5">
        <div className="pop-card flex h-full flex-col justify-between bg-[#FEF9C3] p-5 sm:p-6">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-black bg-[#67E8F9]">
                  <Camera className="h-4 w-4 text-black" />
                </span>
                <div>
                  <h3 className="font-display text-base font-extrabold text-black">
                    AI Photo Scanner
                  </h3>
                  <p className="text-[11px] font-bold text-slate-700">
                    Vision-assisted bin detection
                  </p>
                </div>
              </div>
              <span className="rounded-full border-2 border-black bg-white px-2.5 py-0.5 text-[11px] font-extrabold">
                1.5s Demo
              </span>
            </div>

            {/* Scanner Dropzone / Preview Frame */}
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
              className={`relative mt-5 flex h-64 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-black p-4 text-center transition ${
                dragActive ? 'bg-[#67E8F9]' : 'bg-white hover:bg-[#ECFEFF]'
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
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-black bg-[#BAE6FD] shadow-pop-sm">
                    {scanning ? (
                      <ScanLine className="h-8 w-8 animate-pulse text-black" />
                    ) : (
                      <UploadCloud className="h-8 w-8 text-black" />
                    )}
                  </div>
                  <p className="font-display mt-3 text-sm font-extrabold text-black">
                    {scanning
                      ? `Analyzing "${scanLabel}"...`
                      : 'Drop a waste photo or click to upload'}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-600">
                    Or run a live sample scan below for instant demo output
                  </p>
                </div>
              )}

              {/* Laser Scan Beam Animation Overlay */}
              {scanning && (
                <div className="pointer-events-none absolute inset-0 bg-cyan-400/15">
                  <div className="animate-scan-beam absolute left-0 right-0 h-1 bg-[#FB923C] shadow-[0_0_14px_3px_rgba(251,146,60,0.95)]" />
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border-2 border-black bg-[#FDE047] px-3 py-1 text-xs font-extrabold text-black">
                    Scanning material polymer...
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <button
              type="button"
              disabled={scanning}
              onClick={handleTrySampleScan}
              className="pop-btn w-full bg-[#22D3EE] px-4 py-3 text-sm"
            >
              <Sparkles className="h-4 w-4" />
              {scanning ? 'Scanning Item...' : 'Try Sample Scan (1.5s Vision AI)'}
            </button>
            <p className="text-center text-[11px] font-bold text-slate-700">
              Automatically updates the Classification Card on the left upon completion.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
