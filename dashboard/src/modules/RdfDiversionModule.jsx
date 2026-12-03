import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building, CheckCircle2, Factory, Layers, Truck } from 'lucide-react';
import AnimatedNumber from '../components/AnimatedNumber';

const PLANTS = [
  {
    id: 'cement',
    name: 'UltraTech Cement Plant (Co-Processing as RDF)',
    detail: 'High-temperature kiln (1,450°C) replaces coal with clean dry MLP wrappers.',
  },
  {
    id: 'road',
    name: 'GreenRoad Bitumen Plastic-to-Road Unit',
    detail: 'Shredded multi-layered plastic binds with asphalt aggregate for durable roads.',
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
      <div className="pop-card bg-[#F0F9FF] p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#BAE6FD] pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFEFF] px-3 py-0.5 text-xs font-semibold text-[#0284C7]">
              <Factory className="h-3.5 w-3.5" />
              Non-Recyclable MLP Pooling Hub
            </span>
            <h2 className="font-display mt-2 text-xl font-bold text-[#0F172A] sm:text-2xl">
              Neighborhood RDF Pool: <AnimatedNumber value={pendingPoolKg} suffix=" kg" /> / 1,000 kg
            </h2>
            <p className="mt-1 text-xs text-[#475569]">
              Aggregating dry wrappers across 5 buildings so cement kilns accept full truckloads.
            </p>
          </div>

          <div className="rounded-xl border border-[#BAE6FD] bg-white px-4 py-2.5 text-right">
            <p className="text-[11px] font-semibold text-[#475569]">Landfill Volume Saved</p>
            <p className="font-display text-2xl font-bold text-[#0284C7]">
              <AnimatedNumber value={totalVolumeSavedM3} decimals={2} suffix=" m³" />
            </p>
          </div>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#0F172A]">
            <span className="flex items-center gap-1.5">
              <Truck className="h-4 w-4 text-[#06B6D4]" />
              Truckload Capacity ({fillPct}% filled)
            </span>
            <span className="text-[#475569]">
              {pendingPoolKg >= thresholdKg
                ? '1,000 kg Threshold Reached'
                : `${thresholdKg - pendingPoolKg} kg to 1-ton load`}
            </span>
          </div>

          <div className="relative h-6 w-full overflow-hidden rounded-full border border-[#BAE6FD] bg-white p-0.5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${fillPct}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="flex h-full items-center justify-end rounded-full bg-gradient-to-r from-[#38BDF8] to-[#0284C7] px-3 text-[11px] font-semibold text-white"
            >
              {fillPct > 18 ? `${pendingPoolKg} kg` : ''}
            </motion.div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[#E0F2FE] bg-white p-4">
            <p className="text-xs text-[#475569]">Your Building&apos;s Pending MLP</p>
            <p className="font-display mt-1 text-2xl font-bold text-[#0284C7]">
              <AnimatedNumber value={pendingBuildingRdfKg} suffix=" kg" />
            </p>
            <p className="mt-0.5 text-[11px] text-[#475569]">
              Total logged: {Math.round(metrics.rdfKg)} kg
            </p>
          </div>

          <div className="rounded-xl border border-[#E0F2FE] bg-white p-4">
            <p className="text-xs text-[#475569]">4 Partner Buildings</p>
            <p className="font-display mt-1 text-2xl font-bold text-[#0F172A]">
              <AnimatedNumber value={partnerTotalKg} suffix=" kg" />
            </p>
            <p className="mt-0.5 text-[11px] text-[#475569]">Within 4 km radius</p>
          </div>

          <div className="rounded-xl border border-[#BAE6FD] bg-[#ECFEFF] p-4">
            <p className="text-xs text-[#0284C7]">CO₂ Coal Offset Potential</p>
            <p className="font-display mt-1 text-2xl font-bold text-[#0F172A]">
              <AnimatedNumber value={pendingPoolKg * 1.4} suffix=" kg" />
            </p>
            <p className="mt-0.5 text-[11px] text-[#475569]">1.4 kg CO₂ saved / kg RDF</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="pop-card p-6 lg:col-span-6">
          <h3 className="font-display text-base font-bold text-[#0F172A]">
            Neighborhood Partner Pool (5 Buildings)
          </h3>

          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between rounded-xl border border-[#BAE6FD] bg-[#ECFEFF] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Building className="h-4 w-4 text-[#0284C7]" />
                <div>
                  <p className="text-xs font-bold text-[#0F172A]">{facility.shortName} (You)</p>
                  <p className="text-[11px] text-[#475569]">Primary Facility</p>
                </div>
              </div>
              <span className="font-display text-sm font-bold text-[#0284C7]">
                {pendingBuildingRdfKg} kg
              </span>
            </div>

            {facility.partnerPoolBuildings.map((b) => (
              <div
                key={b.name}
                className="flex items-center justify-between rounded-xl border border-[#E0F2FE] bg-[#F0F9FF] px-4 py-3"
              >
                <div className="flex items-center gap-2.5">
                  <Layers className="h-4 w-4 text-[#06B6D4]" />
                  <span className="text-xs font-semibold text-[#0F172A]">{b.name}</span>
                </div>
                <span className="font-display text-sm font-bold text-[#0F172A]">{b.kg} kg</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pop-card flex flex-col justify-between p-6 lg:col-span-6">
          <div>
            <h3 className="font-display text-base font-bold text-[#0F172A]">
              Industrial Co-Processing Partner
            </h3>
            <div className="mt-4 space-y-3">
              {PLANTS.map((p) => {
                const active = selectedPlant === p.name;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPlant(p.name)}
                    className={`w-full rounded-xl border p-4 text-left transition ${
                      active
                        ? 'border-[#06B6D4] bg-[#ECFEFF]'
                        : 'border-[#E0F2FE] bg-[#F0F9FF] hover:border-[#BAE6FD]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-[#0F172A]">
                        {p.name}
                      </span>
                      {active && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#06B6D4]" />}
                    </div>
                    <p className="mt-1 text-xs text-[#475569]">{p.detail}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 border-t border-[#E0F2FE] pt-4">
            <button
              type="button"
              disabled={pendingPoolKg <= 0}
              onClick={handleDispatch}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#06B6D4] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0EA5E9] disabled:opacity-50"
            >
              <Factory className="h-4 w-4" />
              Request Industrial Dispatch ({pendingPoolKg} kg →{' '}
              {(pendingPoolKg * 0.0045).toFixed(2)} m³)
            </button>
          </div>
        </div>
      </div>

      <div className="pop-card p-6">
        <h3 className="font-display text-base font-bold text-[#0F172A]">
          Verified RDF Industrial Dispatches ({facility.rdfDispatches.length})
        </h3>
        <div className="mt-4 space-y-2.5">
          {facility.rdfDispatches.map((d) => (
            <div
              key={d.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E0F2FE] bg-[#F0F9FF] px-4 py-3 text-xs"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-[#BAE6FD] bg-white px-2 py-0.5 font-semibold text-[#0284C7]">
                  {d.id}
                </span>
                <span className="font-bold text-[#0F172A]">{d.plant}</span>
                <span className="text-[#475569]">• {d.date}</span>
              </div>
              <div className="flex items-center gap-3 font-semibold text-[#0F172A]">
                <span>{d.totalPoolKg} kg dispatched</span>
                <span className="rounded-full bg-[#ECFEFF] px-2.5 py-0.5 text-[#0284C7] border border-[#BAE6FD]">
                  {d.volumeSavedM3} m³ saved
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
