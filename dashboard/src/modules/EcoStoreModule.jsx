import { useState } from 'react';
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
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import AnimatedNumber from '../components/AnimatedNumber';
import { ECO_STORE_CATEGORIES, ECO_STORE_PRODUCTS } from '../data/ecoStoreData';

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
  onGoToEarnPoints,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [shortfallAlert, setShortfallAlert] = useState(null);

  const filteredProducts =
    selectedCategory === 'All'
      ? ECO_STORE_PRODUCTS
      : ECO_STORE_PRODUCTS.filter((p) => p.category === selectedCategory);

  const handleRedeem = (product) => {
    if (ecoState.points < product.points) {
      const needed = product.points - ecoState.points;
      setShortfallAlert({
        productName: product.name,
        needed,
      });
      return;
    }

    setShortfallAlert(null);
    onRedeemProduct(product);
  };

  return (
    <div className="space-y-6">
      {/* Top Wallet + Actions Bar */}
      <div className="pop-card flex flex-wrap items-center justify-between gap-4 bg-[#FEF9C3] p-5">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 rounded-2xl border-2 border-black bg-white px-4 py-2.5 shadow-pop-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-black bg-[#FDE047]">
              <Coins className="h-5 w-5 text-black" />
            </span>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
                Eco-Points Wallet
              </p>
              <p className="font-display text-2xl font-extrabold text-black">
                <AnimatedNumber value={ecoState.points} suffix=" pts" />
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg font-extrabold text-black">
              Upcycled &amp; Zero-Waste Eco-Store
            </h2>
            <p className="text-xs font-bold text-slate-700">
              Recycled goods by Delhi NCR / Indian NGOs &amp; practical plastic-free switch essentials.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onGoToEarnPoints}
            className="pop-btn bg-[#67E8F9] px-4 py-2.5 text-xs sm:text-sm"
          >
            <Sparkles className="h-4 w-4" />
            Earn Points
          </button>
          <button
            type="button"
            onClick={() => setOrdersOpen(true)}
            className="pop-btn bg-[#FB923C] px-4 py-2.5 text-xs sm:text-sm"
          >
            <Package className="h-4 w-4" />
            My Orders ({ecoState.orders.length})
          </button>
        </div>
      </div>

      {/* Insufficient Points Deficit Alert */}
      <AnimatePresence>
        {shortfallAlert && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="pop-card flex flex-wrap items-center justify-between gap-3 bg-[#FFE4E6] p-4"
          >
            <div className="flex items-center gap-3">
              <AlertCircle className="h-5 w-5 shrink-0 text-[#BE123C]" />
              <p className="text-xs font-extrabold text-black sm:text-sm">
                You need <span className="underline">{shortfallAlert.needed} more Eco-Points</span>{' '}
                to redeem <strong>{shortfallAlert.productName}</strong>.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onGoToEarnPoints}
                className="pop-btn bg-[#FDE047] px-3.5 py-1.5 text-xs"
              >
                Earn More Points →
              </button>
              <button
                type="button"
                onClick={() => setShortfallAlert(null)}
                aria-label="Dismiss shortfall message"
                className="rounded-lg border-2 border-black bg-white p-1"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {ECO_STORE_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full border-2 border-black px-4 py-1.5 text-xs font-extrabold transition ${
                active ? 'bg-[#FDE047] shadow-pop-sm' : 'bg-white hover:bg-[#CFFAFE]'
              }`}
            >
              {cat}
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

          return (
            <div
              key={product.id}
              className="pop-card-hover flex flex-col justify-between bg-white p-5"
            >
              <div>
                <div
                  className={`flex items-center justify-between rounded-xl border-2 border-black p-4 ${product.accentBg}`}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-black bg-white shadow-pop-sm">
                    <Icon className="h-6 w-6 text-black" />
                  </span>
                  <div className="text-right">
                    <span className="inline-block rounded-full border border-black bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-black">
                      {product.category}
                    </span>
                    <div className="font-display mt-1 text-lg font-extrabold text-black">
                      {product.points} Eco-Points
                    </div>
                  </div>
                </div>

                <h3 className="font-display mt-4 text-base font-extrabold leading-snug text-black">
                  {product.name}
                </h3>

                <div className="mt-3 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-black/20 bg-[#F8FAFC] px-2.5 py-1.5">
                    <span className="font-bold text-slate-600">Partner</span>
                    <span className="text-right font-extrabold text-black">{product.partner}</span>
                  </div>
                  <div className="rounded-lg border border-black/20 bg-[#F0FDFA] px-2.5 py-2">
                    <span className="font-extrabold text-[#065F46]">Impact: </span>
                    <span className="font-semibold text-slate-800">{product.impact}</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t-2 border-black pt-4">
                <div className="mb-3 flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-700">Price: ₹{product.priceInr}</span>
                  <span
                    className={
                      canAfford
                        ? 'font-extrabold text-[#065F46]'
                        : 'font-extrabold text-[#BE123C]'
                    }
                  >
                    {canAfford ? 'Available to Redeem' : `Need ${shortfall} more pts`}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleRedeem(product)}
                  className={`pop-btn w-full px-4 py-2.5 text-xs ${
                    canAfford ? 'bg-[#FB923C]' : 'bg-[#E2E8F0]'
                  }`}
                >
                  <Coins className="h-4 w-4" />
                  Redeem with Points ({product.points} pts)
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
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              role="dialog"
              aria-modal="true"
              aria-label="My Eco-Store Orders"
              className="relative z-10 flex h-full w-full max-w-md flex-col border-l-[3px] border-black bg-[#ECFEFF] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b-2 border-black pb-4">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-black">
                    My Eco-Store Orders
                  </h3>
                  <p className="text-xs font-bold text-slate-700">
                    Redeemed upcycled &amp; zero-waste items for your home
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOrdersOpen(false)}
                  aria-label="Close orders drawer"
                  className="pop-btn rounded-xl bg-white p-2"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
                {ecoState.orders.length === 0 ? (
                  <div className="rounded-2xl border-2 border-black bg-white p-6 text-center">
                    <Package className="mx-auto h-8 w-8 text-slate-500" />
                    <p className="font-display mt-2 text-sm font-extrabold text-black">
                      No orders redeemed yet
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-600">
                      Redeem any product from the Eco-Store using your Eco-Points wallet.
                    </p>
                  </div>
                ) : (
                  ecoState.orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="rounded-2xl border-2 border-black bg-white p-4 shadow-pop-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md border border-black bg-[#FEF08A] px-2 py-0.5 text-[11px] font-extrabold">
                          {ord.id}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#065F46]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {ord.status}
                        </span>
                      </div>
                      <h4 className="font-display mt-2 text-sm font-extrabold text-black">
                        {ord.productName}
                      </h4>
                      <p className="mt-0.5 text-xs font-semibold text-slate-600">
                        Partner: {ord.partner}
                      </p>
                      <div className="mt-2 flex items-center justify-between border-t border-slate-200 pt-2 text-xs font-bold">
                        <span>{ord.date}</span>
                        <span className="text-black">-{ord.pointsSpent} Eco-Points</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
