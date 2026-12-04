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
      <div className="pop-card bg-[#F8FAFC] p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#1E293B] pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F7FA] px-3 py-0.5 text-xs font-semibold text-[#1E293B]">
              <Factory className="h-3.5 w-3.5" />
              Non-Recyclable MLP Pooling Hub
            </span>
            <h2 className="font-display mt-2 text-xl font-bold text-[#1E293B] sm:text-2xl">
              Neighborhood RDF Pool: <AnimatedNumber value={pendingPoolKg} suffix=" kg" /> / 1,000 kg
            </h2>
            <p className="mt-1 text-xs text-[#1E293B]/80">
              Aggregating dry wrappers across 5 buildings so cement kilns accept full truckloads.
            </p>
          </div>

          <div className="rounded-xl border-2 border-[#1E293B] bg-white px-4 py-2.5 text-right">
            <p className="text-[11px] font-semibold text-[#1E293B]/80">Landfill Volume Saved</p>
            <p className="font-display text-2xl font-bold text-[#1E293B]">
              <AnimatedNumber value={totalVolumeSavedM3} decimals={2} suffix=" m³" />
            </p>
          </div>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#1E293B]">
            <span className="flex items-center gap-1.5">
              <Truck className="h-4 w-4 text-[#1E293B]" />
              Truckload Capacity ({fillPct}% filled)
            </span>
            <span className="text-[#1E293B]/80">
              {pendingPoolKg >= thresholdKg
                ? '1,000 kg Threshold Reached'
                : `${thresholdKg - pendingPoolKg} kg to 1-ton load`}
            </span>
          </div>

          <div className="relative h-6 w-full overflow-hidden rounded-full border-2 border-[#1E293B] bg-white p-0.5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${fillPct}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="flex h-full items-center justify-end rounded-full bg-gradient-to-r from-[#06B6D4] to-[#0E7490] px-3 text-[11px] font-semibold text-white"
            >
              {fillPct > 18 ? `${pendingPoolKg} kg` : ''}
            </motion.div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border-2 border-[#1E293B] bg-white p-4">
            <p className="text-xs text-[#1E293B]/80">Your Building&apos;s Pending MLP</p>
            <p className="font-display mt-1 text-2xl font-bold text-[#1E293B]">
              <AnimatedNumber value={pendingBuildingRdfKg} suffix=" kg" />
            </p>
            <p className="mt-0.5 text-[11px] text-[#1E293B]/80">
              Total logged: {Math.round(metrics.rdfKg)} kg
            </p>
          </div>

          <div className="rounded-xl border-2 border-[#1E293B] bg-white p-4">
            <p className="text-xs text-[#1E293B]/80">4 Partner Buildings</p>
            <p className="font-display mt-1 text-2xl font-bold text-[#1E293B]">
              <AnimatedNumber value={partnerTotalKg} suffix=" kg" />
            </p>
            <p className="mt-0.5 text-[11px] text-[#1E293B]/80">Within 4 km radius</p>
          </div>

          <div className="rounded-xl border-2 border-[#1E293B] bg-[#E0F7FA] p-4">
            <p className="text-xs text-[#1E293B]">CO₂ Coal Offset Potential</p>
            <p className="font-display mt-1 text-2xl font-bold text-[#1E293B]">
              <AnimatedNumber value={pendingPoolKg * 1.4} suffix=" kg" />
            </p>
            <p className="mt-0.5 text-[11px] text-[#1E293B]/80">1.4 kg CO₂ saved / kg RDF</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="pop-card p-6 lg:col-span-6">
          <h3 className="font-display text-base font-bold text-[#1E293B]">
            Neighborhood Partner Pool (5 Buildings)
          </h3>

          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between rounded-xl border-2 border-[#1E293B] bg-[#E0F7FA] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Building className="h-4 w-4 text-[#1E293B]" />
                <div>
                  <p className="text-xs font-bold text-[#1E293B]">{facility.shortName} (You)</p>
                  <p className="text-[11px] text-[#1E293B]/80">Primary Facility</p>
                </div>
              </div>
              <span className="font-display text-sm font-bold text-[#1E293B]">
                {pendingBuildingRdfKg} kg
              </span>
            </div>

            {facility.partnerPoolBuildings.map((b) => (
              <div
                key={b.name}
                className="flex items-center justify-between rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] px-4 py-3"
              >
                <div className="flex items-center gap-2.5">
                  <Layers className="h-4 w-4 text-[#1E293B]" />
                  <span className="text-xs font-semibold text-[#1E293B]">{b.name}</span>
                </div>
                <span className="font-display text-sm font-bold text-[#1E293B]">{b.kg} kg</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pop-card flex flex-col justify-between p-6 lg:col-span-6">
          <div>
            <h3 className="font-display text-base font-bold text-[#1E293B]">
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
                        ? 'border-[#1E293B] bg-[#E0F7FA]'
                        : 'border-2 border-[#1E293B] bg-[#F8FAFC] hover:border-2 border-[#1E293B]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-[#1E293B]">
                        {p.name}
                      </span>
                      {active && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1E293B]" />}
                    </div>
                    <p className="mt-1 text-xs text-[#1E293B]/80">{p.detail}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 border-t-2 border-[#1E293B] pt-4">
            <button
              type="button"
              disabled={pendingPoolKg <= 0}
              onClick={handleDispatch}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FDBA74] border-2 border-[#1E293B] text-[#1E293B] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#F59E6C] disabled:opacity-50"
            >
              <Factory className="h-4 w-4" />
              Request Industrial Dispatch ({pendingPoolKg} kg →{' '}
              {(pendingPoolKg * 0.0045).toFixed(2)} m³)
            </button>
          </div>
        </div>
      </div>

      <div className="pop-card p-6">
        <h3 className="font-display text-base font-bold text-[#1E293B]">
          Verified RDF Industrial Dispatches ({facility.rdfDispatches.length})
        </h3>
        <div className="mt-4 space-y-2.5">
          {facility.rdfDispatches.map((d) => (
            <div
              key={d.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] px-4 py-3 text-xs"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border-2 border-[#1E293B] bg-white px-2 py-0.5 font-semibold text-[#1E293B]">
                  {d.id}
                </span>
                <span className="font-bold text-[#1E293B]">{d.plant}</span>
                <span className="text-[#1E293B]/80">• {d.date}</span>
              </div>
              <div className="flex items-center gap-3 font-semibold text-[#1E293B]">
                <span>{d.totalPoolKg} kg dispatched</span>
                <span className="rounded-full bg-[#E0F7FA] px-2.5 py-0.5 text-[#1E293B] border-2 border-[#1E293B]">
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
