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
import { useLanguage } from '../i18n/LanguageContext';
import { fileToThumbnailDataUrl } from '../utils/ecoPointsStorage';

function generateSamplePhotoDataUrl(actionId) {
  const isFourWay = actionId === 'four-way';
  const label =
    actionId === 'compost-pit'
      ? 'Vegetable Peel Compost Pit'
      : actionId === 'ditch-sachets'
      ? 'Refillable Bottle & Solid Bar'
      : actionId === 'art-craft'
      ? 'Upcycled Craft Proof'
      : isFourWay
      ? '4-Way Home Segregation'
      : '2-Way Wet & Dry Bins';

  const safeLabel = label.replace(/&/g, '&amp;').replace(/</g, '&lt;');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" fill="#F8FAFC"/><rect x="18" y="34" width="60" height="114" rx="10" fill="#22C55E"/><text x="48" y="95" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#FFF">WET</text><rect x="92" y="34" width="60" height="114" rx="10" fill="#38BDF8"/><text x="122" y="95" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#0F172A">DRY</text><rect x="166" y="34" width="60" height="114" rx="10" fill="${
    isFourWay ? '#FACC15' : '#06B6D4'
  }"/><text x="196" y="95" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#0F172A">${
    isFourWay ? 'SANITARY' : 'REFILL'
  }</text><rect x="240" y="34" width="60" height="114" rx="10" fill="${
    isFourWay ? '#EF4444' : '#F97316'
  }"/><text x="270" y="95" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#FFF">${
    isFourWay ? 'HAZARD' : 'CRAFT'
  }</text><text x="160" y="178" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#0F172A">${safeLabel}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export default function EarnPointsModule({
  ecoState,
  onSubmitSegregationPhoto,
  onGoToStore,
  onGoToPublishCraft,
}) {
  const { t } = useLanguage();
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
      setErrorMsg('Could not read the selected image.');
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
      setErrorMsg('Please enter a weight between 0.5 kg and 5 kg.');
      return;
    }
    if (!previewUrl) {
      setErrorMsg('Please upload a photo or use the sample photo.');
      return;
    }

    setErrorMsg('');
    setVerifying(true);

    setTimeout(() => {
      onSubmitSegregationPhoto({
        actionType: t(selectedAction.labelKey),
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
      {/* Top Row: Wallet + Rules */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
        <div className="pop-card flex items-center justify-between border-2 border-[#86EFAC] bg-[#F0FDF4] p-5 md:col-span-5">
          <div>
            <p className="text-xs font-semibold text-[#15803D]">{t('store.walletLabel')}</p>
            <p className="font-display mt-1 text-3xl font-bold text-[#0F172A]">
              <AnimatedNumber value={ecoState.points} suffix=" pts" />
            </p>
            <button
              type="button"
              onClick={onGoToStore}
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#F97316] hover:underline"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              {t('store.tabStore')} →
            </button>
          </div>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#22C55E] text-white">
            <Coins className="h-6 w-6" />
          </span>
        </div>

        <div className="pop-card p-5 md:col-span-7">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
            <Award className="h-4 w-4 text-[#FACC15]" />
            <span>Eco-Points Rewards</span>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
            {SEGREGATION_ACTIONS.map((act) => (
              <div
                key={act.id}
                className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2"
              >
                <span className="truncate pr-2 font-medium text-[#0F172A]">{t(act.labelKey)}</span>
                <span className="shrink-0 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-bold text-[#15803D]">
                  +{act.points}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upload Form + Community Feed */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form onSubmit={handleSubmit} className="pop-card p-6 lg:col-span-7">
          <div className="border-b border-[#E2E8F0] pb-3">
            <h3 className="font-display text-lg font-bold text-[#0F172A]">{t('earn.title')}</h3>
            <p className="mt-0.5 text-xs text-[#475569]">{t('earn.subtitle')}</p>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                {t('earn.step1')}
              </label>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {SEGREGATION_ACTIONS.map((act) => {
                  const active = selectedActionId === act.id;
                  return (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => setSelectedActionId(act.id)}
                      className={`rounded-xl border p-3 text-left transition ${
                        active
                          ? 'border-[#22C55E] bg-[#F0FDF4] text-[#15803D]'
                          : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#22C55E]/50 hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-semibold leading-snug text-[#0F172A]">
                          {t(act.labelKey)}
                        </span>
                        <span className="shrink-0 rounded-full bg-[#FEF9C3] px-2 py-0.5 text-[11px] font-bold text-[#0F172A] border border-[#FACC15]">
                          +{act.points}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
              {selectedAction?.autoPublishReward && onGoToPublishCraft && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#FACC15] bg-[#FEFCE8] px-3.5 py-2.5 text-xs">
                  <span className="font-medium text-[#0F172A]">
                    Tip: Publishing a craft in the Eco-Store awards <strong>+40 Eco-Points</strong> automatically!
                  </span>
                  <button
                    type="button"
                    onClick={onGoToPublishCraft}
                    className="rounded-lg bg-[#F97316] px-3 py-1.5 font-semibold text-white transition hover:bg-[#EA580C]"
                  >
                    {t('earn.publishCta')}
                  </button>
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="household-weight-input"
                className="mb-1.5 block text-xs font-semibold text-[#0F172A]"
              >
                {t('earn.step2')}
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
                className="pop-input font-display font-bold"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label className="text-xs font-semibold text-[#0F172A]">{t('earn.step3')}</label>
                <button
                  type="button"
                  onClick={handleUseSamplePhoto}
                  className="text-xs font-semibold text-[#0284C7] hover:underline"
                >
                  {t('earn.samplePhoto')}
                </button>
              </div>

              <div
                onClick={() => !verifying && fileInputRef.current?.click()}
                className="relative flex min-h-[168px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[#22C55E] bg-[#F8FAFC] p-4 text-center transition hover:bg-[#F0FDF4]"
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
                      className="h-32 w-auto rounded-xl border border-[#E2E8F0] object-cover"
                    />
                    <span className="mt-2 text-xs font-medium text-[#0F172A]">
                      {fileName || 'Photo ready'}
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#86EFAC] bg-[#DCFCE7] text-[#15803D]">
                      <UploadCloud className="h-5 w-5" />
                    </span>
                    <p className="mt-2.5 text-sm font-semibold text-[#0F172A]">
                      {t('earn.uploadClick')}
                    </p>
                    <p className="mt-0.5 text-xs text-[#475569]">JPG, PNG, WebP</p>
                  </div>
                )}

                {verifying && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/90 p-4 text-[#0F172A] backdrop-blur-sm">
                    <div className="animate-scan-beam absolute left-0 right-0 h-1 bg-[#06B6D4] shadow-[0_0_12px_2px_rgba(6,182,212,0.75)]" />
                    <ScanLine className="h-8 w-8 animate-pulse text-[#0E7490]" />
                    <p className="font-display mt-2 text-sm font-bold">{t('earn.verifying')}</p>
                  </div>
                )}
              </div>
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-xs font-semibold text-[#0E7490]">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={verifying}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#06B6D4] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0891B2] disabled:opacity-50"
            >
              <Camera className="h-4 w-4" />
              {verifying
                ? t('earn.verifying')
                : `${t('earn.submitBtn')} (+${selectedAction.points} pts)`}
            </button>
          </div>
        </form>

        {/* Right 5 Cols: Verified Community Feed */}
        <div className="pop-card p-6 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
            <h3 className="font-display text-base font-bold text-[#0F172A]">
              {t('earn.feedTitle')} ({ecoState.submissions.length})
            </h3>
            <span className="rounded-full bg-[#ECFEFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0E7490]">
              Live
            </span>
          </div>

          <div className="mt-4 max-h-[460px] space-y-3 overflow-y-auto pr-1">
            {ecoState.submissions.map((sub) => (
              <motion.div
                key={sub.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"
              >
                <img
                  src={sub.thumbnail}
                  alt={sub.actionType}
                  className="h-16 w-20 shrink-0 rounded-lg border border-[#E2E8F0] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#0E7490] border border-[#E2E8F0]">
                      <CheckCircle2 className="h-3 w-3" />
                      {t('earn.verified')}
                    </span>
                    <span className="text-[11px] text-[#475569]">{sub.date}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs font-semibold text-[#0F172A]">
                    {sub.actionType}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between text-xs">
                    <span className="text-[#475569]">{sub.weightKg} kg</span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-[#0E7490] border border-[#E2E8F0]">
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
