import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Download, MapPin, PackageCheck, ShieldCheck, Star, Truck } from 'lucide-react';
import AnimatedNumber from '../components/AnimatedNumber';
import { PICKUP_STEPS, VERIFIED_RECYCLERS } from '../data/seedData';
import { formatINR } from '../utils/wasteMath';

export default function RecyclerPickupsModule({
  role = 'society',
  facility,
  metrics,
  pickups,
  onSchedulePickup,
  onAdvancePickup,
  onToast,
}) {
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('Tomorrow, 9:00 AM');
  const isEnterprise = role === 'enterprise';

  const handleDownloadMonthlySwmCert = () => {
    const monthLabel = new Date().toLocaleDateString('en-IN', {
      month: 'long',
      year: 'numeric',
    });
    const text = [
      'CYCLIE — MONTHLY SWM RULES 2026 COMPLIANCE CERTIFICATE',
      '======================================================',
      `Facility: ${facility?.name || 'Greenview RWA Society'}`,
      `Reporting Period: ${monthLabel}`,
      `Waste Diverted from Landfill: ${Math.round(metrics.totalDivertedKg)} kg`,
      `Segregation & Diversion Rate: ${metrics.diversionRatePct.toFixed(1)}%`,
      `Participating Households: 368 / 420 Flats (87.6%)`,
      `Verified Recycler Pickups Completed: ${pickups.filter((p) => p.statusIndex === PICKUP_STEPS.length - 1).length}`,
      'Compliance Status: SWM Rules 2026 & Swachh Bharat Compliant',
    ].join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SWM-2026-Certificate-${monthLabel.replace(/\s+/g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    onToast?.(`Downloaded SWM Rules 2026 Certificate for ${monthLabel}!`);
  };

  const completedPickupKg = pickups
    .filter((p) => p.statusIndex === PICKUP_STEPS.length - 1)
    .reduce((sum, p) => sum + p.weightKg, 0);

  const availableDryKg = Math.max(85, Math.round(metrics.dryKg - completedPickupKg));
  const grossAvailableInr = availableDryKg * 14;
  const commissionInr = grossAvailableInr * 0.08;
  const netPayoutInr = grossAvailableInr - commissionInr;

  const inventoryBreakdown = [
    { label: 'Cardboard & Paper', kg: Math.round(metrics.dryCardboardKg) },
    { label: 'PET & HDPE Plastic', kg: Math.round(metrics.dryPlasticKg) },
    { label: 'Metal & Glass', kg: Math.round(metrics.dryMetalGlassKg) },
  ];

  const handleBook = (recycler) => {
    const gross = availableDryKg * recycler.pricePerKg;
    onSchedulePickup({
      recyclerName: recycler.name,
      materialSummary: 'Cardboard, PET Plastic & Metal/Glass',
      weightKg: availableDryKg,
      grossValue: gross,
      scheduledFor: selectedTimeSlot,
    });
  };

  return (
    <div className="space-y-6">
      {/* Ready-for-Pickup Inventory */}
      <div className="pop-card p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#1E293B] pb-4">
          <div>
            <span className="inline-block rounded-full border-2 border-[#1E293B] bg-[#E0F7FA] px-3 py-0.5 text-xs font-extrabold text-[#1E293B]">
              {isEnterprise ? 'Bulk Commercial & Licensed E-Waste Inventory' : 'Clean Society Dry & Compostable Inventory'}
            </span>
            <h2 className="font-display mt-2 text-xl font-bold text-[#1E293B]">
              {isEnterprise ? 'Bulk Scrap & Cardboard Ready' : 'Ready for Pickup'}: <AnimatedNumber value={availableDryKg} suffix=" kg" />
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] px-4 py-2 text-right">
              <p className="text-[11px] font-semibold text-[#1E293B]/80">Net Payout (After 8% Fee)</p>
              <p className="font-display text-lg font-bold text-[#1E293B]">
                {formatINR(netPayoutInr)}
              </p>
            </div>
            <div className="rounded-xl border-2 border-[#1E293B] bg-white px-4 py-2 text-right">
              <p className="text-[11px] font-semibold text-[#1E293B]/80">8% Cyclie Commission</p>
              <p className="font-display text-lg font-bold text-[#1E293B]">
                {formatINR(commissionInr)}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {inventoryBreakdown.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] p-4"
            >
              <p className="text-xs font-semibold text-[#1E293B]/80">{item.label}</p>
              <div className="font-display mt-1 text-2xl font-bold text-[#1E293B]">
                {item.kg.toLocaleString('en-IN')} kg
              </div>
              <p className="mt-1 text-xs text-[#1E293B]">
                Est. {formatINR(item.kg * 14)} gross
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Society 1-Click Monthly SWM Rules 2026 Compliance Certificate */}
      {!isEnterprise && (
        <div className="pop-card bg-gradient-to-r from-[#FFFFFF] via-[#E6F9FA] to-[#FDE68A]/45 p-6 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1E293B] bg-[#DCFCE7] px-3 py-0.5 text-xs font-extrabold text-[#15803D]">
                <ShieldCheck className="h-3.5 w-3.5" />
                SWM Rules 2026 Monthly Certificate
              </span>
              <h3 className="font-display text-lg font-extrabold text-[#1E293B]">
                1-Click Municipal Compliance Certificate for {facility?.name || 'Your Society'}
              </h3>
              <p className="text-xs font-semibold text-[#334155]">
                Verified {metrics.diversionRatePct.toFixed(1)}% landfill diversion · 368 / 420 active flats · Zero hazardous mixing
              </p>
            </div>
            <button
              type="button"
              onClick={handleDownloadMonthlySwmCert}
              className="pop-btn shrink-0 bg-[#FDBA74] px-5 py-3 text-xs font-extrabold text-[#1E293B] hover:bg-[#FB923C]"
            >
              <Download className="h-4 w-4" />
              Download SWM Certificate
            </button>
          </div>
        </div>
      )}

      {/* Verified Local Recyclers */}
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-[#1E293B]">
              Direct-to-Recycler Marketplace
            </h3>
            <p className="text-xs text-[#1E293B]/80">
              Book verified local recyclers directly at transparent per-kg rates.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#1E293B]/80">Slot:</span>
            <select
              value={selectedTimeSlot}
              onChange={(e) => setSelectedTimeSlot(e.target.value)}
              className="rounded-xl border-2 border-[#1E293B] bg-white px-3 py-1.5 text-xs font-semibold text-[#1E293B]"
            >
              <option>Today, 4:30 PM</option>
              <option>Tomorrow, 9:00 AM</option>
              <option>Tomorrow, 2:00 PM</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {VERIFIED_RECYCLERS.map((rec) => (
            <div key={rec.id} className="pop-card-hover flex flex-col justify-between p-5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-display text-base font-bold text-[#1E293B]">{rec.name}</h4>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E0F7FA] px-2.5 py-0.5 text-xs font-semibold text-[#1E293B]">
                    <Star className="h-3 w-3 fill-[#06B6D4] text-[#1E293B]" />
                    {rec.rating}
                  </span>
                </div>
                <p className="mt-1 flex items-center gap-1 text-xs text-[#1E293B]/80">
                  <MapPin className="h-3.5 w-3.5 text-[#1E293B]" />
                  {rec.distance} • {rec.eta}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {rec.accepted.map((mat) => (
                    <span
                      key={mat}
                      className="rounded-lg border-2 border-[#1E293B] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#1E293B]"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t-2 border-[#1E293B] pt-4">
                <div className="mb-3 flex items-baseline justify-between">
                  <span className="text-xs text-[#1E293B]/80">Rate Offered</span>
                  <span className="font-display text-lg font-bold text-[#1E293B]">
                    ₹{rec.pricePerKg}/kg
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleBook(rec)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FDBA74] border-2 border-[#1E293B] text-[#1E293B] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#F59E6C]"
                >
                  <Truck className="h-4 w-4" />
                  Schedule Instant Pickup ({availableDryKg} kg)
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Pickup Orders Tracker */}
      <div className="pop-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#1E293B] pb-3">
          <h3 className="font-display text-lg font-bold text-[#1E293B]">
            Live Pickup Orders ({pickups.length})
          </h3>
          <span className="rounded-full bg-[#E0F7FA] px-3 py-0.5 text-xs font-semibold text-[#1E293B]">
            4-Step Tracker
          </span>
        </div>

        <div className="mt-4 space-y-4">
          {pickups.map((order) => {
            const isComplete = order.statusIndex >= PICKUP_STEPS.length - 1;
            const commission = order.grossValue * 0.08;
            return (
              <motion.div
                key={order.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border-2 border-[#1E293B] bg-[#F8FAFC] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg border-2 border-[#1E293B] bg-white px-2 py-0.5 text-xs font-semibold text-[#1E293B]">
                        {order.id}
                      </span>
                      <span className="font-display text-base font-bold text-[#1E293B]">
                        {order.recyclerName}
                      </span>
                      <span className="text-xs font-medium text-[#1E293B]/80">
                        • {order.weightKg} kg ({formatINR(order.grossValue - commission)} net)
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#1E293B]/80">
                      {order.materialSummary} • Slot: {order.scheduledFor}
                    </p>
                  </div>

                  {!isComplete ? (
                    <button
                      type="button"
                      onClick={() => onAdvancePickup(order.id)}
                      className="rounded-xl border-2 border-[#1E293B] bg-white px-3.5 py-2 text-xs font-semibold text-[#1E293B] transition hover:border-[#1E293B] hover:bg-[#E0F7FA]"
                    >
                      Simulate Next Step →
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FDBA74] border-2 border-[#1E293B] text-[#1E293B] px-3 py-1.5 text-xs font-semibold text-white">
                      <PackageCheck className="h-4 w-4" />
                      Verified &amp; Settled
                    </span>
                  )}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {PICKUP_STEPS.map((stepLabel, idx) => {
                    const done = idx <= order.statusIndex;
                    const current = idx === order.statusIndex;
                    return (
                      <div
                        key={stepLabel}
                        className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                          done
                            ? current && !isComplete
                              ? 'border-[#1E293B] border-2 border-[#1E293B] bg-[#FDBA74] text-[#1E293B] shadow-[3px_3px_0px_#1E293B]'
                              : 'border-2 border-[#1E293B] bg-[#C2ECEF] text-[#1E293B]'
                            : 'border-2 border-[#1E293B] bg-white text-[#64748B]'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{stepLabel}</span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
