import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, RotateCcw } from 'lucide-react';
import BottomNav from './components/BottomNav';
import Header from './components/Header';
import LogWasteModal from './components/LogWasteModal';
import Sidebar from './components/Sidebar';
import {
  getRoleConfig,
  normalizeTabForRole,
  persistActiveRole,
  resolveActiveRole,
} from './config/roles';
import { INITIAL_FACILITIES, PICKUP_STEPS } from './data/seedData';
import CommunityDrivesModule from './modules/CommunityDrivesModule';
import ComplianceEprModule from './modules/ComplianceEprModule';
import CraftStudioModule from './modules/CraftStudioModule';
import EarnPointsModule from './modules/EarnPointsModule';
import EcoStoreModule from './modules/EcoStoreModule';
import IndividualHomeModule from './modules/IndividualHomeModule';
import OverviewModule from './modules/OverviewModule';
import RecyclerPickupsModule from './modules/RecyclerPickupsModule';
import SegregationLogModule from './modules/SegregationLogModule';
import {
  COMMUNITY_EVENT,
  DASHBOARD_EVENT,
  DASHBOARD_STORAGE_KEY,
  ECO_POINTS_EVENT,
  loadCommunityState,
  loadEcoPointsState,
  resetCommunityState,
  resetEcoPointsState,
  saveCommunityState,
  saveEcoPointsState,
} from './utils/ecoPointsStorage';
import { computeWasteMetrics } from './utils/wasteMath';

function createInitialState() {
  return {
    activeFacilityId: 'greenview',
    facilities: structuredClone(INITIAL_FACILITIES),
    notifications: [
      {
        id: 'init-1',
        text: 'EcoLoop Recyclers truck en route for tomorrow 9:00 AM dry pickup.',
        time: 'Just now',
      },
      {
        id: 'init-2',
        text: '14-day Delhi NCR baseline synced across dashboard & Eco-Store.',
        time: 'Today',
      },
    ],
    unreadCount: 2,
  };
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(DASHBOARD_STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    if (!parsed?.facilities?.greenview || !parsed?.facilities?.sunrise) {
      return createInitialState();
    }
    return parsed;
  } catch {
    return createInitialState();
  }
}

