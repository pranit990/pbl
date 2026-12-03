import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Camera,
  CheckCircle2,
  Coins,
  ScanLine,
  ShoppingBag,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import AnimatedNumber from '../components/AnimatedNumber';
import { SEGREGATION_ACTIONS } from '../data/ecoStoreData';
import { fileToThumbnailDataUrl } from '../utils/ecoPointsStorage';

function generateSamplePhotoDataUrl(actionId) {
  const isFourWay = actionId === 'four-way';
  const label =
    actionId === 'composting'
      ? 'Balcony Compost Pot'
      : actionId === 'zero-waste-switch'
      ? 'Shampoo Bar & Cloth Bag'
      : isFourWay
      ? '4-Way Home Segregation'
      : '2-Way Wet & Dry Bins';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" fill="#ECFEFF"/><rect x="18" y="34" width="60" height="114" rx="8" fill="#10B981" stroke="#000" stroke-width="3"/><text x="48" y="95" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#FFF">WET</text><rect x="92" y="34" width="60" height="114" rx="8" fill="#3B82F6" stroke="#000" stroke-width="3"/><text x="122" y="95" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#FFF">DRY</text><rect x="166" y="34" width="60" height="114" rx="8" fill="${
    isFourWay ? '#FDE047' : '#E2E8F0'
  }" stroke="#000" stroke-width="3"/><text x="196" y="95" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#000">${
    isFourWay ? 'SANITARY' : 'KABADI'
  }</text><rect x="240" y="34" width="60" height="114" rx="8" fill="${
    isFourWay ? '#F43F5E' : '#FEF9C3'
  }" stroke="#000" stroke-width="3"/><text x="270" y="95" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="${
    isFourWay ? '#FFF' : '#000'
  }">${isFourWay ? 'HAZARD' : 'COMPOST'}</text><text x="160" y="178" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#000">${label}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export default function EarnPointsModule({
  ecoState,
  onSubmitSegregationPhoto,
  onGoToStore,
}) {
  const [selectedActionId, setSelectedActionId] = useState('four-way');
  const [weightKg, setWeightKg] = useState('2.5');
  const [previewUrl, setPreviewUrl] = useState(null);
  const [fileName, setFileName] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef(null);

  const selectedAction =
    SEGREGATION_ACTIONS.find((a) => a.id === selectedActionId) || SEGREGATION_ACTIONS[1];

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');
    setFileName(file.name);
    try {
      const compressed = await fileToThumbnailDataUrl(file);
      setPreviewUrl(compressed);
    } catch {
      setErrorMsg('Could not read the selected image. Please try another file.');
    }
  };

  const handleUseSamplePhoto = () => {
    setErrorMsg('');
    setFileName('home-4way-bins.jpg');
    setPreviewUrl(generateSamplePhotoDataUrl(selectedActionId));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericWeight = parseFloat(weightKg);
    if (Number.isNaN(numericWeight) || numericWeight < 0.5 || numericWeight > 5) {
      setErrorMsg('Please enter a realistic household weight between 0.5 kg and 5 kg.');
      return;
    }
    if (!previewUrl) {
      setErrorMsg('Please upload a photo of your home waste setup (or click Use Sample Photo).');
      return;
    }

    setErrorMsg('');
    setVerifying(true);

    setTimeout(() => {
      onSubmitSegregationPhoto({
        actionType: selectedAction.label,
        pointsEarned: selectedAction.points,
        weightKg: numericWeight,
        thumbnail: previewUrl,
      });
      setVerifying(false);
      setPreviewUrl(null);
      setFileName('');
      if (fileInputRef.current) fileInputRef.current.value = '';
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Top Row: Wallet + Points Rules */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <div className="pop-card flex items-center justify-between bg-[#FEF08A] p-5 md:col-span-5">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-800">
              Your Eco-Points Wallet
            </p>
            <p className="font-display mt-1 text-3xl font-extrabold text-black">
              <AnimatedNumber value={ecoState.points} suffix=" pts" />
            </p>
            <button
              type="button"
              onClick={onGoToStore}
              className="mt-2 inline-flex items-center gap-1 text-xs font-extrabold text-black underline"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Redeem in Eco-Store →
            </button>
          </div>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-black bg-white shadow-pop-sm">
            <Coins className="h-6 w-6 text-black" />
          </span>
        </div>

        <div className="pop-card bg-white p-5 md:col-span-7">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-black" />
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
              Realistic Household Eco-Points Rewards
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-1 gap-2 text-xs font-bold sm:grid-cols-2">
            {SEGREGATION_ACTIONS.map((act) => (
              <div
                key={act.id}
                className="flex items-center justify-between rounded-lg border border-black/20 bg-[#F8FAFC] px-2.5 py-1.5"
              >
                <span className="truncate pr-2 text-black">{act.shortLabel}</span>
                <span className="shrink-0 rounded border border-black bg-[#FEF08A] px-1.5 py-0.5 text-[11px] font-extrabold text-black">
                  +{act.points} pts
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid: Upload Form + Verified Community Feed */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left 7 Cols: Submission Form */}
        <form onSubmit={handleSubmit} className="pop-card bg-white p-5 sm:p-6 lg:col-span-7">
          <div className="border-b-2 border-black pb-3">
            <h3 className="font-display text-lg font-extrabold text-black">
              Home 4-Way Segregation &amp; Habit Photo Proof
            </h3>
            <p className="text-xs font-semibold text-slate-600">
              Upload photo proof of separated bins, balcony composting, or zero-waste switches (0.5–5 kg).
            </p>
          </div>

          <div className="mt-4 space-y-4">
            {/* Action Type Selection */}
            <div>
              <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-black">
                1. Select Action Type
              </label>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {SEGREGATION_ACTIONS.map((act) => {
                  const active = selectedActionId === act.id;
                  return (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => setSelectedActionId(act.id)}
                      className={`rounded-xl border-2 border-black p-3 text-left transition ${
                        active ? 'bg-[#FDE047] shadow-pop-sm' : 'bg-[#F8FAFC] hover:bg-[#ECFEFF]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-extrabold leading-snug text-black">
                          {act.label}
                        </span>
                        <span className="shrink-0 rounded-full border border-black bg-white px-2 py-0.5 text-[11px] font-extrabold">
                          +{act.points}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Household Weight */}
            <div>
              <label
                htmlFor="household-weight-input"
                className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-black"
              >
                2. Household Weight (0.5 kg to 5 kg)
              </label>
              <input
                id="household-weight-input"
                type="number"
                min="0.5"
                max="5"
                step="0.1"
                required
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="pop-input font-display font-extrabold"
              />
            </div>

            {/* Photo Upload */}
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label className="text-xs font-extrabold uppercase tracking-wider text-black">
                  3. Upload Photo Proof
                </label>
                <button
                  type="button"
                  onClick={handleUseSamplePhoto}
                  className="text-xs font-extrabold text-[#0E7490] underline hover:text-black"
                >
                  Use Sample Photo (Demo)
                </button>
              </div>

              <div
                onClick={() => !verifying && fileInputRef.current?.click()}
                className="relative flex min-h-[172px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-black bg-[#ECFEFF] p-4 text-center transition hover:bg-[#CFFAFE]"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {previewUrl ? (
                  <div className="flex flex-col items-center">
                    <img
                      src={previewUrl}
                      alt="Uploaded waste habit proof"
                      className="h-32 w-auto rounded-xl border-2 border-black object-cover shadow-pop-sm"
                    />
                    <span className="mt-2 text-xs font-bold text-black">
                      {fileName || 'Photo ready'} (click to replace)
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-black bg-white shadow-pop-sm">
                      <UploadCloud className="h-6 w-6 text-black" />
                    </span>
                    <p className="mt-2.5 text-sm font-extrabold text-black">
                      Click to choose a photo from your device
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-slate-600">
                      Accepts JPG, PNG, or WebP showing separated bins or zero-waste switch
                    </p>
                  </div>
                )}

                {verifying && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/75 p-4 text-white backdrop-blur-sm">
                    <div className="animate-scan-beam absolute left-0 right-0 h-1 bg-[#22D3EE] shadow-[0_0_16px_4px_rgba(34,211,238,0.9)]" />
                    <ScanLine className="h-8 w-8 animate-pulse text-[#FDE047]" />
                    <p className="font-display mt-2 text-sm font-extrabold">
                      Verifying photo submission...
                    </p>
                    <p className="mt-0.5 text-xs text-slate-200">
                      Checking source separation &amp; cleanliness
                    </p>
                  </div>
                )}
              </div>
            </div>

            {errorMsg && (
              <div className="rounded-xl border-2 border-black bg-[#FFE4E6] px-3.5 py-2.5 text-xs font-extrabold text-[#9F1239]">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={verifying}
              className="pop-btn w-full bg-[#FB923C] px-4 py-3 text-sm"
            >
              <Camera className="h-4 w-4" />
              {verifying
                ? 'Verifying Proof...'
                : `Submit for Verification (+${selectedAction.points} Eco-Points)`}
            </button>
          </div>
        </form>

        {/* Right 5 Cols: Verified Community Feed */}
        <div className="pop-card bg-[#F0FDFA] p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center justify-between border-b-2 border-black pb-3">
            <h3 className="font-display text-base font-extrabold text-black">
              Verified Community Feed ({ecoState.submissions.length})
            </h3>
            <span className="rounded-full border border-black bg-[#D1FAE5] px-2.5 py-0.5 text-[11px] font-extrabold text-[#065F46]">
              Live Feed
            </span>
          </div>

          <div className="mt-4 max-h-[480px] space-y-3 overflow-y-auto pr-1">
            {ecoState.submissions.map((sub) => (
              <motion.div
                key={sub.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-3 rounded-xl border-2 border-black bg-white p-3 shadow-pop-sm"
              >
                <img
                  src={sub.thumbnail}
                  alt={sub.actionType}
                  className="h-16 w-20 shrink-0 rounded-lg border border-black object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-black bg-[#D1FAE5] px-2 py-0.5 text-[10px] font-extrabold text-[#065F46]">
                      <CheckCircle2 className="h-3 w-3" />
                      {sub.status}
                    </span>
                    <span className="text-[11px] font-bold text-slate-600">{sub.date}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs font-extrabold leading-snug text-black">
                    {sub.actionType}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700">{sub.weightKg} kg</span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-black bg-[#FEF08A] px-2 py-0.5 text-[11px] font-extrabold text-black">
                      <Sparkles className="h-3 w-3" />+{sub.pointsEarned} pts
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
