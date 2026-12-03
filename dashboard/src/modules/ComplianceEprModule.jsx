import { Award, CheckCircle2, Download, FileSpreadsheet, Printer, ShieldCheck } from 'lucide-react';
import AnimatedNumber from '../components/AnimatedNumber';
import { BRAND_NAME, CATEGORY_META } from '../data/seedData';
import { formatINR } from '../utils/wasteMath';

export default function ComplianceEprModule({ facility, metrics, logs }) {
  const currentMonthYear = new Date().toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

  const certificateId = `CYC-${facility.id.toUpperCase().slice(0, 3)}-${new Date().getFullYear()}-${String(
    new Date().getMonth() + 1
  ).padStart(2, '0')}`;

  const handlePrintCertificate = () => {
    window.print();
  };

  const handleExportCsv = () => {
    const headers = [
      'Log ID',
      'Date',
      'Facility',
      'Category',
      'Sub-Type',
      'Weight (kg)',
      'CO2 Saved (kg)',
      'Routing Destination',
      'Notes',
    ];

    const escapeCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;

    const rows = logs.map((row) => {
      const meta = CATEGORY_META[row.category] || CATEGORY_META['Mixed/Contaminated'];
      const co2 = ((Number(row.weightKg) || 0) * meta.co2Factor).toFixed(2);
      return [
        row.id,
        row.date,
        facility.name,
        row.category,
        row.subType,
        row.weightKg,
        co2,
        meta.route,
        row.notes || '',
      ]
        .map(escapeCell)
        .join(',');
    });

    const csvContent = [headers.map(escapeCell).join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `cyclie-waste-report-${facility.id}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <div className="no-print pop-card flex flex-wrap items-center justify-between gap-4 bg-[#FEF9C3] p-5">
        <div>
          <h2 className="font-display text-lg font-extrabold text-black">
            Municipal Compliance &amp; EPR Credit Registry
          </h2>
          <p className="text-xs font-bold text-slate-700">
            Dynamically generated from {logs.length} verified waste logs for {facility.shortName}.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExportCsv}
            className="pop-btn bg-[#67E8F9] px-4 py-2.5 text-xs sm:text-sm"
          >
            <FileSpreadsheet className="h-4 w-4" />
            Export CSV Report
          </button>
          <button
            type="button"
            onClick={handlePrintCertificate}
            className="pop-btn bg-[#FB923C] px-4 py-2.5 text-xs sm:text-sm"
          >
            <Printer className="h-4 w-4" />
            Print / Save as PDF
          </button>
        </div>
      </div>

      {/* Printable Official Compliance Certificate */}
      <div className="print-only-area">
        <div className="print-certificate pop-card relative overflow-hidden bg-white p-6 sm:p-10">
          {/* Decorative Header Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-[3px] border-black pb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-black bg-[#FB923C]">
                <Award className="h-6 w-6 text-black" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-slate-600">
                  {BRAND_NAME} Digital Sustainability Registry
                </p>
                <h3 className="font-display text-xl font-extrabold text-black sm:text-2xl">
                  Monthly Municipal Compliance Certificate
                </h3>
              </div>
            </div>

            <div className="rounded-xl border-2 border-black bg-[#FEF08A] px-3.5 py-2 text-right">
              <p className="text-[10px] font-extrabold uppercase text-slate-700">Certificate ID</p>
              <p className="font-display text-xs font-extrabold text-black">{certificateId}</p>
            </div>
          </div>

          {/* Certificate Body */}
          <div className="mt-6 space-y-4">
            <p className="text-sm font-medium leading-relaxed text-slate-800">
              This certifies that <strong className="text-black">{facility.name}</strong> ({facility.city}),
              managed by <strong className="text-black">{facility.manager}</strong>, maintained verified source-segregation
              and zero-landfill diversion logistics during <strong className="text-black">{currentMonthYear}</strong> in
              compliance with Solid Waste Management (SWM) Rules.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2 sm:grid-cols-4">
              <div className="rounded-xl border-2 border-black bg-[#ECFEFF] p-4">
                <p className="text-[11px] font-extrabold uppercase text-slate-700">Total Diverted</p>
                <p className="font-display mt-1 text-2xl font-extrabold text-black">
                  <AnimatedNumber value={metrics.totalDivertedKg} suffix=" kg" />
                </p>
              </div>
              <div className="rounded-xl border-2 border-black bg-[#FEF9C3] p-4">
                <p className="text-[11px] font-extrabold uppercase text-slate-700">Diversion Rate</p>
                <p className="font-display mt-1 text-2xl font-extrabold text-black">
                  <AnimatedNumber value={metrics.diversionRatePct} decimals={1} suffix="%" />
                </p>
              </div>
              <div className="rounded-xl border-2 border-black bg-[#D1FAE5] p-4">
                <p className="text-[11px] font-extrabold uppercase text-slate-700">CO₂ Saved</p>
                <p className="font-display mt-1 text-2xl font-extrabold text-black">
                  <AnimatedNumber value={metrics.co2SavedKg} suffix=" kg" />
                </p>
              </div>
              <div className="rounded-xl border-2 border-black bg-[#E0E7FF] p-4">
                <p className="text-[11px] font-extrabold uppercase text-slate-700">RDF Co-Processed</p>
                <p className="font-display mt-1 text-2xl font-extrabold text-black">
                  <AnimatedNumber value={metrics.rdfKg} suffix=" kg" />
                </p>
              </div>
            </div>
          </div>

          {/* Signature & Verification Seal */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-2 border-black pt-5">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-6 w-6 text-[#10B981]" />
              <div>
                <p className="text-xs font-extrabold text-black">
                  Digitally Audited by {BRAND_NAME} Logistics Engine
                </p>
                <p className="text-[11px] font-semibold text-slate-600">
                  Backed by timestamped daily weigh-in logs &amp; recycler manifests
                </p>
              </div>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-[#10B981] px-4 py-1.5 text-xs font-extrabold text-white">
              <CheckCircle2 className="h-4 w-4" />
              SWM 2026 Compliant
            </div>
          </div>
        </div>
      </div>

      {/* EPR Plastic Credit Ledger (Startup Revenue Stream #3) */}
      <div className="no-print pop-card bg-[#E0F2FE] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-black pb-4">
          <div>
            <span className="inline-block rounded-full border-2 border-black bg-[#6366F1] px-3 py-0.5 text-[11px] font-extrabold text-white">
              EPR Plastic Credit Ledger
            </span>
            <h3 className="font-display mt-2 text-lg font-extrabold text-black">
              Verified EPR Credits Ready for FMCG Brand Trading
            </h3>
            <p className="text-xs font-bold text-slate-700">
              Formula: (Dry Plastic {Math.round(metrics.dryPlasticKg)} kg + Non-Recyclable RDF{' '}
              {Math.round(metrics.rdfKg)} kg) / 1,000 = Metric Tons valued at ₹8,500 / credit
            </p>
          </div>

          <div className="rounded-2xl border-2 border-black bg-[#FDE047] px-5 py-3 text-right shadow-pop-sm">
            <p className="text-[11px] font-extrabold uppercase text-slate-800">
              Total EPR Credit Value
            </p>
            <p className="font-display text-2xl font-extrabold text-black">
              {formatINR(metrics.eprCreditsValueInr)}
            </p>
            <p className="text-xs font-extrabold text-slate-900">
              {metrics.eprCreditsMT.toFixed(3)} MT Verified Credits
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border-2 border-black bg-white p-4">
            <p className="text-xs font-extrabold uppercase text-slate-600">
              Rigid Dry Plastics (PET / HDPE)
            </p>
            <p className="font-display mt-1 text-2xl font-extrabold text-[#1D4ED8]">
              {Math.round(metrics.dryPlasticKg)} kg
            </p>
            <p className="mt-1 text-xs font-bold text-slate-700">
              {(metrics.dryPlasticKg / 1000).toFixed(3)} MT • Eligible for Category I EPR
            </p>
          </div>

          <div className="rounded-xl border-2 border-black bg-white p-4">
            <p className="text-xs font-extrabold uppercase text-slate-600">
              Multi-Layer Plastics (MLP / RDF)
            </p>
            <p className="font-display mt-1 text-2xl font-extrabold text-[#4338CA]">
              {Math.round(metrics.rdfKg)} kg
            </p>
            <p className="mt-1 text-xs font-bold text-slate-700">
              {(metrics.rdfKg / 1000).toFixed(3)} MT • Eligible for Category II/III EPR
            </p>
          </div>

          <div className="rounded-xl border-2 border-black bg-[#FFEDD5] p-4">
            <p className="text-xs font-extrabold uppercase text-slate-700">
              Platform Business Model Summary
            </p>
            <ul className="mt-2 space-y-1 text-xs font-bold text-black">
              <li>1. SaaS Plan: ₹6,000/mo (Pro Building)</li>
              <li>2. Marketplace Fee (8%): {formatINR(metrics.platformCommissionInr)}</li>
              <li>3. EPR Credits: {formatINR(metrics.eprCreditsValueInr)}</li>
            </ul>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-black bg-white px-4 py-3 text-xs font-bold">
          <span>
            Status: <strong className="text-emerald-700">Ready for Q4 FMCG Brand Settlement</strong> (CPCB EPR Portal Format)
          </span>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 font-extrabold text-black underline"
          >
            <Download className="h-3.5 w-3.5" />
            Download Audit CSV
          </button>
        </div>
      </div>
    </div>
  );
}
