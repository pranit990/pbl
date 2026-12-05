import { useState } from 'react';
import { CheckCircle2, Hammer, ImagePlus, PackageCheck, Sparkles, Store, UploadCloud } from 'lucide-react';
import {
  ECO_CRAFT_FALLBACK_PHOTO,
  PUBLISH_CATEGORY_OPTIONS,
} from '../data/ecoStoreData';
import { fileToThumbnailDataUrl } from '../utils/ecoPointsStorage';
import { useLanguage } from '../i18n/LanguageContext';

export default function CraftStudioModule({
  mode = 'individual',
  ecoState,
  onPublishCraft,
  onNavigate,
  onToast,
}) {
  const { t } = useLanguage();
  const isNgo = mode === 'ngo';

  const [itemName, setItemName] = useState('');
  const [category, setCategory] = useState(PUBLISH_CATEGORY_OPTIONS[0]);
  const [uses, setUses] = useState('');
  const [priceInr, setPriceInr] = useState('140');
  const [pointsCost, setPointsCost] = useState('150');
  const [partnerName, setPartnerName] = useState(isNgo ? 'ReThread Artisans NGO' : 'Resident Upcycler');
  const [photoDataUrl, setPhotoDataUrl] = useState('');
  const [fileName, setFileName] = useState('');
  const [isBusy, setIsBusy] = useState(false);

  const publishedProducts = Array.isArray(ecoState?.publishedProducts)
    ? ecoState.publishedProducts
    : [];
  const orders = Array.isArray(ecoState?.orders) ? ecoState.orders : [];

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setIsBusy(true);
    try {
      const thumb = await fileToThumbnailDataUrl(file);
      setPhotoDataUrl(thumb);
    } finally {
      setIsBusy(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = itemName.trim();
    if (!cleanName) {
      onToast?.(t('dash.craftMissingName'), 'error');
      return;
    }

    const numericPrice = Math.max(40, Math.min(2500, Number(priceInr) || 140));
    const numericPoints = Math.max(40, Math.min(3000, Number(pointsCost) || Math.round(numericPrice * 1.1)));

    const newItem = {
      id: `craft-${Date.now()}`,
      name: cleanName,
      category,
      points: numericPoints,
      priceInr: numericPrice,
      uses: uses.trim() || 'Handmade upcycled eco-utility creation built from clean segregated materials.',
      partner: partnerName.trim() || (isNgo ? 'Partner NGO Collective' : 'Verified Cyclie Creator'),
      isEcoEssential: numericPrice < 200 && category === 'Eco-Friendly Bars & Care',
      isUserPublished: true,
      publishedByRole: isNgo ? 'ngo' : 'individual',
      imageUrl: photoDataUrl || ECO_CRAFT_FALLBACK_PHOTO,
      thumbnail: photoDataUrl || ECO_CRAFT_FALLBACK_PHOTO,
    };

    onPublishCraft?.(newItem, { awardBonusPoints: isNgo ? 0 : 40 });
    setItemName('');
    setUses('');
    setPhotoDataUrl('');
    setFileName('');
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <section className="rounded-[22px] border-2 border-[#1E293B] bg-gradient-to-r from-[#FFFFFF] via-[#FDE68A]/45 to-[#E6F9FA] p-6 sm:p-8 shadow-[4px_4px_0px_#1E293B]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1E293B] bg-[#FDE68A] px-3 py-1 text-xs font-extrabold text-[#1E293B]">
              <Hammer className="h-3.5 w-3.5" />
              {isNgo ? t('dash.ngoCraftBadge') : t('dash.indCraftBadge')}
            </span>
            <h2 className="text-2xl font-extrabold text-[#1E293B]">
              {isNgo ? t('dash.ngoCraftTitle') : t('dash.indCraftTitle')}
            </h2>
            <p className="text-sm font-medium text-[#334155]">
              {isNgo ? t('dash.ngoCraftSub') : t('dash.indCraftSub')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('ecostore')}
            className="shrink-0 inline-flex items-center gap-2 rounded-xl border-2 border-[#1E293B] bg-white px-4 py-2.5 text-xs font-extrabold text-[#1E293B] shadow-[3px_3px_0px_#1E293B] hover:bg-[#C2ECEF]"
          >
            <Store className="h-4 w-4" />
            {t('dash.viewInEcoStore')}
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Publish Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-[20px] border-2 border-[#1E293B] bg-white p-6 sm:p-8 shadow-[4px_4px_0px_#1E293B] space-y-5"
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-extrabold text-[#1E293B]">
              {isNgo ? t('dash.ngoFormHeading') : t('dash.indFormHeading')}
            </h3>
            {!isNgo && (
              <span className="rounded-full border-2 border-[#1E293B] bg-[#DCFCE7] px-3 py-1 text-xs font-extrabold text-[#15803D]">
                +40 Eco-Points
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-[#334155] mb-1.5">
                {t('earn.itemNameLabel')}
              </label>
              <input
                type="text"
                required
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                placeholder={isNgo ? 'Jute & Denim Study Organizer' : 'Painted Tin-Can Herb Pot'}
                className="w-full rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold text-[#1E293B]"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-[#334155] mb-1.5">
                {t('earn.itemCatLabel')}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold text-[#1E293B]"
              >
                {PUBLISH_CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-[#334155] mb-1.5">
                {t('earn.priceInrLabel')} (₹)
              </label>
              <input
                type="number"
                min="40"
                max="2500"
                value={priceInr}
                onChange={(e) => setPriceInr(e.target.value)}
                className="w-full rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold text-[#1E293B]"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-[#334155] mb-1.5">
                {t('dash.ecoPointsCostLabel')}
              </label>
              <input
                type="number"
                min="40"
                max="3000"
                value={pointsCost}
                onChange={(e) => setPointsCost(e.target.value)}
                className="w-full rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold text-[#1E293B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wide text-[#334155] mb-1.5">
              {isNgo ? t('dash.ngoMakerName') : t('dash.indCreatorName')}
            </label>
            <input
              type="text"
              value={partnerName}
              onChange={(e) => setPartnerName(e.target.value)}
              className="w-full rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold text-[#1E293B]"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wide text-[#334155] mb-1.5">
              {t('earn.howUsedLabel')}
            </label>
            <textarea
              rows={2}
              value={uses}
              onChange={(e) => setUses(e.target.value)}
              placeholder={t('dash.craftUsePlaceholder')}
              className="w-full rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold text-[#1E293B]"
            />
          </div>

          {/* Photo Picker */}
          <div className="rounded-xl border-2 border-dashed border-[#1E293B] bg-[#E6F9FA] p-4">
            <label className="flex cursor-pointer flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#1E293B] bg-white">
                  <ImagePlus className="h-5 w-5 text-[#1E293B]" />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-[#1E293B]">
                    {fileName || t('dash.uploadProductPhoto')}
                  </p>
                  <p className="text-xs font-medium text-[#475569]">
                    {t('dash.photoOptionalHint')}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#1E293B] bg-white px-3 py-1.5 text-xs font-extrabold text-[#1E293B]">
                <UploadCloud className="h-3.5 w-3.5" />
                {t('dash.choosePhoto')}
              </span>
              <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
            </label>
          </div>

          <button
            type="submit"
            disabled={isBusy}
            className="w-full rounded-xl border-2 border-[#1E293B] bg-[#FDBA74] px-6 py-3.5 text-sm font-extrabold text-[#1E293B] shadow-[4px_4px_0px_#1E293B] hover:bg-[#FB923C] disabled:opacity-60"
          >
            {isNgo ? t('dash.ngoPublishSubmit') : t('dash.indPublishSubmit')}
          </button>
        </form>

        {/* Right: Live Published Listings & Orders */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-[20px] border-2 border-[#1E293B] bg-white p-6 shadow-[4px_4px_0px_#1E293B]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-extrabold text-[#1E293B]">
                {isNgo ? t('dash.ngoActiveListings') : t('dash.indMyListings')}
              </h3>
              <span className="rounded-full border-2 border-[#1E293B] bg-[#FDE68A] px-2.5 py-0.5 text-xs font-extrabold">
                {publishedProducts.length}
              </span>
            </div>

            {publishedProducts.length === 0 ? (
              <div className="rounded-xl border-2 border-dashed border-[#94A3B8] bg-[#F8FAFC] p-5 text-center">
                <Sparkles className="mx-auto h-6 w-6 text-[#0E7490] mb-2" />
                <p className="text-xs font-bold text-[#475569]">
                  {t('dash.noPublishedYet')}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {publishedProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="flex items-center gap-3 rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] p-3"
                  >
                    <img
                      src={prod.imageUrl || ECO_CRAFT_FALLBACK_PHOTO}
                      alt={prod.name}
                      className="h-14 w-16 shrink-0 rounded-lg border border-[#1E293B] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-extrabold text-[#1E293B]">{prod.name}</p>
                      <p className="text-xs font-bold text-[#475569]">
                        {prod.category} · ₹{prod.priceInr} · {prod.points} pts
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#1E293B] bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-extrabold text-[#15803D]">
                      <CheckCircle2 className="h-3 w-3" />
                      {t('dash.liveBadge')}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {isNgo && (
            <div className="rounded-[20px] border-2 border-[#1E293B] bg-[#E6F9FA] p-6 shadow-[4px_4px_0px_#1E293B]">
              <div className="flex items-center gap-2 mb-3">
                <PackageCheck className="h-5 w-5 text-[#1E293B]" />
                <h3 className="text-base font-extrabold text-[#1E293B]">
                  {t('dash.ngoIncomingOrders')}
                </h3>
              </div>
              <div className="space-y-2.5">
                {orders.length === 0 ? (
                  <>
                    <div className="rounded-xl border-2 border-[#1E293B] bg-white p-3 text-xs font-bold text-[#1E293B] flex items-center justify-between">
                      <span>Indirapuram RWA · 4× Bottle Planters</span>
                      <span className="rounded-full border border-[#1E293B] bg-[#FDE68A] px-2 py-0.5">Ready for Dispatch</span>
                    </div>
                    <div className="rounded-xl border-2 border-[#1E293B] bg-white p-3 text-xs font-bold text-[#1E293B] flex items-center justify-between">
                      <span>Sector 18 Book Club · 10× Tote Bags</span>
                      <span className="rounded-full border border-[#1E293B] bg-[#DCFCE7] px-2 py-0.5">Delivered</span>
                    </div>
                  </>
                ) : (
                  orders.slice(0, 4).map((ord) => (
                    <div
                      key={ord.id}
                      className="rounded-xl border-2 border-[#1E293B] bg-white p-3 text-xs font-bold text-[#1E293B] flex items-center justify-between gap-2"
                    >
                      <span className="truncate">{ord.itemName}</span>
                      <span className="shrink-0 rounded-full border border-[#1E293B] bg-[#FDE68A] px-2 py-0.5">
                        {ord.status || 'Confirmed'}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
