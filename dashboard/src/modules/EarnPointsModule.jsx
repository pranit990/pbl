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
import { INDIVIDUAL_EARN_ACTIONS as SEGREGATION_ACTIONS } from '../data/ecoStoreData';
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
    SEGREGATION_ACTIONS.find((a) => a.id === selectedActionId) || SEGREGATION_ACTIONS[0];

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
        <div className="pop-card flex items-center justify-between bg-[#FDE68A] p-5 md:col-span-5">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wide text-[#1E293B]">{t('store.walletLabel')}</p>
            <p className="font-display mt-1 text-3xl font-extrabold text-[#1E293B]">
              <AnimatedNumber value={ecoState.points} suffix=" pts" />
            </p>
            <button
              type="button"
              onClick={onGoToStore}
              className="pop-btn mt-3 bg-white px-3 py-1.5 text-xs font-extrabold text-[#1E293B] hover:bg-[#FDBA74]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              {t('store.tabStore')} →
            </button>
          </div>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#1E293B] bg-[#FDBA74] text-[#1E293B] shadow-[2px_2px_0px_#1E293B]">
            <Coins className="h-6 w-6" />
          </span>
        </div>

        <div className="pop-card p-5 md:col-span-7">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#1E293B]">
            <Award className="h-4 w-4 text-[#1E293B]" />
            <span>Eco-Points Rewards</span>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
            {SEGREGATION_ACTIONS.map((act) => (
              <div
                key={act.id}
                className="flex items-center justify-between rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] px-3 py-2 shadow-[2px_2px_0px_#1E293B]"
              >
                <span className="truncate pr-2 font-bold text-[#1E293B]">{t(act.labelKey)}</span>
                <span className="shrink-0 rounded-full border-2 border-[#1E293B] bg-[#FDE68A] px-2 py-0.5 text-[11px] font-extrabold text-[#1E293B]">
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
          <div className="border-b-2 border-[#1E293B]/15 pb-3">
            <h3 className="font-display text-lg font-extrabold text-[#1E293B]">{t('earn.title')}</h3>
            <p className="mt-0.5 text-xs font-medium text-[#1E293B]/80">{t('earn.subtitle')}</p>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-extrabold text-[#1E293B]">
                {t('earn.step1')}
              </label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {SEGREGATION_ACTIONS.map((act) => {
                  const active = selectedActionId === act.id;
                  return (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => setSelectedActionId(act.id)}
                      className={`rounded-xl border-2 border-[#1E293B] p-3 text-left transition ${
                        active
                          ? 'bg-[#FDE68A] text-[#1E293B] shadow-[3px_3px_0px_#1E293B]'
                          : 'bg-white text-[#1E293B] hover:bg-[#E0F7FA]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-bold leading-snug text-[#1E293B]">
                          {t(act.labelKey)}
                        </span>
                        <span className="shrink-0 rounded-full border-2 border-[#1E293B] bg-white px-2 py-0.5 text-[11px] font-extrabold text-[#1E293B]">
                          +{act.points}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
              {selectedAction?.autoPublishReward && onGoToPublishCraft && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[#1E293B] bg-[#C2ECEF] px-3.5 py-2.5 text-xs shadow-[2px_2px_0px_#1E293B]">
                  <span className="font-bold text-[#1E293B]">
                    Tip: Publishing a craft in the Eco-Store awards <strong>+40 Eco-Points</strong> automatically!
                  </span>
                  <button
                    type="button"
                    onClick={onGoToPublishCraft}
                    className="pop-btn bg-[#FDBA74] px-3 py-1.5 text-xs font-extrabold text-[#1E293B]"
                  >
                    {t('earn.publishCta')}
                  </button>
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="household-weight-input"
                className="mb-1.5 block text-xs font-extrabold text-[#1E293B]"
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
                className="pop-input font-display font-extrabold"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label className="text-xs font-extrabold text-[#1E293B]">{t('earn.step3')}</label>
                <button
                  type="button"
                  onClick={handleUseSamplePhoto}
                  className="rounded-lg border-2 border-[#1E293B] bg-[#C2ECEF] px-2.5 py-0.5 text-xs font-extrabold text-[#1E293B] hover:bg-[#FEF08A]"
                >
                  {t('earn.samplePhoto')}
                </button>
              </div>

              <div
                onClick={() => !verifying && fileInputRef.current?.click()}
                className="relative flex min-h-[168px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#1E293B] bg-[#E0F7FA] p-4 text-center transition hover:bg-[#FEF9C3]"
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
                      className="h-32 w-auto rounded-xl border-2 border-[#1E293B] object-cover"
                    />
                    <span className="mt-2 text-xs font-bold text-[#1E293B]">
                      {fileName || 'Photo ready'}
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#1E293B] bg-[#FDE68A] text-[#1E293B] shadow-[2px_2px_0px_#1E293B]">
                      <UploadCloud className="h-5 w-5" />
                    </span>
                    <p className="mt-2.5 text-sm font-extrabold text-[#1E293B]">
                      {t('earn.uploadClick')}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#1E293B]/75">JPG, PNG, WebP</p>
                  </div>
                )}

                {verifying && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/95 p-4 text-[#1E293B] backdrop-blur-sm">
                    <div className="animate-scan-beam absolute left-0 right-0 h-1.5 bg-[#FB923C]" />
                    <ScanLine className="h-8 w-8 animate-pulse text-[#1E293B]" />
                    <p className="font-display mt-2 text-sm font-extrabold">{t('earn.verifying')}</p>
                  </div>
                )}
              </div>
            </div>

            {errorMsg && (
              <div className="rounded-xl border-2 border-[#1E293B] bg-[#FFE4E6] px-3.5 py-2.5 text-xs font-bold text-[#1E293B]">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={verifying}
              className="pop-btn w-full bg-[#FDBA74] px-4 py-3 text-sm font-extrabold text-[#1E293B] hover:bg-[#F59E6C]"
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
          <div className="flex items-center justify-between border-b-2 border-[#1E293B]/15 pb-3">
            <h3 className="font-display text-base font-extrabold text-[#1E293B]">
              {t('earn.feedTitle')} ({ecoState.submissions.length})
            </h3>
            <span className="rounded-full border-2 border-[#1E293B] bg-[#C2ECEF] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1E293B]">
              Live
            </span>
          </div>

          <div className="mt-4 max-h-[460px] space-y-3 overflow-y-auto pr-1">
            {ecoState.submissions.map((sub) => (
              <motion.div
                key={sub.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-3 rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] p-3 shadow-[2px_2px_0px_#1E293B]"
              >
                <img
                  src={sub.thumbnail}
                  alt={sub.actionType}
                  className="h-16 w-20 shrink-0 rounded-lg border-2 border-[#1E293B] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#1E293B] bg-[#C2ECEF] px-2 py-0.5 text-[10px] font-extrabold text-[#1E293B]">
                      <CheckCircle2 className="h-3 w-3" />
                      {t('earn.verified')}
                    </span>
                    <span className="text-[11px] font-bold text-[#1E293B]/75">{sub.date}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs font-extrabold text-[#1E293B]">
                    {sub.actionType}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#1E293B]/75">{sub.weightKg} kg</span>
                    <span className="inline-flex items-center gap-1 rounded-md border-2 border-[#1E293B] bg-[#FDE68A] px-2 py-0.5 text-[11px] font-extrabold text-[#1E293B]">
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
