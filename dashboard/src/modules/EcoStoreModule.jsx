import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Coins,
  Package,
  Plus,
  Search,
  Sparkles,
  UploadCloud,
  X,
} from 'lucide-react';
import AnimatedNumber from '../components/AnimatedNumber';
import {
  ECO_CRAFT_FALLBACK_PHOTO,
  ECO_STORE_FILTER_TABS,
  ECO_STORE_PRODUCTS,
  PUBLISH_CATEGORY_OPTIONS,
  SOCIETY_RESIDENT_REDEMPTIONS,
} from '../data/ecoStoreData';
import { useLanguage } from '../i18n/LanguageContext';
import { fileToThumbnailDataUrl } from '../utils/ecoPointsStorage';

const ITEMS_PER_PAGE = 12;

function handleProductImageError(event) {
  const img = event.currentTarget;
  if (img.dataset.fallbackApplied === '1') return;
  img.dataset.fallbackApplied = '1';
  img.src = ECO_CRAFT_FALLBACK_PHOTO;
}

export default function EcoStoreModule({
  role = 'individual',
  ecoState,
  onRedeemProduct,
  onPublishProduct,
  onGoToEarnPoints,
  onNavigate,
  initialPublishOpen = false,
  onConsumePublishIntent,
}) {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [shortfallAlert, setShortfallAlert] = useState(null);
  const [publishOpen, setPublishOpen] = useState(false);

  const [craftTitle, setCraftTitle] = useState('');
  const [craftCategory, setCraftCategory] = useState('Decorative');
  const [craftPoints, setCraftPoints] = useState('150');
  const [craftUses, setCraftUses] = useState('');
  const [craftPhoto, setCraftPhoto] = useState(null);
  const [craftPhotoName, setCraftPhotoName] = useState('');
  const [craftError, setCraftError] = useState('');
  const craftFileRef = useRef(null);

  useEffect(() => {
    if (initialPublishOpen) {
      setPublishOpen(true);
      onConsumePublishIntent?.();
    }
  }, [initialPublishOpen, onConsumePublishIntent]);

  const allProducts = useMemo(
    () => [...(ecoState.publishedProducts || []), ...ECO_STORE_PRODUCTS],
    [ecoState.publishedProducts]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allProducts.filter((p) => {
      if (selectedCategory === 'Eco-Friendly (Under ₹200)') {
        if (!(p.category === 'Eco-Friendly Bars & Care' && Number(p.priceInr) < 200)) {
          return false;
        }
      } else if (selectedCategory === 'Mega Tech Rewards') {
        if (!(p.isMegaTech || p.category === 'Mega Tech Rewards')) return false;
      } else if (selectedCategory === 'Bulk Society & Office') {
        if (!(p.isBulkSociety || p.isCorporateKit)) return false;
      } else if (selectedCategory === 'Community Made') {
        if (!p.isUserPublished) return false;
      } else if (selectedCategory !== 'All') {
        if (p.category !== selectedCategory) return false;
      }

      if (!q) return true;
      const haystack = `${p.name || ''} ${p.category || ''} ${p.uses || ''} ${p.impact || ''} ${p.partner || ''}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [allProducts, selectedCategory, searchQuery]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = filteredProducts.length > visibleCount;

  const handleSelectCategory = (catId) => {
    setSelectedCategory(catId);
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const handleRedeem = (product) => {
    const productName = product.name;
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
    const uses = craftUses.trim();
    const rawPts = parseInt(craftPoints, 10);
    const points = Number.isNaN(rawPts) ? 150 : Math.max(50, Math.min(500, rawPts));
    const priceInr =
      craftCategory === 'Eco-Friendly Bars & Care'
        ? Math.min(195, Math.max(45, Math.round(points * 0.9)))
        : Math.max(45, Math.round(points * 0.9));

    if (!craftPhoto) {
      setCraftError('Please upload an item photo (or click Use Sample Craft Photo).');
      return;
    }
    if (!name) {
      setCraftError('Please enter an item name.');
      return;
    }
    if (!uses) {
      setCraftError('Please describe the daily uses of this item.');
      return;
    }

    let creatorName = 'Community Maker';
    try {
      const savedUser = localStorage.getItem('cyclie_auth_user');
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        if (parsed?.name) creatorName = parsed.name;
      }
    } catch {
      // Fallback to default creator name
    }

    onPublishProduct?.({
      name,
      category: craftCategory,
      partner: creatorName,
      uses,
      points,
      priceInr,
      isEcoEssential: craftCategory === 'Eco-Friendly Bars & Care' && priceInr < 200,
      thumbnail: craftPhoto,
    });

    setCraftTitle('');
    setCraftCategory('Decorative');
    setCraftPoints('150');
    setCraftUses('');
    setCraftPhoto(null);
    setCraftPhotoName('');
    setCraftError('');
    if (craftFileRef.current) craftFileRef.current.value = '';
    setPublishOpen(false);
    setSelectedCategory('All');
    setSearchQuery('');
    setVisibleCount(ITEMS_PER_PAGE);
  };

  return (
    <div className="space-y-6">
      {/* Top Wallet + Actions Bar */}
      <div className="pop-card flex flex-wrap items-center justify-between gap-4 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 rounded-2xl border-2 border-[#1E293B] bg-[#FDE68A] px-4 py-2.5 shadow-[3px_3px_0px_#1E293B]">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#1E293B] bg-white text-[#1E293B]">
              <Coins className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wide text-[#1E293B]">
                {t('store.walletLabel')}
              </p>
              <p className="font-display text-2xl font-extrabold text-[#1E293B]">
                <AnimatedNumber value={ecoState.points} suffix=" pts" />
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg font-extrabold text-[#1E293B]">
              {t('store.title')}
            </h2>
            <p className="text-xs font-medium text-[#1E293B]/80">{t('store.subtitle')}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {onPublishProduct && (
            <button
              type="button"
              onClick={() => setPublishOpen(true)}
              className="pop-btn bg-[#FDBA74] px-4 py-2 text-xs font-extrabold text-[#1E293B] hover:bg-[#F59E6C] sm:text-sm"
            >
              <UploadCloud className="h-4 w-4" />
              {t('store.publishBtn')}
            </button>
          )}
          {onGoToEarnPoints && (
            <button
              type="button"
              onClick={onGoToEarnPoints}
              className="pop-btn bg-[#FDE68A] px-4 py-2 text-xs font-extrabold text-[#1E293B] hover:bg-[#FEF08A] sm:text-sm"
            >
              <Sparkles className="h-4 w-4" />
              {t('store.earnMore')}
            </button>
          )}
          <button
            type="button"
            onClick={() => setOrdersOpen(true)}
            className="pop-btn bg-[#C2ECEF] px-4 py-2 text-xs font-extrabold text-[#1E293B] hover:bg-white sm:text-sm"
          >
            <Package className="h-4 w-4" />
            {t('store.myOrders')} ({ecoState.orders.length})
          </button>
        </div>
      </div>

      {/* Role-Specific Spotlight Banner & Quick Filters */}
      <div className="pop-card bg-gradient-to-r from-[#FFFFFF] via-[#E6F9FA] to-[#FDE68A]/35 p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-block rounded-full border-2 border-[#1E293B] bg-[#FDE68A] px-3 py-0.5 text-[11px] font-extrabold text-[#1E293B]">
              {role === 'society'
                ? t('store.socSpotlightBadge')
                : role === 'ngo'
                  ? t('store.ngoSpotlightBadge')
                  : role === 'enterprise'
                    ? t('store.entSpotlightBadge')
                    : t('store.indSpotlightBadge')}
            </span>
            <h3 className="font-display mt-2 text-base font-extrabold text-[#1E293B] sm:text-lg">
              {role === 'society'
                ? t('store.socSpotlightTitle')
                : role === 'ngo'
                  ? t('store.ngoSpotlightTitle')
                  : role === 'enterprise'
                    ? t('store.entSpotlightTitle')
                    : t('store.indSpotlightTitle')}
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {(role === 'individual' || role === 'enterprise') && (
              <button
                type="button"
                onClick={() => handleSelectCategory('Mega Tech Rewards')}
                className="pop-btn bg-[#FDBA74] px-3.5 py-2 text-xs font-extrabold text-[#1E293B] hover:bg-[#FB923C]"
              >
                🎧 {t('store.catMegaTech')}
              </button>
            )}
            {(role === 'society' || role === 'enterprise') && (
              <button
                type="button"
                onClick={() => handleSelectCategory('Bulk Society & Office')}
                className="pop-btn bg-[#C2ECEF] px-3.5 py-2 text-xs font-extrabold text-[#1E293B] hover:bg-[#2AC3C8]"
              >
                🏢 {t('store.catBulkKits')}
              </button>
            )}
            {role === 'ngo' && onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('mycrafts')}
                className="pop-btn bg-[#FDBA74] px-3.5 py-2 text-xs font-extrabold text-[#1E293B] hover:bg-[#FB923C]"
              >
                🎨 {t('dash.ngoTabPublish')} →
              </button>
            )}
          </div>
        </div>

        {role === 'society' && (
          <div className="mt-4 pt-4 border-t-2 border-dashed border-[#94A3B8]">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#334155] mb-2.5">
              {t('store.socRedemptionsTitle')}
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {SOCIETY_RESIDENT_REDEMPTIONS.map((red) => (
                <div
                  key={red.id}
                  className="rounded-xl border-2 border-[#1E293B] bg-white px-3.5 py-2.5 text-xs"
                >
                  <p className="font-extrabold text-[#1E293B]">{red.flat}</p>
                  <p className="truncate font-semibold text-[#475569]">{red.item}</p>
                  <p className="mt-1 font-extrabold text-[#0E7490]">
                    {red.pointsUsed} pts · {red.date}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Insufficient Points Alert */}
      <AnimatePresence>
        {shortfallAlert && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="pop-card flex flex-wrap items-center justify-between gap-3 bg-[#FEF08A] p-4"
          >
            <div className="flex items-center gap-3">
              <AlertCircle className="h-5 w-5 shrink-0 text-[#1E293B]" />
              <p className="text-xs font-bold text-[#1E293B] sm:text-sm">
                {t('store.needMorePts')}: <strong>+{shortfallAlert.needed} pts</strong> —{' '}
                {shortfallAlert.productName}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onGoToEarnPoints}
                className="pop-btn bg-[#FDBA74] px-3.5 py-1.5 text-xs font-extrabold text-[#1E293B]"
              >
                {t('store.earnMore')} →
              </button>
              <button
                type="button"
                onClick={() => setShortfallAlert(null)}
                aria-label="Dismiss message"
                className="pop-btn bg-white p-1.5 text-[#1E293B]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Bar + 7 Category Filter Tabs */}
      <div className="space-y-3.5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1E293B]" />
            <input
              type="search"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder={t('store.searchPlaceholder')}
              aria-label="Search Eco-Store"
              className="pop-input pl-10"
            />
          </div>
          <p className="text-xs font-bold text-[#1E293B]">
            Showing <span className="font-extrabold">{visibleProducts.length}</span> of{' '}
            <span className="font-extrabold">{filteredProducts.length}</span> items
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {ECO_STORE_FILTER_TABS.map((tab) => {
            const active = selectedCategory === tab.id;
            const isUnder200 = tab.id === 'Eco-Friendly (Under ₹200)';
            const isCommunity = tab.id === 'Community Made';
            const isMega = tab.id === 'Mega Tech Rewards';
            const isBulk = tab.id === 'Bulk Society & Office';
            let activeCls = 'bg-[#FDBA74] text-[#1E293B] shadow-[2px_2px_0px_#1E293B]';
            if (isUnder200 || isBulk) activeCls = 'bg-[#C2ECEF] text-[#1E293B] shadow-[2px_2px_0px_#1E293B]';
            if (isCommunity || isMega) activeCls = 'bg-[#FDE68A] text-[#1E293B] shadow-[2px_2px_0px_#1E293B]';

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectCategory(tab.id)}
                className={`rounded-full border-2 border-[#1E293B] px-3.5 py-1.5 text-xs font-extrabold transition ${
                  active
                    ? activeCls
                    : 'bg-white text-[#1E293B] hover:bg-[#FEF08A]'
                }`}
              >
                {t(tab.labelKey) !== tab.labelKey ? t(tab.labelKey) : tab.fallback}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid (12 items per page) */}
      {visibleProducts.length === 0 ? (
        <div className="pop-card p-10 text-center">
          <Package className="mx-auto h-8 w-8 text-[#1E293B]" />
          <p className="font-display mt-3 text-base font-extrabold text-[#1E293B]">
            No items match this filter yet
          </p>
          <p className="mt-1 text-xs font-semibold text-[#1E293B]/75">
            Try clearing your search or publish your own recycled craft!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => {
            const canAfford = ecoState.points >= product.points;
            const shortfall = product.points - ecoState.points;
            const usesText = product.uses || product.impact || 'Practical daily eco-friendly reuse.';

            return (
              <div
                key={product.id}
                className="pop-card-hover group flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* 1. Photo of the Item + Badge Overlay */}
                  <div className="relative h-48 w-full overflow-hidden border-b-2 border-[#1E293B] bg-[#E6F9FA]">
                    <img
                      src={product.imageUrl || product.thumbnail || ECO_CRAFT_FALLBACK_PHOTO}
                      alt={product.name}
                      loading="lazy"
                      onError={handleProductImageError}
                      className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {product.isUserPublished ? (
                      <span className="absolute left-3 top-3 rounded-full border-2 border-[#1E293B] bg-[#FDE68A] px-2.5 py-0.5 text-[10px] font-extrabold text-[#1E293B] shadow-[2px_2px_0px_#1E293B]">
                        {t('store.communityMadeBadge')}
                      </span>
                    ) : product.isEcoEssential ? (
                      <span className="absolute left-3 top-3 rounded-full border-2 border-[#1E293B] bg-[#C2ECEF] px-2.5 py-0.5 text-[10px] font-extrabold text-[#1E293B] shadow-[2px_2px_0px_#1E293B]">
                        {t('store.ecoEssentialBadge')}
                      </span>
                    ) : (
                      <span className="absolute left-3 top-3 rounded-full border-2 border-[#1E293B] bg-white px-2.5 py-0.5 text-[10px] font-extrabold text-[#1E293B] shadow-[2px_2px_0px_#1E293B]">
                        {product.category}
                      </span>
                    )}
                  </div>

                  <div className="px-4 pt-4 sm:px-5 sm:pt-5">
                    {/* 2. Points Required (Warm Yellow Neo Badge) + Price */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#1E293B] bg-[#FDE68A] px-2.5 py-1 text-xs font-extrabold text-[#1E293B] shadow-[2px_2px_0px_#1E293B]">
                        <Coins className="h-3.5 w-3.5" />
                        {product.points} Eco-Points
                      </span>
                      <span className="font-display text-sm font-extrabold text-[#1E293B]">
                        ₹{product.priceInr}
                      </span>
                    </div>

                    {/* Item Name */}
                    <h3 className="font-display mt-2.5 text-base font-extrabold leading-snug text-[#1E293B]">
                      {product.name}
                    </h3>

        {/* 3. Clear "Uses:" Line */}
                    <div className="mt-2.5 rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] px-3 py-2 text-xs leading-relaxed">
                      <span className="font-extrabold text-[#1E293B]">{t('store.usesLabel')}: </span>
                      <span className="font-medium text-[#1E293B]/85">{usesText}</span>
                    </div>

                    {/* Mega Tech Progress Tracker */}
                    {product.isMegaTech && (
                      <div className="mt-3 rounded-xl border-2 border-[#1E293B] bg-[#E6F9FA] px-3 py-2">
                        <div className="flex items-center justify-between text-[11px] font-extrabold text-[#1E293B] mb-1">
                          <span>{t('store.megaProgressLabel')}</span>
                          <span>
                            {Math.min(ecoState.points, product.points)} / {product.points} pts
                          </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full border border-[#1E293B] bg-white">
                          <div
                            className="h-full bg-gradient-to-r from-[#2AC3C8] to-[#FB923C]"
                            style={{
                              width: `${Math.min(100, Math.round((ecoState.points / product.points) * 100))}%`,
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mx-4 mb-4 mt-4 border-t-2 border-[#1E293B]/15 pt-3.5 sm:mx-5 sm:mb-5">
                  <div className="mb-2.5 flex items-center justify-between text-[11px] font-bold">
                    <span className="truncate pr-2 text-[#1E293B]/75">{product.partner}</span>
                    <span className="shrink-0 font-extrabold text-[#1E293B]">
                      {canAfford ? t('store.readyToRedeem') : `+${shortfall} pts needed`}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRedeem(product)}
                    className={`pop-btn w-full py-2.5 text-xs font-extrabold ${
                      canAfford
                        ? 'bg-[#FDBA74] text-[#1E293B] hover:bg-[#F59E6C]'
                        : 'bg-[#F1F5F9] text-[#1E293B] hover:bg-[#FDE68A]'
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
      )}

      {/* Clean Load More Pagination */}
      {hasMore && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
            className="pop-btn bg-white px-6 py-2.5 text-sm font-extrabold text-[#1E293B] hover:bg-[#FDE68A]"
          >
            {t('store.loadMore')} ({filteredProducts.length - visibleCount} remaining)
          </button>
        </div>
      )}

      {/* My Orders Slide-Over Drawer */}
      <AnimatePresence>
        {ordersOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOrdersOpen(false)}
              className="fixed inset-0 bg-[#1E293B]/35 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              role="dialog"
              aria-modal="true"
              aria-label={t('store.myOrders')}
              className="relative z-10 flex h-full w-full max-w-md flex-col border-l-2 border-[#1E293B] bg-[#E6F9FA] p-6 shadow-[-6px_0px_0px_#1E293B]"
            >
              <div className="flex items-center justify-between border-b-2 border-[#1E293B] pb-4">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#1E293B]">
                    {t('store.myOrders')}
                  </h3>
                  <p className="text-xs font-semibold text-[#1E293B]/80">Redeemed upcycled &amp; zero-waste items</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOrdersOpen(false)}
                  aria-label="Close orders drawer"
                  className="pop-btn bg-white p-2 text-[#1E293B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
                {ecoState.orders.length === 0 ? (
                  <div className="rounded-2xl border-2 border-[#1E293B] bg-white p-6 text-center shadow-[4px_4px_0px_#1E293B]">
                    <Package className="mx-auto h-8 w-8 text-[#1E293B]" />
                    <p className="font-display mt-2 text-sm font-extrabold text-[#1E293B]">
                      No orders yet
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#1E293B]/75">
                      Redeem any Eco-Store item using your Eco-Points wallet.
                    </p>
                  </div>
                ) : (
                  ecoState.orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="rounded-2xl border-2 border-[#1E293B] bg-white p-4 shadow-[3px_3px_0px_#1E293B]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md border-2 border-[#1E293B] bg-[#FDE68A] px-2 py-0.5 text-[11px] font-extrabold text-[#1E293B]">
                          {ord.id}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#1E293B] bg-[#C2ECEF] px-2 py-0.5 text-[10px] font-extrabold text-[#1E293B]">
                          <CheckCircle2 className="h-3 w-3" />
                          {ord.status}
                        </span>
                      </div>
                      <h4 className="font-display mt-2 text-sm font-extrabold text-[#1E293B]">
                        {ord.productName}
                      </h4>
                      <p className="mt-0.5 text-xs font-medium text-[#1E293B]/75">
                        {t('store.partnerLabel')}: {ord.partner}
                      </p>
                      <div className="mt-2 flex items-center justify-between border-t-2 border-[#1E293B]/15 pt-2 text-xs font-bold text-[#1E293B]">
                        <span>{ord.date}</span>
                        <span className="font-extrabold">-{ord.pointsSpent} pts</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Updated Creator Publishing Modal (+40 Eco-Points Auto Reward) */}
      <AnimatePresence>
        {publishOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPublishOpen(false)}
              className="fixed inset-0 bg-[#1E293B]/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              role="dialog"
              aria-modal="true"
              aria-label={t('store.publishTitle')}
              className="relative z-10 max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl border-2 border-[#1E293B] bg-white p-6 shadow-[6px_6px_0px_#1E293B]"
            >
              <div className="flex items-center justify-between border-b-2 border-[#1E293B] pb-3">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#1E293B]">
                    {t('store.publishTitle')}
                  </h3>
                  <p className="text-xs font-medium text-[#1E293B]/80">{t('store.publishSubtitle')}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPublishOpen(false)}
                  aria-label="Close publish modal"
                  className="pop-btn bg-white p-1.5 text-[#1E293B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 flex items-center gap-2 rounded-xl border-2 border-[#1E293B] bg-[#FDE68A] px-3 py-2 text-xs font-extrabold text-[#1E293B] shadow-[2px_2px_0px_#1E293B]">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>{t('store.publishBonusBadge')}</span>
              </div>

              <form onSubmit={handleSubmitPublish} className="mt-4 space-y-3.5">
                {/* 1. Item Photo */}
                <div>
                  <div className="mb-1 flex items-center justify-between">
                    <label className="text-xs font-extrabold text-[#1E293B]">
                      {t('store.fieldPhoto')}
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setCraftError('');
                        setCraftPhotoName('upcycled-craft.jpg');
                        setCraftPhoto(ECO_CRAFT_FALLBACK_PHOTO);
                      }}
                      className="rounded-lg border-2 border-[#1E293B] bg-[#C2ECEF] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1E293B] hover:bg-[#FEF08A]"
                    >
                      Use Sample Craft Photo
                    </button>
                  </div>
                  <div
                    onClick={() => craftFileRef.current?.click()}
                    className="flex min-h-[120px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#1E293B] bg-[#E0F7FA] p-3 text-center transition hover:bg-[#FEF9C3]"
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
                          className="h-24 w-auto rounded-lg border-2 border-[#1E293B] object-cover"
                        />
                        <span className="mt-1.5 text-[11px] font-bold text-[#1E293B]">
                          {craftPhotoName}
                        </span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center text-xs font-bold text-[#1E293B]">
                        <UploadCloud className="mb-1 h-5 w-5 text-[#1E293B]" />
                        <span>Click to upload photo of your craft</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* 2. Item Name */}
                <div>
                  <label htmlFor="publish-item-name" className="mb-1 block text-xs font-extrabold text-[#1E293B]">
                    {t('store.fieldName')}
                  </label>
                  <input
                    id="publish-item-name"
                    type="text"
                    required
                    value={craftTitle}
                    onChange={(e) => setCraftTitle(e.target.value)}
                    placeholder="e.g., Upcycled Bottle Pen Holder"
                    className="pop-input"
                  />
                </div>

                {/* 3. Category & 4. Points Required */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="publish-item-category" className="mb-1 block text-xs font-extrabold text-[#1E293B]">
                      {t('store.fieldCategory')}
                    </label>
                    <select
                      id="publish-item-category"
                      value={craftCategory}
                      onChange={(e) => setCraftCategory(e.target.value)}
                      className="pop-input"
                    >
                      {PUBLISH_CATEGORY_OPTIONS.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="publish-item-points" className="mb-1 block text-xs font-extrabold text-[#1E293B]">
                      {t('store.fieldPoints')}
                    </label>
                    <input
                      id="publish-item-points"
                      type="number"
                      min="50"
                      max="500"
                      required
                      value={craftPoints}
                      onChange={(e) => setCraftPoints(e.target.value)}
                      className="pop-input"
                    />
                  </div>
                </div>

                {/* 5. Uses of the Item */}
                <div>
                  <label htmlFor="publish-item-uses" className="mb-1 block text-xs font-extrabold text-[#1E293B]">
                    {t('store.fieldUses')}
                  </label>
                  <input
                    id="publish-item-uses"
                    type="text"
                    required
                    value={craftUses}
                    onChange={(e) => setCraftUses(e.target.value)}
                    placeholder="Use as a study desk pen holder or brush stand"
                    className="pop-input"
                  />
                </div>

                {craftError && (
                  <p className="rounded-lg border-2 border-[#1E293B] bg-[#FFE4E6] px-3 py-2 text-xs font-bold text-[#1E293B]">{craftError}</p>
                )}

                <button
                  type="submit"
                  className="pop-btn w-full bg-[#FDBA74] py-2.5 text-sm font-extrabold text-[#1E293B] hover:bg-[#F59E6C]"
                >
                  <Plus className="h-4 w-4" />
                  {t('store.publishSubmit')}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
