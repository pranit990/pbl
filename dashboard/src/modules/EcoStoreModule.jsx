import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Coins,
  LampDesk,
  Layers,
  Leaf,
  Package,
  Plus,
  ShoppingBag,
  Sparkles,
  UploadCloud,
  X,
} from 'lucide-react';
import AnimatedNumber from '../components/AnimatedNumber';
import { ECO_STORE_PRODUCTS } from '../data/ecoStoreData';
import { useLanguage } from '../i18n/LanguageContext';
import { fileToThumbnailDataUrl } from '../utils/ecoPointsStorage';

function generateSampleCraftPhoto(title) {
  const safe = (title || 'Upcycled Craft').slice(0, 26);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180" viewBox="0 0 320 180"><rect width="320" height="180" fill="#FFF7ED"/><rect x="20" y="20" width="280" height="110" rx="14" fill="#FEF9C3" stroke="#F97316" stroke-width="3"/><circle cx="105" cy="75" r="28" fill="#22C55E"/><rect x="155" y="47" width="80" height="56" rx="10" fill="#38BDF8"/><text x="160" y="156" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle" fill="#0F172A">${safe}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const PRODUCT_ICONS = {
  sparkles: Sparkles,
  leaf: Leaf,
  'shopping-bag': ShoppingBag,
  'lamp-desk': LampDesk,
  layers: Layers,
  'book-open': BookOpen,
};

