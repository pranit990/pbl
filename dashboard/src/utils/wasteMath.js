import { CATEGORY_META } from '../data/seedData';

/**
 * Computes all real-time KPIs, trends, and breakdowns from the facility's waste logs.
 * Exact formulas:
 *  - Total Waste Logged (kg) = Wet + Dry Recyclable + Non-Recyclable (RDF) + Mixed Landfill
 *  - Landfill Diversion Rate (%) = ((Wet + Dry Recyclable + Non-Recyclable RDF) / Total Waste) * 100
 *  - CO2 Emissions Saved (kg) = (Dry Recyclable * 2.1) + (Wet * 0.8) + (Non-Recyclable RDF * 1.4)
 *  - Estimated Recycler Value (INR) = Dry Recyclable * 14 (with 8% platform commission shown separately)
 *  - Verified EPR Plastic Credits = (Dry Plastic + RDF) / 1000 MT, valued at INR 8,500 per credit
 */
export function computeWasteMetrics(logs = []) {
  let dryKg = 0;
  let wetKg = 0;
  let rdfKg = 0;
  let mixedKg = 0;
  let dryPlasticKg = 0;

  let dryCardboardKg = 0;
  let dryMetalGlassKg = 0;

  for (const log of logs) {
    const w = Number(log.weightKg) || 0;
    if (log.category === 'Dry Recyclable') {
      dryKg += w;
      if (log.isPlastic || /plastic|pet|hdpe/i.test(log.subType || '')) {
        dryPlasticKg += w;
      } else if (/cardboard|paper/i.test(log.subType || '')) {
        dryCardboardKg += w;
      } else {
        dryMetalGlassKg += w;
      }
    } else if (log.category === 'Wet Compostable') {
      wetKg += w;
    } else if (log.category === 'Non-Recyclable MLP/RDF') {
      rdfKg += w;
    } else {
      mixedKg += w;
    }
  }

  const totalWasteKg = dryKg + wetKg + rdfKg + mixedKg;
  const totalDivertedKg = dryKg + wetKg + rdfKg;
  const diversionRatePct = totalWasteKg > 0 ? (totalDivertedKg / totalWasteKg) * 100 : 0;

  const co2SavedKg = dryKg * 2.1 + wetKg * 0.8 + rdfKg * 1.4;
  const treesEquivalent = Math.max(1, Math.round(co2SavedKg / 21));

  const recyclerGrossValueInr = dryKg * 14;
  const platformCommissionInr = recyclerGrossValueInr * 0.08;
  const netRecyclerPayoutInr = recyclerGrossValueInr - platformCommissionInr;

  const eprEligibleKg = dryPlasticKg + rdfKg;
  const eprCreditsMT = eprEligibleKg / 1000;
  const eprCreditsValueInr = eprCreditsMT * 8500;
  const totalEconomicValueInr = recyclerGrossValueInr + eprCreditsValueInr;

  // Build daily aggregated series sorted chronologically
  const byDate = {};
  for (const log of logs) {
    const date = log.date;
    if (!byDate[date]) {
      byDate[date] = {
        date,
        label: formatShortDate(date),
        dry: 0,
        wet: 0,
        rdf: 0,
        mixed: 0,
        diverted: 0,
      };
    }
    const w = Number(log.weightKg) || 0;
    if (log.category === 'Dry Recyclable') byDate[date].dry += w;
    else if (log.category === 'Wet Compostable') byDate[date].wet += w;
    else if (log.category === 'Non-Recyclable MLP/RDF') byDate[date].rdf += w;
    else byDate[date].mixed += w;

    byDate[date].diverted = byDate[date].dry + byDate[date].wet + byDate[date].rdf;
  }

  const dailySeries = Object.values(byDate).sort((a, b) => (a.date > b.date ? 1 : -1));

  // Compare recent 7 days vs prior 7 days for percentage delta badge
  const recent7 = dailySeries.slice(-7).reduce((acc, d) => acc + d.diverted, 0);
  const prev7 = dailySeries.slice(-14, -7).reduce((acc, d) => acc + d.diverted, 0);
  const divertedDeltaPct = prev7 > 0 ? ((recent7 - prev7) / prev7) * 100 : 12.4;

  const composition = [
    { name: 'Dry Recyclable', value: dryKg, color: CATEGORY_META['Dry Recyclable'].color },
    { name: 'Wet Compostable', value: wetKg, color: CATEGORY_META['Wet Compostable'].color },
    { name: 'Non-Recyclable (RDF)', value: rdfKg, color: CATEGORY_META['Non-Recyclable MLP/RDF'].color },
    { name: 'Mixed / Landfill', value: mixedKg, color: CATEGORY_META['Mixed/Contaminated'].color },
  ].filter((item) => item.value > 0);

  return {
    dryKg,
    wetKg,
    rdfKg,
    mixedKg,
    dryPlasticKg,
    dryCardboardKg,
    dryMetalGlassKg,
    totalWasteKg,
    totalDivertedKg,
    diversionRatePct,
    divertedDeltaPct,
    co2SavedKg,
    treesEquivalent,
    recyclerGrossValueInr,
    platformCommissionInr,
    netRecyclerPayoutInr,
    eprEligibleKg,
    eprCreditsMT,
    eprCreditsValueInr,
    totalEconomicValueInr,
    dailySeries,
    composition,
  };
}

export function formatShortDate(isoDate) {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  return dt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount || 0));
}
