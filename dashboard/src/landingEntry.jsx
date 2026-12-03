import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, CheckCircle2, ShoppingBag } from 'lucide-react';
import InteractiveTour from './components/InteractiveTour';
import LanguageSwitcher from './components/LanguageSwitcher';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import EarnPointsModule from './modules/EarnPointsModule';
import EcoStoreModule from './modules/EcoStoreModule';
import {
  ECO_POINTS_EVENT,
  loadEcoPointsState,
  saveEcoPointsState,
} from './utils/ecoPointsStorage';
import './index.css';

function LandingEcoHub() {
  const { t } = useLanguage();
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
      setToasts((prev) => prev.filter((tItem) => tItem.id !== id));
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
    pushToast(`Redeemed "${product.name}" (-${product.points} pts)!`);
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
    pushToast(`Verified! +${pointsEarned} Eco-Points added.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-2xl border border-[#BAE6FD] bg-white p-1">
          <button
            type="button"
            onClick={() => setTab('store')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              tab === 'store'
                ? 'bg-[#06B6D4] text-white'
                : 'text-[#475569] hover:bg-[#F0F9FF] hover:text-[#0F172A]'
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            {t('store.tabStore')}
          </button>
          <button
            type="button"
            onClick={() => setTab('earn')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              tab === 'earn'
                ? 'bg-[#06B6D4] text-white'
                : 'text-[#475569] hover:bg-[#F0F9FF] hover:text-[#0F172A]'
            }`}
          >
            <Camera className="h-4 w-4" />
            {t('store.tabEarn')}
          </button>
        </div>

        <a
          href="./dashboard/dist/#ecostore"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#BAE6FD] bg-white px-4 py-2 text-xs font-semibold text-[#0284C7] transition hover:border-[#38BDF8] hover:bg-[#F0F9FF]"
        >
          {t('auth.openDashboard')} →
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

      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-20 right-5 z-[65] flex max-w-sm flex-col gap-2"
      >
        <AnimatePresence>
          {toasts.map((tItem) => (
            <motion.div
              key={tItem.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-[#38BDF8] bg-white px-4 py-3 text-xs font-semibold text-[#0F172A] shadow-lg"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#06B6D4]" />
              <span>{tItem.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

const langDesktopRoot = document.getElementById('landing-lang-root');
if (langDesktopRoot) {
  createRoot(langDesktopRoot).render(
    <StrictMode>
      <LanguageProvider>
        <LanguageSwitcher />
      </LanguageProvider>
    </StrictMode>
  );
}

const langMobileRoot = document.getElementById('landing-lang-mobile-root');
if (langMobileRoot) {
  createRoot(langMobileRoot).render(
    <StrictMode>
      <LanguageProvider>
        <LanguageSwitcher align="left" />
      </LanguageProvider>
    </StrictMode>
  );
}

const tourContainer = document.getElementById('landing-tour-root');
if (tourContainer) {
  createRoot(tourContainer).render(
    <StrictMode>
      <LanguageProvider>
        <InteractiveTour />
      </LanguageProvider>
    </StrictMode>
  );
}

const ecoStoreContainer = document.getElementById('landing-ecostore-root');
if (ecoStoreContainer) {
  createRoot(ecoStoreContainer).render(
    <StrictMode>
      <LanguageProvider>
        <LandingEcoHub />
      </LanguageProvider>
    </StrictMode>
  );
}