export default function App() {
  const [appState, setAppState] = useState(loadSavedState);
  const [ecoState, setEcoState] = useState(loadEcoPointsState);
  const [communityState, setCommunityState] = useState(loadCommunityState);
  const [currentRole, setCurrentRole] = useState(resolveActiveRole);

  const [activeTab, setActiveTab] = useState(() => {
    const initialRole = resolveActiveRole();
    const hash = window.location.hash.replace('#', '');
    return normalizeTabForRole(initialRole, hash);
  });

  const roleConfig = getRoleConfig(currentRole);
  const roleTabs = roleConfig.tabs;
  const safeActiveTab = normalizeTabForRole(currentRole, activeTab);
  const currentTabObj = roleTabs.find((tab) => tab.id === safeActiveTab) || roleTabs[0];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logModalOpen, setLogModalOpen] = useState(false);
  const [openPublishOnStore, setOpenPublishOnStore] = useState(false);
  const [toasts, setToasts] = useState([]);

  const [userProfile] = useState(() => {
    try {
      const raw = localStorage.getItem('cyclie_auth_user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(DASHBOARD_STORAGE_KEY, JSON.stringify(appState));
      window.dispatchEvent(new CustomEvent(DASHBOARD_EVENT, { detail: appState }));
    } catch {
      // Ignore storage quota errors
    }
  }, [appState]);

  useEffect(() => {
    const syncHashTab = () => {
      const hash = window.location.hash.replace('#', '');
      setActiveTab(normalizeTabForRole(currentRole, hash));
    };
    window.addEventListener('hashchange', syncHashTab);
    return () => window.removeEventListener('hashchange', syncHashTab);
  }, [currentRole]);

  useEffect(() => {
    persistActiveRole(currentRole);
    const url = new URL(window.location.href);
    url.searchParams.set('role', currentRole);
    url.hash = `#${safeActiveTab}`;
    window.history.replaceState(null, '', url.toString());
  }, [currentRole, safeActiveTab]);

  useEffect(() => {
    const syncExternal = () => {
      setEcoState(loadEcoPointsState());
      setCommunityState(loadCommunityState());
    };
    window.addEventListener('storage', syncExternal);
    window.addEventListener(ECO_POINTS_EVENT, syncExternal);
    window.addEventListener(COMMUNITY_EVENT, syncExternal);
    return () => {
      window.removeEventListener('storage', syncExternal);
      window.removeEventListener(ECO_POINTS_EVENT, syncExternal);
      window.removeEventListener(COMMUNITY_EVENT, syncExternal);
    };
  }, []);

  const addToast = (message, tone = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const currentFacility = appState.facilities[appState.activeFacilityId];
  const metrics = useMemo(
    () => computeWasteMetrics(currentFacility.logs),
    [currentFacility.logs]
  );

  const pushActivity = (prevState, text) => {
    const item = {
      id: `notif-${Date.now()}`,
      text,
      time: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    return {
      notifications: [item, ...prevState.notifications].slice(0, 15),
      unreadCount: (prevState.unreadCount || 0) + 1,
    };
  };

  const handleSelectFacility = (facilityId) => {
    const targetName = appState.facilities[facilityId]?.shortName || 'Facility';
    setAppState((prev) => ({
      ...prev,
      activeFacilityId: facilityId,
    }));
    addToast(`Switched workspace to ${targetName}`, 'info');
  };

  const handleAddLog = (newEntry) => {
    const entry = {
      id: `${currentFacility.id}-${Date.now()}`,
      ...newEntry,
    };

    setAppState((prev) => {
      const fac = prev.facilities[prev.activeFacilityId];
      const updatedLogs = [entry, ...fac.logs].sort((a, b) => (a.date < b.date ? 1 : -1));
      const activity = pushActivity(
        prev,
        `Logged ${entry.weightKg} kg ${entry.subType} (${entry.category}) at ${fac.shortName}.`
      );
      return {
        ...prev,
        ...activity,
        facilities: {
          ...prev.facilities,
          [fac.id]: {
            ...fac,
            logs: updatedLogs,
          },
        },
      };
    });

    addToast(`Logged +${entry.weightKg} kg (${entry.subType}) — KPIs recalculated!`);
  };

  const handleDeleteLog = (logId) => {
    setAppState((prev) => {
      const fac = prev.facilities[prev.activeFacilityId];
      const removed = fac.logs.find((l) => l.id === logId);
      const updatedLogs = fac.logs.filter((l) => l.id !== logId);
      const activity = removed
        ? pushActivity(prev, `Removed ${removed.weightKg} kg ${removed.subType} log.`)
        : {};
      return {
        ...prev,
        ...activity,
        facilities: {
          ...prev.facilities,
          [fac.id]: {
            ...fac,
            logs: updatedLogs,
          },
        },
      };
    });

    addToast('Waste log deleted & metrics updated', 'info');
  };

  const handleSchedulePickup = ({
    recyclerName,
    materialSummary,
    weightKg,
    grossValue,
    scheduledFor,
  }) => {
    const order = {
      id: `PKP-${Math.floor(600 + Math.random() * 399)}`,
      recyclerName,
      materialSummary,
      weightKg,
      grossValue,
      statusIndex: 0,
      scheduledFor,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setAppState((prev) => {
      const fac = prev.facilities[prev.activeFacilityId];
      const activity = pushActivity(
        prev,
        `Scheduled ${weightKg} kg pickup (${order.id}) with ${recyclerName}.`
      );
      return {
        ...prev,
        ...activity,
        facilities: {
          ...prev.facilities,
          [fac.id]: {
            ...fac,
            pickups: [order, ...fac.pickups],
          },
        },
      };
    });

    addToast(`Pickup ${order.id} booked with ${recyclerName}!`);
  };

  const handleAdvancePickup = (orderId) => {
    let nextLabel = '';
    setAppState((prev) => {
      const fac = prev.facilities[prev.activeFacilityId];
      const updatedPickups = fac.pickups.map((p) => {
        if (p.id !== orderId) return p;
        const nextIdx = Math.min(PICKUP_STEPS.length - 1, p.statusIndex + 1);
        nextLabel = PICKUP_STEPS[nextIdx];
        return { ...p, statusIndex: nextIdx };
      });
      const activity = pushActivity(prev, `Pickup ${orderId} moved to: ${nextLabel}.`);
      return {
        ...prev,
        ...activity,
        facilities: {
          ...prev.facilities,
          [fac.id]: {
            ...fac,
            pickups: updatedPickups,
          },
        },
      };
    });

    if (nextLabel) {
      addToast(`Order ${orderId} status → ${nextLabel}`);
    }
  };

  const handleSwitchRole = (nextRole) => {
    const saved = persistActiveRole(nextRole);
    const nextCfg = getRoleConfig(saved);
    setCurrentRole(saved);
    setActiveTab(nextCfg.defaultTab);
    setMobileMenuOpen(false);
    addToast(`Switched to ${nextCfg.defaultLabel} Dashboard (Demo)`, 'info');
  };

  // Eco-Store Redemption
  const handleRedeemProduct = (product) => {
    const order = {
      id: `ECO-${Math.floor(100 + Math.random() * 899)}`,
      productName: product.name,
      partner: product.partner,
      pointsSpent: product.points,
      date: new Date().toISOString().slice(0, 10),
      status: 'Confirmed — Preparing Dispatch',
    };

    const nextEco = {
      ...ecoState,
      points: ecoState.points - product.points,
      orders: [order, ...ecoState.orders],
    };
    setEcoState(nextEco);
    saveEcoPointsState(nextEco);

    setAppState((prev) => ({
      ...prev,
      ...pushActivity(prev, `Redeemed ${product.name} for ${product.points} Eco-Points.`),
    }));
    addToast(`Redeemed "${product.name}" (-${product.points} pts)!`);
  };

  // Creator & NGO Publishing: Publish recycled item to Eco-Store
  const handlePublishProduct = (newProduct, options = {}) => {
    const item = {
      id: newProduct.id || `creator-${Date.now().toString(36)}`,
      ...newProduct,
      isUserPublished: true,
    };
    const bonusPoints = options.awardBonusPoints ?? 40;
    const craftSub = {
      id: `SUB-${Math.floor(200 + Math.random() * 799)}`,
      date: new Date().toISOString().slice(0, 10),
      actionType: `Art & Craft Reuse: ${item.name}`,
      weightKg: 0.8,
      pointsEarned: bonusPoints,
      status: 'Verified',
      thumbnail: item.thumbnail,
    };

    const nextEco = {
      ...ecoState,
      points: (ecoState.points || 0) + bonusPoints,
      streakDays: bonusPoints > 0 ? (ecoState.streakDays || 0) + 1 : ecoState.streakDays || 0,
      publishedProducts: [item, ...(ecoState.publishedProducts || [])],
      submissions: bonusPoints > 0 ? [craftSub, ...(ecoState.submissions || [])] : ecoState.submissions || [],
    };
    setEcoState(nextEco);
    saveEcoPointsState(nextEco);

    setAppState((prev) => ({
      ...prev,
      ...pushActivity(
        prev,
        bonusPoints > 0
          ? `Published "${item.name}" to Eco-Store (+${bonusPoints} Eco-Points earned).`
          : `Published NGO listing "${item.name}" to Eco-Store.`,
      ),
    }));
    addToast(
      bonusPoints > 0
        ? `Published "${item.name}"! +${bonusPoints} Eco-Points added to your wallet.`
        : `Published "${item.name}" to Eco-Store catalog!`,
    );
  };

  // Home 4-Way Photo Upload & Eco-Points Verification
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

    const nextEco = {
      ...ecoState,
      points: ecoState.points + pointsEarned,
      streakDays: (ecoState.streakDays || 0) + 1,
      submissions: [sub, ...ecoState.submissions],
    };
    setEcoState(nextEco);
    saveEcoPointsState(nextEco);

    setAppState((prev) => ({
      ...prev,
      ...pushActivity(prev, `Verified home photo (${weightKg} kg): +${pointsEarned} Eco-Points earned.`),
    }));
    addToast(`Proof verified! +${pointsEarned} Eco-Points added to your wallet.`);
  };

  // Community & Drives Actions
  const handleAddBooking = ({ mode, partnerName, itemsSummary, pickupDate }) => {
    const booking = {
      id: `DRV-${Math.floor(400 + Math.random() * 599)}`,
      mode,
      partnerName,
      itemsSummary,
      pickupDate,
      status: mode === 'ewaste' ? 'Authorized Slot Confirmed' : 'Scheduled',
    };
    const nextComm = {
      ...communityState,
      bookings: [booking, ...communityState.bookings],
    };
    setCommunityState(nextComm);
    saveCommunityState(nextComm);
    addToast(`Booked ${partnerName} pickup for ${pickupDate}!`);
  };

  const handleToggleBookingStatus = (bookingId) => {
    const nextComm = {
      ...communityState,
      bookings: communityState.bookings.map((b) =>
        b.id === bookingId
          ? {
              ...b,
              status:
                b.status === 'Collected'
                  ? b.mode === 'ewaste'
                    ? 'Authorized Slot Confirmed'
                    : 'Scheduled'
                  : 'Collected',
            }
          : b
      ),
    };
    setCommunityState(nextComm);
    saveCommunityState(nextComm);
    addToast('Updated pickup booking status', 'info');
  };

  const handleToggleDriveRsvp = (driveId) => {
    let joinedNow = false;
    const nextComm = {
      ...communityState,
      drives: communityState.drives.map((d) => {
        if (d.id !== driveId) return d;
        joinedNow = !d.joined;
        return {
          ...d,
          joined: joinedNow,
          rsvps: joinedNow ? d.rsvps + 1 : Math.max(0, d.rsvps - 1),
        };
      }),
    };
    setCommunityState(nextComm);
    saveCommunityState(nextComm);
    addToast(joinedNow ? 'RSVP confirmed for neighborhood drive!' : 'RSVP removed', 'info');
  };

  const handleAddDrivePost = ({ tag, title, organizer, schedule, details }) => {
    const post = {
      id: `BRD-${Date.now()}`,
      tag,
      title,
      organizer,
      schedule,
      details,
      rsvps: 1,
      joined: true,
    };
    const nextComm = {
      ...communityState,
      drives: [post, ...communityState.drives],
    };
    setCommunityState(nextComm);
    saveCommunityState(nextComm);
    addToast(`Posted "${title}" to the Community Board!`);
  };

  const handleLogCompostBatch = (kg) => {
    handleAddLog({
      date: new Date().toISOString().slice(0, 10),
      category: 'Wet Compostable',
      subType: 'Kitchen & Food Waste',
      isPlastic: false,
      weightKg: kg,
      notes: 'Society on-site Aerobic Composter batch',
    });
  };

  const handleResetDemo = () => {
    const fresh = createInitialState();
    setAppState(fresh);
    setEcoState(resetEcoPointsState());
    setCommunityState(resetCommunityState());
    addToast('Demo data, Eco-Points & Community Drives restored to baseline', 'info');
  };

  const handleMarkNotificationsRead = () => {
    setAppState((prev) => ({ ...prev, unreadCount: 0 }));
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar
        role={currentRole}
        tabs={roleTabs}
        activeTab={safeActiveTab}
        onSelectTab={setActiveTab}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="relative flex min-w-0 flex-1 flex-col overflow-x-clip bg-[#E6F9FA]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="dash-dots-layer" />
          {/* Top-right Teal Circle */}
          <svg className="dash-float-a absolute right-6 top-20 h-20 w-20 opacity-[0.17]" viewBox="0 0 80 80" fill="none">
            <circle cx="40" cy="40" r="30" fill="#14B8A6" stroke="#1E293B" strokeWidth="2" />
            <circle cx="40" cy="40" r="14" fill="none" stroke="#1E293B" strokeWidth="2" strokeDasharray="4 4" />
          </svg>
          {/* Top-left Warm Yellow Rounded Square */}
          <svg className="dash-float-b absolute left-4 top-24 h-16 w-16 opacity-[0.17]" viewBox="0 0 64 64" fill="none">
            <rect x="8" y="8" width="48" height="48" rx="14" fill="#FDE68A" stroke="#1E293B" strokeWidth="2" />
          </svg>
          {/* Mid-right Soft Coral Circle */}
          <svg className="dash-float-a absolute right-14 top-1/2 h-14 w-14 opacity-[0.17]" viewBox="0 0 56 56" fill="none">
            <rect x="10" y="10" width="36" height="36" rx="18" fill="#FDBA74" stroke="#1E293B" strokeWidth="2" />
          </svg>
          {/* Bottom-left Teal Leaf */}
          <svg className="dash-float-a absolute bottom-20 left-8 h-16 w-16 opacity-[0.16]" viewBox="0 0 64 64" fill="none">
            <path d="M50 14C30 14 16 26 16 44C34 44 50 32 50 14Z" fill="#14B8A6" stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
          </svg>
          {/* Bottom-right Warm Yellow Triangle */}
          <svg className="dash-float-b absolute bottom-20 right-10 h-16 w-16 opacity-[0.17]" viewBox="0 0 64 64" fill="none">
            <polygon points="32,10 54,50 10,50" fill="#FDE68A" stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </div>

        <Header
          currentRole={currentRole}
          onSwitchRole={handleSwitchRole}
          currentTabObj={currentTabObj}
          facilityId={appState.activeFacilityId}
          facilities={appState.facilities}
          onFacilityChange={handleSelectFacility}
          onOpenLogModal={() => setLogModalOpen(true)}
          onResetDemo={handleResetDemo}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          recentActivity={appState.notifications}
          userProfile={userProfile}
        />

        <main className="relative z-10 mx-auto w-full max-w-7xl flex-1 p-5 pb-28 sm:p-8 lg:pb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentRole}-${safeActiveTab}-${appState.activeFacilityId}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              {safeActiveTab === 'home' && (
                <IndividualHomeModule ecoState={ecoState} onNavigate={setActiveTab} />
              )}
              {safeActiveTab === 'overview' && (
                <OverviewModule
                  role={currentRole}
                  metrics={metrics}
                  ecoState={ecoState}
                  communityState={communityState}
                  onNavigate={setActiveTab}
                />
              )}
              {safeActiveTab === 'segregation' && (
                <SegregationLogModule
                  logs={currentFacility.logs}
                  onAddLog={handleAddLog}
                  onDeleteLog={handleDeleteLog}
                />
              )}
              {safeActiveTab === 'pickups' && (
                <RecyclerPickupsModule
                  role={currentRole}
                  facility={currentFacility}
                  metrics={metrics}
                  pickups={currentFacility.pickups}
                  onSchedulePickup={handleSchedulePickup}
                  onAdvancePickup={handleAdvancePickup}
                  onToast={addToast}
                />
              )}
              {safeActiveTab === 'mycrafts' && (
                <CraftStudioModule
                  mode={currentRole === 'ngo' ? 'ngo' : 'individual'}
                  ecoState={ecoState}
                  onPublishCraft={handlePublishProduct}
                  onNavigate={setActiveTab}
                  onToast={addToast}
                />
              )}
              {safeActiveTab === 'community' && (
                <CommunityDrivesModule
                  facility={currentFacility}
                  metrics={metrics}
                  communityState={communityState}
                  onAddBooking={handleAddBooking}
                  onToggleBookingStatus={handleToggleBookingStatus}
                  onToggleDriveRsvp={handleToggleDriveRsvp}
                  onAddDrivePost={handleAddDrivePost}
                  onLogCompostBatch={handleLogCompostBatch}
                />
              )}
              {safeActiveTab === 'ecostore' && (
                <EcoStoreModule
                  role={currentRole}
                  ecoState={ecoState}
                  onRedeemProduct={handleRedeemProduct}
                  onPublishProduct={
                    currentRole === 'individual' || currentRole === 'ngo'
                      ? handlePublishProduct
                      : undefined
                  }
                  onGoToEarnPoints={
                    currentRole === 'individual' ? () => setActiveTab('earnpoints') : undefined
                  }
                  onNavigate={setActiveTab}
                  initialPublishOpen={openPublishOnStore}
                  onConsumePublishIntent={() => setOpenPublishOnStore(false)}
                />
              )}
              {safeActiveTab === 'earnpoints' && (
                <EarnPointsModule
                  ecoState={ecoState}
                  onSubmitSegregationPhoto={handleSubmitSegregationPhoto}
                  onGoToStore={() => setActiveTab('ecostore')}
                  onGoToPublishCraft={() => setActiveTab('mycrafts')}
                />
              )}
              {safeActiveTab === 'compliance' && (
                <ComplianceEprModule
                  facility={currentFacility}
                  metrics={metrics}
                  logs={currentFacility.logs}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <BottomNav tabs={roleTabs} activeTab={safeActiveTab} onSelectTab={setActiveTab} />

      <LogWasteModal
        isOpen={logModalOpen}
        onClose={() => setLogModalOpen(false)}
        onAddLog={handleAddLog}
        facilityName={currentFacility.name}
      />

      {/* Slide-In Toast Notifications */}
      <div
        aria-live="polite"
        className="no-print pointer-events-none fixed bottom-24 right-5 z-[60] flex max-w-sm flex-col gap-2 lg:bottom-5"
      >
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.2 }}
              className={`pointer-events-auto flex items-center gap-2.5 rounded-xl border-2 border-[#1E293B] px-4 py-3 text-xs font-extrabold text-[#1E293B] shadow-[4px_4px_0px_#1E293B] ${
                t.tone === 'info'
                  ? 'bg-[#C2ECEF]'
                  : 'bg-[#FDE68A]'
              }`}
            >
              {t.tone === 'info' ? (
                <Info className="h-4 w-4 shrink-0 text-[#1E293B]" />
              ) : t.message.includes('Reset') ? (
                <RotateCcw className="h-4 w-4 shrink-0 text-[#1E293B]" />
              ) : (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1E293B]" />
              )}
              <span>{t.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