export default function EcoStoreModule({
  ecoState,
  onRedeemProduct,
  onPublishProduct,
  onGoToEarnPoints,
}) {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [shortfallAlert, setShortfallAlert] = useState(null);
  const [publishOpen, setPublishOpen] = useState(false);

  const [craftTitle, setCraftTitle] = useState('');
  const [craftCategory, setCraftCategory] = useState('Home Decor');
  const [craftPartner, setCraftPartner] = useState('');
  const [craftImpact, setCraftImpact] = useState('');
  const [craftPoints, setCraftPoints] = useState('200');
  const [craftPriceInr, setCraftPriceInr] = useState('160');
  const [craftPhoto, setCraftPhoto] = useState(null);
  const [craftPhotoName, setCraftPhotoName] = useState('');
  const [craftError, setCraftError] = useState('');
  const craftFileRef = useRef(null);

  const categoryTabs = [
    { id: 'All', label: t('store.catAll') },
    { id: 'Home Decor', label: t('store.catDecor') },
    { id: 'Plastic-Free Switch', label: t('store.catPlasticFree') },
    { id: 'Bags & Utility', label: t('store.catBags') },
    { id: 'Stationery', label: t('store.catStationery') },
  ];

  const allProducts = [...(ecoState.publishedProducts || []), ...ECO_STORE_PRODUCTS];

  const filteredProducts =
    selectedCategory === 'All'
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory);

  const handleRedeem = (product) => {
    const productName = product.nameKey ? t(product.nameKey) : product.name;
    if (ecoState.points < product.points) {
      const needed = product.points - ecoState.points;
      setShortfallAlert({ productName, needed });
      return;
    }
    setShortfallAlert(null);
    onRedeemProduct({ ...product, name: productName });
  };

  const handleCraftPhotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCraftError('');
    setCraftPhotoName(file.name);
    try {
      const compressed = await fileToThumbnailDataUrl(file);
      setCraftPhoto(compressed);
    } catch {
      setCraftError('Could not read the selected photo.');
    }
  };

  const handleSubmitPublish = (e) => {
    e.preventDefault();
    const name = craftTitle.trim();
    const partner = craftPartner.trim() || 'Community Creator';
    const impact = craftImpact.trim() || 'Handcrafted from clean household recyclables';
    const points = Math.max(25, Math.min(2000, parseInt(craftPoints, 10) || 200));
    const priceInr = Math.max(20, Math.min(10000, parseInt(craftPriceInr, 10) || 160));

    if (!name) {
      setCraftError('Please enter a name for your recycled craft.');
      return;
    }
    if (!craftPhoto) {
      setCraftError('Please upload a craft photo or click Use Sample Photo.');
      return;
    }

    onPublishProduct?.({
      name,
      category: craftCategory,
      partner,
      impact,
      points,
      priceInr,
      thumbnail: craftPhoto,
      iconName: 'sparkles',
    });

    setCraftTitle('');
    setCraftPartner('');
    setCraftImpact('');
    setCraftPoints('200');
    setCraftPriceInr('160');
    setCraftPhoto(null);
    setCraftPhotoName('');
    setCraftError('');
    if (craftFileRef.current) craftFileRef.current.value = '';
    setPublishOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Wallet + Actions Bar */}
      <div className="pop-card flex flex-wrap items-center justify-between gap-4 border-2 border-[#FED7AA] p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 rounded-2xl border border-[#86EFAC] bg-[#F0FDF4] px-4 py-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#22C55E] text-white">
              <Coins className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[11px] font-semibold text-[#15803D]">
                {t('store.walletLabel')}
              </p>
              <p className="font-display text-2xl font-bold text-[#0F172A]">
                <AnimatedNumber value={ecoState.points} suffix=" pts" />
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              {t('store.title')}
            </h2>
            <p className="text-xs text-[#475569]">{t('store.subtitle')}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {onPublishProduct && (
            <button
              type="button"
              onClick={() => setPublishOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#38BDF8] bg-[#F0F9FF] px-4 py-2.5 text-xs font-semibold text-[#0369A1] transition hover:bg-[#06B6D4] hover:text-white sm:text-sm"
            >
              <UploadCloud className="h-4 w-4" />
              + Publish Recycled Item
            </button>
          )}
          <button
            type="button"
            onClick={onGoToEarnPoints}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#22C55E] bg-[#F0FDF4] px-4 py-2.5 text-xs font-semibold text-[#15803D] transition hover:bg-[#22C55E] hover:text-white sm:text-sm"
          >
            <Sparkles className="h-4 w-4" />
            {t('store.earnMore')}
          </button>
          <button
            type="button"
            onClick={() => setOrdersOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#EA580C] sm:text-sm"
          >
            <Package className="h-4 w-4" />
            {t('store.myOrders')} ({ecoState.orders.length})
          </button>
        </div>
      </div>

      {/* Insufficient Points Alert */}
      <AnimatePresence>
        {shortfallAlert && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="pop-card flex flex-wrap items-center justify-between gap-3 border-2 border-[#FACC15] bg-[#FEFCE8] p-4"
          >
            <div className="flex items-center gap-3">
              <AlertCircle className="h-5 w-5 shrink-0 text-[#F97316]" />
              <p className="text-xs font-medium text-[#0F172A] sm:text-sm">
                {t('store.needMorePts')}: <strong>+{shortfallAlert.needed} pts</strong> —{' '}
                {shortfallAlert.productName}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onGoToEarnPoints}
                className="rounded-xl bg-[#22C55E] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#16A34A]"
              >
                {t('store.earnMore')} →
              </button>
              <button
                type="button"
                onClick={() => setShortfallAlert(null)}
                aria-label="Dismiss message"
                className="rounded-lg border border-[#E2E8F0] bg-white p-1 text-[#475569]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {categoryTabs.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'border-[#F97316] bg-[#F97316] text-white'
                  : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#F97316] hover:bg-[#FFF7ED] hover:text-[#0F172A]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* 6 Realistic Product Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => {
          const Icon = PRODUCT_ICONS[product.iconName] || Package;
          const canAfford = ecoState.points >= product.points;
          const shortfall = product.points - ecoState.points;
          const displayName = product.nameKey ? t(product.nameKey) : product.name;
          const displayImpact = product.impactKey ? t(product.impactKey) : product.impact;

          return (
            <div
              key={product.id}
              className="pop-card-hover flex flex-col justify-between p-5"
            >
              <div>
                {product.thumbnail ? (
                  <div className="relative overflow-hidden rounded-xl border border-[#FED7AA] bg-[#FFF7ED]">
                    <img
                      src={product.thumbnail}
                      alt={displayName}
                      className="h-32 w-full object-cover"
                    />
                    <span className="absolute left-2.5 top-2.5 rounded-full border border-[#FACC15] bg-[#FEF9C3] px-2.5 py-0.5 text-[10px] font-bold text-[#0F172A]">
                      Community Craft
                    </span>
                    <span className="font-display absolute right-2.5 top-2.5 rounded-lg bg-white/95 px-2.5 py-1 text-sm font-bold text-[#0F172A] shadow-sm">
                      {product.points} pts
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center justify-between rounded-xl border border-[#FED7AA] bg-[#FFF7ED] p-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FED7AA] bg-white text-[#F97316]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="text-right">
                      <span className="inline-block rounded-full border border-[#FACC15] bg-[#FEF9C3] px-2.5 py-0.5 text-[10px] font-bold text-[#0F172A]">
                        {categoryTabs.find((c) => c.id === product.category)?.label || product.category}
                      </span>
                      <div className="font-display mt-1 text-lg font-bold text-[#0F172A]">
                        {product.points} pts
                      </div>
                    </div>
                  </div>
                )}

                <h3 className="font-display mt-4 text-base font-bold leading-snug text-[#0F172A]">
                  {displayName}
                </h3>

                <div className="mt-3 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5">
                    <span className="text-[#475569]">{t('store.partnerLabel')}</span>
                    <span className="text-right font-semibold text-[#0F172A]">{product.partner}</span>
                  </div>
                  <div className="rounded-lg border border-[#86EFAC] bg-[#F0FDF4] px-2.5 py-2">
                    <span className="font-semibold text-[#15803D]">{t('store.impactLabel')}: </span>
                    <span className="text-[#0F172A]">{displayImpact}</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                <div className="mb-3 flex items-center justify-between text-xs font-medium">
                  <span className="text-[#475569]">
                    {t('store.priceLabel')}: ₹{product.priceInr}
                  </span>
                  <span className={canAfford ? 'font-semibold text-[#15803D]' : 'font-semibold text-[#F97316]'}>
                    {canAfford ? t('store.readyToRedeem') : `${t('store.needMorePts')} (+${shortfall})`}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleRedeem(product)}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                    canAfford
                      ? 'bg-[#F97316] text-white hover:bg-[#EA580C]'
                      : 'border border-[#FED7AA] bg-[#FFF7ED] text-[#C2410C] hover:bg-[#FFEDD5]'
                  }`}
                >
                  <Coins className="h-4 w-4" />
                  {t('store.redeemBtn')} ({product.points})
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* My Orders Slide-Over Drawer */}
      <AnimatePresence>
        {ordersOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOrdersOpen(false)}
              className="fixed inset-0 bg-[#0F172A]/25 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              role="dialog"
              aria-modal="true"
              aria-label={t('store.myOrders')}
              className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E2E8F0] bg-white p-6 shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    {t('store.myOrders')}
                  </h3>
                  <p className="text-xs text-[#475569]">Redeemed upcycled &amp; zero-waste items</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOrdersOpen(false)}
                  aria-label="Close orders drawer"
                  className="rounded-xl border border-[#E2E8F0] bg-white p-2 text-[#475569] hover:bg-[#F8FAFC]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
                {ecoState.orders.length === 0 ? (
                  <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 text-center">
                    <Package className="mx-auto h-8 w-8 text-[#06B6D4]" />
                    <p className="font-display mt-2 text-sm font-bold text-[#0F172A]">
                      No orders yet
                    </p>
                    <p className="mt-1 text-xs text-[#475569]">
                      Redeem any Eco-Store item using your Eco-Points wallet.
                    </p>
                  </div>
                ) : (
                  ecoState.orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-[#0E7490] border border-[#E2E8F0]">
                          {ord.id}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0E7490]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {ord.status}
                        </span>
                      </div>
                      <h4 className="font-display mt-2 text-sm font-bold text-[#0F172A]">
                        {ord.productName}
                      </h4>
                      <p className="mt-0.5 text-xs text-[#475569]">
                        {t('store.partnerLabel')}: {ord.partner}
                      </p>
                      <div className="mt-2 flex items-center justify-between border-t border-[#E2E8F0] pt-2 text-xs font-medium text-[#0F172A]">
                        <span>{ord.date}</span>
                        <span className="font-semibold text-[#0E7490]">-{ord.pointsSpent} pts</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Creator Publishing Modal */}
      <AnimatePresence>
        {publishOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPublishOpen(false)}
              className="fixed inset-0 bg-[#0F172A]/35 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              role="dialog"
              aria-modal="true"
              aria-label="Publish Recycled Item"
              className="relative z-10 max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    Publish Recycled Item
                  </h3>
                  <p className="text-xs text-[#475569]">
                    List your upcycled craft directly in the Eco-Store.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPublishOpen(false)}
                  aria-label="Close publish modal"
                  className="rounded-xl border border-[#E2E8F0] bg-white p-1.5 text-[#475569] hover:bg-[#F8FAFC]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSubmitPublish} className="mt-4 space-y-3.5">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
                    Item Name
                  </label>
                  <input
                    type="text"
                    required
                    value={craftTitle}
                    onChange={(e) => setCraftTitle(e.target.value)}
                    placeholder="e.g., Upcycled Bottle Planter"
                    className="pop-input"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
                      Category
                    </label>
                    <select
                      value={craftCategory}
                      onChange={(e) => setCraftCategory(e.target.value)}
                      className="pop-input"
                    >
                      <option value="Home Decor">Home Decor</option>
                      <option value="Plastic-Free Switch">Plastic-Free Switch</option>
                      <option value="Bags & Utility">Bags &amp; Utility</option>
                      <option value="Stationery">Stationery</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
                      Creator / Partner
                    </label>
                    <input
                      type="text"
                      required
                      value={craftPartner}
                      onChange={(e) => setCraftPartner(e.target.value)}
                      placeholder="e.g., Riya (Block C)"
                      className="pop-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
                    Recycled Material / Impact
                  </label>
                  <input
                    type="text"
                    required
                    value={craftImpact}
                    onChange={(e) => setCraftImpact(e.target.value)}
                    placeholder="e.g., Made from 3 reused glass bottles"
                    className="pop-input"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
                      Eco-Points
                    </label>
                    <input
                      type="number"
                      min="25"
                      max="2000"
                      required
                      value={craftPoints}
                      onChange={(e) => setCraftPoints(e.target.value)}
                      className="pop-input"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
                      Price (₹)
                    </label>
                    <input
                      type="number"
                      min="20"
                      max="10000"
                      required
                      value={craftPriceInr}
                      onChange={(e) => setCraftPriceInr(e.target.value)}
                      className="pop-input"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between">
                    <label className="text-xs font-semibold text-[#0F172A]">Craft Photo</label>
                    <button
                      type="button"
                      onClick={() => {
                        setCraftError('');
                        setCraftPhotoName('upcycled-craft.jpg');
                        setCraftPhoto(generateSampleCraftPhoto(craftTitle));
                      }}
                      className="text-xs font-semibold text-[#0284C7] hover:underline"
                    >
                      Use Sample Craft Photo
                    </button>
                  </div>
                  <div
                    onClick={() => craftFileRef.current?.click()}
                    className="flex min-h-[120px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#06B6D4] bg-[#F0F9FF] p-3 text-center transition hover:bg-[#E0F2FE]"
                  >
                    <input
                      ref={craftFileRef}
                      type="file"
                      accept="image/*"
                      onChange={handleCraftPhotoChange}
                      className="hidden"
                    />
                    {craftPhoto ? (
                      <div className="flex flex-col items-center">
                        <img
                          src={craftPhoto}
                          alt="Published craft preview"
                          className="h-24 w-auto rounded-lg border border-[#E2E8F0] object-cover"
                        />
                        <span className="mt-1.5 text-[11px] font-medium text-[#0F172A]">
                          {craftPhotoName}
                        </span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center text-xs text-[#475569]">
                        <UploadCloud className="mb-1 h-5 w-5 text-[#06B6D4]" />
                        <span>Click to upload craft photo</span>
                      </div>
                    )}
                  </div>
                </div>

                {craftError && (
                  <p className="text-xs font-semibold text-[#EF4444]">{craftError}</p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#EA580C]"
                >
                  <Plus className="h-4 w-4" />
                  Publish to Eco-Store
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
