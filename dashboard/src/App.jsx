import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, RotateCcw } from 'lucide-react';
import Header from './components/Header';
import LogWasteModal from './components/LogWasteModal';
import Sidebar from './components/Sidebar';
import { INITIAL_FACILITIES, PICKUP_STEPS } from './data/seedData';
import ComplianceEprModule from './modules/ComplianceEprModule';
import OverviewModule from './modules/OverviewModule';
import RdfDiversionModule from './modules/RdfDiversionModule';
import RecyclerPickupsModule from './modules/RecyclerPickupsModule';
import SegregationLogModule from './modules/SegregationLogModule';
import SmartSorterModule from './modules/SmartSorterModule';
import { computeWasteMetrics } from './utils/wasteMath';

const DASHBOARD_STORAGE_KEY = 'cyclie_dashboard_state_v1';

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
        text: '14-day waste segregation baseline synced for live presentation.',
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
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logModalOpen, setLogModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Optional landing page logged-in user sync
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
    } catch {
      // Ignore storage quota errors
    }
  }, [appState]);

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

  // Compute pending RDF pool weight (subtracting already dispatched building share after seed baseline)
  const extraDispatchedShare = Math.max(
    0,
    currentFacility.rdfDispatches
      .slice(0, Math.max(0, currentFacility.rdfDispatches.length - 1))
      .reduce((acc, d) => acc + Number(d.buildingShareKg || 0), 0)
  );
  const pendingBuildingRdfKg = Math.max(
    45,
    Math.round(metrics.rdfKg - extraDispatchedShare)
  );
  const partnerPoolSum = currentFacility.partnerPoolBuildings.reduce(
    (acc, b) => acc + Number(b.kg || 0),
    0
  );
  const pendingRdfPoolKg = pendingBuildingRdfKg + partnerPoolSum;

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

  const handleDispatchRdf = ({ plant, totalPoolKg, buildingShareKg, volumeSavedM3 }) => {
    const dispatchRecord = {
      id: `RDF-${Math.floor(300 + Math.random() * 699)}`,
      plant,
      totalPoolKg,
      buildingShareKg,
      volumeSavedM3,
      date: new Date().toISOString().slice(0, 10),
    };

    setAppState((prev) => {
      const fac = prev.facilities[prev.activeFacilityId];
      // Reset partner pool shares lightly after dispatch so pool visibly restarts fresh
      const refreshedPartners = fac.partnerPoolBuildings.map((b) => ({
        ...b,
        kg: Math.round(b.kg * 0.28),
      }));
      const activity = pushActivity(
        prev,
        `Dispatched ${totalPoolKg} kg pooled RDF to ${plant} (${volumeSavedM3} m³ saved).`
      );
      return {
        ...prev,
        ...activity,
        facilities: {
          ...prev.facilities,
          [fac.id]: {
            ...fac,
            partnerPoolBuildings: refreshedPartners,
            rdfDispatches: [dispatchRecord, ...fac.rdfDispatches],
          },
        },
      };
    });

    addToast(`Dispatched ${totalPoolKg} kg RDF (${volumeSavedM3} m³ landfill saved)!`);
  };

  const handleResetDemo = () => {
    const fresh = createInitialState();
    setAppState(fresh);
    addToast('Demo dataset restored to clean 14-day baseline', 'info');
  };

  const handleMarkNotificationsRead = () => {
    setAppState((prev) => ({ ...prev, unreadCount: 0 }));
  };

  return (
    <div className="flex min-h-screen">
      {/* Left Collapsible Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        facilityShortName={currentFacility.shortName}
        userProfile={userProfile}
      />

      {/* Right Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          activeTab={activeTab}
          facilityId={appState.activeFacilityId}
          facilities={appState.facilities}
          onSelectFacility={handleSelectFacility}
          onOpenLogModal={() => setLogModalOpen(true)}
          onResetDemo={handleResetDemo}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          notifications={appState.notifications}
          unreadCount={appState.unreadCount}
          onMarkNotificationsRead={handleMarkNotificationsRead}
        />

        {/* Animated Page View */}
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab}-${appState.activeFacilityId}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              {activeTab === 'overview' && (
                <OverviewModule
                  metrics={metrics}
                  facility={currentFacility}
                  onNavigateTab={setActiveTab}
                  pendingRdfPoolKg={pendingRdfPoolKg}
                />
              )}
              {activeTab === 'segregation' && (
                <SegregationLogModule
                  logs={currentFacility.logs}
                  onAddLog={handleAddLog}
                  onDeleteLog={handleDeleteLog}
                />
              )}
              {activeTab === 'sorter' && (
                <SmartSorterModule onQuickLogItem={handleAddLog} />
              )}
              {activeTab === 'pickups' && (
                <RecyclerPickupsModule
                  metrics={metrics}
                  pickups={currentFacility.pickups}
                  onSchedulePickup={handleSchedulePickup}
                  onAdvancePickup={handleAdvancePickup}
                />
              )}
              {activeTab === 'rdf' && (
                <RdfDiversionModule
                  facility={currentFacility}
                  metrics={metrics}
                  pendingBuildingRdfKg={pendingBuildingRdfKg}
                  pendingPoolKg={pendingRdfPoolKg}
                  onDispatchRdf={handleDispatchRdf}
                />
              )}
              {activeTab === 'compliance' && (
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

      {/* Global + Log Today's Waste Slide-Over Modal */}
      <LogWasteModal
        isOpen={logModalOpen}
        onClose={() => setLogModalOpen(false)}
        onAddLog={handleAddLog}
        facilityName={currentFacility.name}
      />

      {/* Slide-In Toast Notifications */}
      <div
        aria-live="polite"
        className="no-print pointer-events-none fixed bottom-5 right-5 z-[60] flex max-w-sm flex-col gap-2"
      >
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.2 }}
              className={`pointer-events-auto flex items-center gap-2.5 rounded-xl border-2 border-black px-4 py-3 text-xs font-extrabold text-black shadow-pop ${
                t.tone === 'info' ? 'bg-[#67E8F9]' : 'bg-[#FDE047]'
              }`}
            >
              {t.tone === 'info' ? (
                <Info className="h-4 w-4 shrink-0" />
              ) : t.message.includes('Reset') ? (
                <RotateCcw className="h-4 w-4 shrink-0" />
              ) : (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#065F46]" />
              )}
              <span>{t.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
