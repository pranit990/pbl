import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, CheckCircle2, ShoppingBag } from 'lucide-react';
import InteractiveTour from './components/InteractiveTour';
import EarnPointsModule from './modules/EarnPointsModule';
import EcoStoreModule from './modules/EcoStoreModule';
import {
  ECO_POINTS_EVENT,
  loadEcoPointsState,
  saveEcoPointsState,
} from './utils/ecoPointsStorage';
import './index.css';

function LandingEcoHub() {
  const [tab, setTab] = useState('store');
  const [ecoState, setEcoState] = useState(loadEcoPointsState);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const sync = () => setEcoState(loadEcoPointsState());
    const switchToEarn = () => setTab('earn');
    const switchToStore = () => setTab('store');

    window.addEventListener('storage', sync);
    window.addEventListener(ECO_POINTS_EVENT, sync);
    window.addEventListener('cyclie-open-earn-points', switchToEarn);
    window.addEventListener('cyclie-open-eco-store', switchToStore);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener(ECO_POINTS_EVENT, sync);
      window.removeEventListener('cyclie-open-earn-points', switchToEarn);
      window.removeEventListener('cyclie-open-eco-store', switchToStore);
    };
  }, []);

  const pushToast = (message) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const handleRedeemProduct = (product) => {
    const order = {
      id: `ECO-${Math.floor(100 + Math.random() * 899)}`,
      productName: product.name,
      partner: product.partner,
      pointsSpent: product.points,
      date: new Date().toISOString().slice(0, 10),
      status: 'Confirmed — Preparing Dispatch',
    };
    const next = {
      ...ecoState,
      points: ecoState.points - product.points,
      orders: [order, ...ecoState.orders],
    };
    setEcoState(next);
    saveEcoPointsState(next);
    pushToast(`Redeemed "${product.name}" (-${product.points} Eco-Points)!`);
  };

  const handleSubmitSegregationPhoto = ({
    actionType,
    pointsEarned,
    weightKg,
    thumbnail,
  }) => {
    const sub = {
      id: `SUB-${Math.floor(200 + Math.random() * 799)}`,
      date: new Date().toISOString().slice(0, 10),
      actionType,
      weightKg,
      pointsEarned,
      status: 'Verified',
      thumbnail,
    };
    const next = {
      ...ecoState,
      points: ecoState.points + pointsEarned,
      streakDays: (ecoState.streakDays || 0) + 1,
      submissions: [sub, ...ecoState.submissions],
    };
    setEcoState(next);
    saveEcoPointsState(next);
    pushToast(`Proof verified! +${pointsEarned} Eco-Points added to your wallet.`);
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation Tabs: Eco-Store | Earn Points */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-2xl border-2 border-black bg-white p-1.5 shadow-[4px_4px_0px_#000]">
          <button
            type="button"
            onClick={() => setTab('store')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
              tab === 'store'
                ? 'border-2 border-black bg-[#FDE047] text-black shadow-[2px_2px_0px_#000]'
                : 'border-2 border-transparent text-slate-700 hover:text-black'
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            Eco-Store Marketplace
          </button>
          <button
            type="button"
            onClick={() => setTab('earn')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
              tab === 'earn'
                ? 'border-2 border-black bg-[#67E8F9] text-black shadow-[2px_2px_0px_#000]'
                : 'border-2 border-transparent text-slate-700 hover:text-black'
            }`}
          >
            <Camera className="h-4 w-4" />
            Earn Points (Photo Upload)
          </button>
        </div>

        <a
          href="./dashboard/dist/#ecostore"
          className="inline-flex items-center gap-1.5 rounded-xl border-2 border-black bg-white px-4 py-2 text-xs font-extrabold text-black shadow-[3px_3px_0px_#000] transition hover:bg-[#FEF9C3]"
        >
          Open in Full Dashboard →
        </a>
      </div>

      {tab === 'store' ? (
        <EcoStoreModule
          ecoState={ecoState}
          onRedeemProduct={handleRedeemProduct}
          onGoToEarnPoints={() => setTab('earn')}
        />
      ) : (
        <EarnPointsModule
          ecoState={ecoState}
          onSubmitSegregationPhoto={handleSubmitSegregationPhoto}
          onGoToStore={() => setTab('store')}
        />
      )}

      {/* Widget Toast Overlay */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-20 right-5 z-[65] flex max-w-sm flex-col gap-2"
      >
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              className="pointer-events-auto flex items-center gap-2.5 rounded-xl border-2 border-black bg-[#FDE047] px-4 py-3 text-xs font-extrabold text-black shadow-[4px_4px_0px_#000]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#065F46]" />
              <span>{t.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

const tourContainer = document.getElementById('landing-tour-root');
if (tourContainer) {
  createRoot(tourContainer).render(
    <StrictMode>
      <InteractiveTour />
    </StrictMode>
  );
}

const ecoStoreContainer = document.getElementById('landing-ecostore-root');
if (ecoStoreContainer) {
  createRoot(ecoStoreContainer).render(
    <StrictMode>
      <LandingEcoHub />
    </StrictMode>
  );
}
