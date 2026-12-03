import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building, CheckCircle2, Factory, Flame, Layers, Truck } from 'lucide-react';
import AnimatedNumber from '../components/AnimatedNumber';

const PLANTS = [
  {
    id: 'cement',
    name: 'UltraTech Cement Plant (Co-Processing as RDF)',
    detail: 'High-temperature kiln (1,450°C) replaces coal with clean dry MLP wrappers—zero ash residue.',
  },
  {
    id: 'road',
    name: 'GreenRoad Bitumen Plastic-to-Road Unit',
    detail: 'Shredded multi-layered plastic binds with asphalt aggregate for durable waterproof roads.',
  },
];

export default function RdfDiversionModule({
  facility,
  metrics,
  pendingBuildingRdfKg,
  pendingPoolKg,
  onDispatchRdf,
}) {
  const [selectedPlant, setSelectedPlant] = useState(PLANTS[0].name);

  const thresholdKg = 1000;
  const fillPct = Math.min(100, Math.round((pendingPoolKg / thresholdKg) * 100));
  const partnerTotalKg = facility.partnerPoolBuildings.reduce((acc, b) => acc + b.kg, 0);

  // Cumulative landfill volume saved across completed dispatches + current active pool (1 kg loose MLP ~ 0.0045 m3)
  const completedVolumeM3 = facility.rdfDispatches.reduce(
    (acc, d) => acc + Number(d.volumeSavedM3 || 0),
    0
  );
  const currentPoolVolumeM3 = pendingPoolKg * 0.0045;
  const totalVolumeSavedM3 = completedVolumeM3 + currentPoolVolumeM3;

  const handleDispatch = () => {
    if (pendingPoolKg <= 0) return;
    onDispatchRdf({
      plant: selectedPlant,
      totalPoolKg: pendingPoolKg,
      buildingShareKg: pendingBuildingRdfKg,
      volumeSavedM3: Number((pendingPoolKg * 0.0045).toFixed(2)),
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Hero Card: Neighborhood Pool Truck Progress */}
      <div className="pop-card bg-[#E0E7FF] p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-black pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-[#6366F1] px-3 py-0.5 text-xs font-extrabold text-white">
              <Flame className="h-3.5 w-3.5" />
              Non-Recyclable MLP Pooling Hub
            </span>
            <h2 className="font-display mt-2 text-xl font-extrabold text-black sm:text-2xl">
              Neighborhood RDF Pool: <AnimatedNumber value={pendingPoolKg} suffix=" kg" /> / 1,000 kg
            </h2>
            <p className="mt-1 text-xs font-bold text-slate-800">
              Aggregating wrappers &amp; multi-layered packets across 5 buildings so cement kilns accept full truckloads.
            </p>
          </div>

          <div className="rounded-xl border-2 border-black bg-[#FEF08A] px-4 py-2.5 text-right shadow-pop-sm">
            <p className="text-[10px] font-extrabold uppercase text-slate-700">
              Landfill Volume Saved
            </p>
            <p className="font-display text-2xl font-extrabold text-black">
              <AnimatedNumber value={totalVolumeSavedM3} decimals={2} suffix=" m³" />
            </p>
          </div>
        </div>

        {/* Animated Truck-Fill Progress Bar */}
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-xs font-extrabold text-black">
            <span className="flex items-center gap-1.5">
              <Truck className="h-4 w-4" />
              Truckload Capacity ({fillPct}% filled)
            </span>
            <span>
              {pendingPoolKg >= thresholdKg
                ? '1,000 kg Threshold Reached — Ready for Immediate Dispatch!'
                : `${thresholdKg - pendingPoolKg} kg more to optimal 1-ton load (or dispatch early)`}
            </span>
          </div>

          <div className="relative h-7 w-full overflow-hidden rounded-full border-2 border-black bg-white p-0.5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${fillPct}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="flex h-full items-center justify-end rounded-full border border-black bg-gradient-to-r from-[#6366F1] to-[#22D3EE] px-3 text-[11px] font-extrabold text-white"
            >
              {fillPct > 18 ? `${pendingPoolKg} kg` : ''}
            </motion.div>
          </div>
        </div>

        {/* Pool Breakdown Strip */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border-2 border-black bg-white p-4">
            <p className="text-xs font-bold text-slate-600">Your Building&apos;s Pending MLP</p>
            <p className="font-display mt-1 text-2xl font-extrabold text-[#4338CA]">
              <AnimatedNumber value={pendingBuildingRdfKg} suffix=" kg" />
            </p>
            <p className="mt-0.5 text-[11px] font-semibold text-slate-600">
              Total logged: {Math.round(metrics.rdfKg)} kg
            </p>
          </div>

          <div className="rounded-xl border-2 border-black bg-white p-4">
            <p className="text-xs font-bold text-slate-600">4 Neighboring Partner Buildings</p>
            <p className="font-display mt-1 text-2xl font-extrabold text-black">
              <AnimatedNumber value={partnerTotalKg} suffix=" kg" />
            </p>
            <p className="mt-0.5 text-[11px] font-semibold text-slate-600">
              Co-pooled within 4 km radius
            </p>
          </div>

          <div className="rounded-xl border-2 border-black bg-[#FFEDD5] p-4">
            <p className="text-xs font-bold text-slate-700">CO₂ Coal Offset Potential</p>
            <p className="font-display mt-1 text-2xl font-extrabold text-black">
              <AnimatedNumber value={pendingPoolKg * 1.4} suffix=" kg" />
            </p>
            <p className="mt-0.5 text-[11px] font-semibold text-slate-700">
              1.4 kg CO₂ saved per kg RDF
            </p>
          </div>
        </div>
      </div>

      {/* Partner Buildings + Dispatch Action Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Partner Buildings List (6 cols) */}
        <div className="pop-card bg-white p-5 sm:p-6 lg:col-span-6">
          <h3 className="font-display text-base font-extrabold text-black">
            Neighborhood Partner Pool (5 Buildings)
          </h3>
          <p className="mt-0.5 text-xs font-semibold text-slate-600">
            Live multi-layered wrapper contributions for the current truckload
          </p>

          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between rounded-xl border-2 border-black bg-[#FEF08A] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Building className="h-4 w-4 text-black" />
                <div>
                  <p className="text-xs font-extrabold text-black">{facility.shortName} (You)</p>
                  <p className="text-[11px] font-semibold text-slate-700">Primary Host Facility</p>
                </div>
              </div>
              <span className="font-display text-sm font-extrabold text-black">
                {pendingBuildingRdfKg} kg
              </span>
            </div>

            {facility.partnerPoolBuildings.map((b) => (
              <div
                key={b.name}
                className="flex items-center justify-between rounded-xl border-2 border-black bg-[#F0FDFA] px-4 py-3"
              >
                <div className="flex items-center gap-2.5">
                  <Layers className="h-4 w-4 text-[#4338CA]" />
                  <span className="text-xs font-bold text-black">{b.name}</span>
                </div>
                <span className="font-display text-sm font-extrabold text-black">{b.kg} kg</span>
              </div>
            ))}
          </div>
        </div>

        {/* Industrial Dispatch Controls (6 cols) */}
        <div className="pop-card flex flex-col justify-between bg-[#CFFAFE] p-5 sm:p-6 lg:col-span-6">
          <div>
            <h3 className="font-display text-base font-extrabold text-black">
              Select Industrial Co-Processing Partner
            </h3>
            <p className="mt-0.5 text-xs font-semibold text-slate-700">
              Choose where this pooled batch of non-recyclable plastics should be dispatched
            </p>

            <div className="mt-4 space-y-3">
              {PLANTS.map((p) => {
                const active = selectedPlant === p.name;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPlant(p.name)}
                    className={`w-full rounded-xl border-2 border-black p-4 text-left transition ${
                      active ? 'bg-[#FDE047] shadow-pop-sm' : 'bg-white hover:bg-[#FEF9C3]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-extrabold text-black">
                        {p.name}
                      </span>
                      {active && <CheckCircle2 className="h-4 w-4 shrink-0 text-black" />}
                    </div>
                    <p className="mt-1 text-xs font-medium text-slate-800">{p.detail}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 border-t-2 border-black pt-4">
            <button
              type="button"
              disabled={pendingPoolKg <= 0}
              onClick={handleDispatch}
              className="pop-btn w-full bg-[#FB923C] px-4 py-3 text-sm"
            >
              <Factory className="h-4 w-4" />
              Request Industrial Dispatch ({pendingPoolKg} kg →{' '}
              {(pendingPoolKg * 0.0045).toFixed(2)} m³ saved)
            </button>
          </div>
        </div>
      </div>

      {/* Industrial Dispatch Ledger */}
      <div className="pop-card bg-white p-5 sm:p-6">
        <h3 className="font-display text-base font-extrabold text-black">
          Verified RDF Industrial Dispatches ({facility.rdfDispatches.length})
        </h3>
        <div className="mt-4 space-y-2.5">
          {facility.rdfDispatches.map((d) => (
            <div
              key={d.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-black bg-[#F0FDFA] px-4 py-3 text-xs"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-black bg-[#E0E7FF] px-2 py-0.5 font-extrabold text-[#312E81]">
                  {d.id}
                </span>
                <span className="font-extrabold text-black">{d.plant}</span>
                <span className="font-semibold text-slate-600">• {d.date}</span>
              </div>
              <div className="flex items-center gap-3 font-extrabold text-black">
                <span>{d.totalPoolKg} kg dispatched</span>
                <span className="rounded-full border border-black bg-[#FEF08A] px-2.5 py-0.5">
                  {d.volumeSavedM3} m³ landfill saved
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
