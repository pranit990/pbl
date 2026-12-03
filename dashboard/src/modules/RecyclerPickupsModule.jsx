import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, MapPin, PackageCheck, Star, Truck } from 'lucide-react';
import AnimatedNumber from '../components/AnimatedNumber';
import { PICKUP_STEPS, VERIFIED_RECYCLERS } from '../data/seedData';
import { formatINR } from '../utils/wasteMath';

export default function RecyclerPickupsModule({
  metrics,
  pickups,
  onSchedulePickup,
  onAdvancePickup,
}) {
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('Tomorrow, 9:00 AM');

  // Deduct completed verified pickups from accumulated dry recyclable inventory (floor at 85 kg demo stock if all picked up)
  const completedPickupKg = pickups
    .filter((p) => p.statusIndex === PICKUP_STEPS.length - 1)
    .reduce((sum, p) => sum + p.weightKg, 0);

  const availableDryKg = Math.max(85, Math.round(metrics.dryKg - completedPickupKg));
  const grossAvailableInr = availableDryKg * 14;
  const commissionInr = grossAvailableInr * 0.08;
  const netPayoutInr = grossAvailableInr - commissionInr;

  const inventoryBreakdown = [
    {
      label: 'Cardboard & Paper',
      kg: Math.round(metrics.dryCardboardKg),
      color: 'bg-[#DBEAFE]',
    },
    {
      label: 'PET & HDPE Plastic',
      kg: Math.round(metrics.dryPlasticKg),
      color: 'bg-[#CFFAFE]',
    },
    {
      label: 'Metal & Glass',
      kg: Math.round(metrics.dryMetalGlassKg),
      color: 'bg-[#FEF9C3]',
    },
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
      {/* Top Ready-for-Pickup Inventory Banner */}
      <div className="pop-card bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-black pb-4">
          <div>
            <span className="inline-block rounded-full border-2 border-black bg-[#DBEAFE] px-3 py-0.5 text-xs font-extrabold text-[#1E3A8A]">
              Live Clean Dry Inventory
            </span>
            <h2 className="font-display mt-2 text-xl font-extrabold text-black">
              Ready-for-Pickup Dry Recyclables: <AnimatedNumber value={availableDryKg} suffix=" kg" />
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border-2 border-black bg-[#FEF08A] px-4 py-2 text-right">
              <p className="text-[10px] font-extrabold uppercase text-slate-700">
                Net Payout (After 8% Fee)
              </p>
              <p className="font-display text-lg font-extrabold text-black">
                {formatINR(netPayoutInr)}
              </p>
            </div>
            <div className="rounded-xl border-2 border-black bg-[#E0F2FE] px-4 py-2 text-right">
              <p className="text-[10px] font-extrabold uppercase text-slate-700">
                8% Cyclie Commission
              </p>
              <p className="font-display text-lg font-extrabold text-black">
                {formatINR(commissionInr)}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {inventoryBreakdown.map((item) => (
            <div
              key={item.label}
              className={`rounded-xl border-2 border-black p-4 shadow-pop-sm ${item.color}`}
            >
              <p className="text-xs font-extrabold text-slate-800">{item.label}</p>
              <div className="font-display mt-1 text-2xl font-extrabold text-black">
                {item.kg.toLocaleString('en-IN')} kg
              </div>
              <p className="mt-1 text-[11px] font-bold text-slate-700">
                Est. {formatINR(item.kg * 14)} gross
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Local Recyclers Marketplace */}
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-extrabold text-black">
              Direct-to-Recycler Marketplace
            </h3>
            <p className="text-xs font-bold text-slate-700">
              Skip middlemen—book a verified recycler directly at transparent per-kg rates.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold text-black">Pickup Slot:</span>
            <select
              value={selectedTimeSlot}
              onChange={(e) => setSelectedTimeSlot(e.target.value)}
              className="rounded-xl border-2 border-black bg-white px-3 py-1.5 text-xs font-extrabold text-black shadow-pop-sm"
            >
              <option>Today, 4:30 PM</option>
              <option>Tomorrow, 9:00 AM</option>
              <option>Tomorrow, 2:00 PM</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {VERIFIED_RECYCLERS.map((rec) => (
            <div key={rec.id} className="pop-card-hover flex flex-col justify-between bg-[#F0FDFA] p-5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-display text-base font-extrabold text-black">{rec.name}</h4>
                  <span className="inline-flex items-center gap-1 rounded-full border-2 border-black bg-[#FEF08A] px-2 py-0.5 text-xs font-extrabold text-black">
                    <Star className="h-3 w-3 fill-black" />
                    {rec.rating}
                  </span>
                </div>
                <p className="mt-1 flex items-center gap-1 text-xs font-bold text-slate-700">
                  <MapPin className="h-3.5 w-3.5 text-black" />
                  {rec.distance} • ETA: {rec.eta}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {rec.accepted.map((mat) => (
                    <span
                      key={mat}
                      className="rounded-lg border border-black bg-white px-2 py-0.5 text-[11px] font-bold text-black"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t-2 border-black pt-4">
                <div className="mb-3 flex items-baseline justify-between">
                  <span className="text-xs font-bold text-slate-700">Rate Offered</span>
                  <span className="font-display text-lg font-extrabold text-black">
                    ₹{rec.pricePerKg}/kg
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleBook(rec)}
                  className="pop-btn w-full bg-[#FB923C] px-4 py-2.5 text-xs"
                >
                  <Truck className="h-4 w-4" />
                  Schedule Instant Pickup ({availableDryKg} kg)
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Pickup Orders & 4-Step Animated Tracker */}
      <div className="pop-card bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black pb-3">
          <h3 className="font-display text-lg font-extrabold text-black">
            Live Pickup Orders Tracker ({pickups.length})
          </h3>
          <span className="rounded-full border-2 border-black bg-[#67E8F9] px-3 py-0.5 text-xs font-extrabold text-black">
            4-Step Verified Dispatch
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
                className="rounded-2xl border-2 border-black bg-[#ECFEFF] p-4 shadow-pop-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg border border-black bg-white px-2 py-0.5 text-xs font-extrabold">
                        {order.id}
                      </span>
                      <span className="font-display text-base font-extrabold text-black">
                        {order.recyclerName}
                      </span>
                      <span className="text-xs font-bold text-slate-700">
                        • {order.weightKg} kg ({formatINR(order.grossValue - commission)} net)
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-bold text-slate-700">
                      {order.materialSummary} • Slot: {order.scheduledFor}
                    </p>
                  </div>

                  {!isComplete ? (
                    <button
                      type="button"
                      onClick={() => onAdvancePickup(order.id)}
                      className="pop-btn bg-[#FDE047] px-3.5 py-2 text-xs"
                    >
                      Simulate Next Step →
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-black bg-[#10B981] px-3 py-1.5 text-xs font-extrabold text-white">
                      <PackageCheck className="h-4 w-4" />
                      Verified &amp; Settled
                    </span>
                  )}
                </div>

                {/* 4-Step Animated Progress Stepper */}
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {PICKUP_STEPS.map((stepLabel, idx) => {
                    const done = idx <= order.statusIndex;
                    const current = idx === order.statusIndex;
                    return (
                      <div
                        key={stepLabel}
                        className={`flex items-center gap-2 rounded-xl border-2 border-black px-3 py-2 text-xs font-extrabold transition-all ${
                          done
                            ? current && !isComplete
                              ? 'bg-[#FB923C] text-black shadow-pop-sm'
                              : 'bg-[#10B981] text-white'
                            : 'bg-white text-slate-500'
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
