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
      <div className="no-print pop-card flex flex-wrap items-center justify-between gap-4 p-5">
        <div>
          <h2 className="font-display text-lg font-bold text-[#1E293B]">
            Municipal Compliance &amp; EPR Registry
          </h2>
          <p className="text-xs text-[#1E293B]/80">
            Generated from {logs.length} verified logs for {facility.shortName}.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#1E293B] transition hover:bg-[#E0F7FA] sm:text-sm"
          >
            <FileSpreadsheet className="h-4 w-4" />
            Export CSV Report
          </button>
          <button
            type="button"
            onClick={handlePrintCertificate}
            className="inline-flex items-center gap-2 rounded-xl bg-[#FDBA74] border-2 border-[#1E293B] text-[#1E293B] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#F59E6C] sm:text-sm"
          >
            <Printer className="h-4 w-4" />
            Print / Save as PDF
          </button>
        </div>
      </div>

      {/* Printable Compliance Certificate */}
      <div className="print-only-area">
        <div className="print-certificate pop-card p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#1E293B] pb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#1E293B] bg-[#FDBA74] text-[#1E293B] shadow-[3px_3px_0px_#1E293B]">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1E293B]">
                  {BRAND_NAME} Digital Sustainability Registry
                </p>
                <h3 className="font-display text-xl font-bold text-[#1E293B] sm:text-2xl">
                  Monthly Municipal Compliance Certificate
                </h3>
              </div>
            </div>

            <div className="rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] px-3.5 py-2 text-right">
              <p className="text-[10px] font-semibold uppercase text-[#1E293B]/80">Certificate ID</p>
              <p className="font-display text-xs font-bold text-[#1E293B]">{certificateId}</p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <p className="text-sm leading-relaxed text-[#1E293B]/80">
              This certifies that <strong className="text-[#1E293B]">{facility.name}</strong> ({facility.city}),
              managed by <strong className="text-[#1E293B]">{facility.manager}</strong>, maintained verified
              source-segregation and zero-landfill diversion logistics during{' '}
              <strong className="text-[#1E293B]">{currentMonthYear}</strong> in compliance with Solid Waste Management Rules.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2 sm:grid-cols-4">
              <div className="rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] p-4">
                <p className="text-[11px] font-semibold text-[#1E293B]/80">Total Diverted</p>
                <p className="font-display mt-1 text-2xl font-bold text-[#1E293B]">
                  <AnimatedNumber value={metrics.totalDivertedKg} suffix=" kg" />
                </p>
              </div>
              <div className="rounded-xl border-2 border-[#1E293B] bg-[#E0F7FA] p-4">
                <p className="text-[11px] font-semibold text-[#1E293B]">Diversion Rate</p>
                <p className="font-display mt-1 text-2xl font-bold text-[#1E293B]">
                  <AnimatedNumber value={metrics.diversionRatePct} decimals={1} suffix="%" />
                </p>
              </div>
              <div className="rounded-xl border-2 border-[#1E293B] bg-[#F8FAFC] p-4">
                <p className="text-[11px] font-semibold text-[#1E293B]/80">CO₂ Saved</p>
                <p className="font-display mt-1 text-2xl font-bold text-[#1E293B]">
                  <AnimatedNumber value={metrics.co2SavedKg} suffix=" kg" />
                </p>
              </div>
              <div className="rounded-xl border-2 border-[#1E293B] bg-[#E0F7FA] p-4">
                <p className="text-[11px] font-semibold text-[#1E293B]">E-Waste &amp; Packaging (MLP)</p>
                <p className="font-display mt-1 text-2xl font-bold text-[#1E293B]">
                  <AnimatedNumber value={metrics.rdfKg} suffix=" kg" />
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#1E293B] pt-5">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-6 w-6 text-[#1E293B]" />
              <div>
                <p className="text-xs font-bold text-[#1E293B]">
                  Digitally Audited by {BRAND_NAME} Logistics Engine
                </p>
                <p className="text-[11px] text-[#1E293B]/80">
                  Backed by timestamped daily weigh-in logs &amp; recycler manifests
                </p>
              </div>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FDBA74] border-2 border-[#1E293B] text-[#1E293B] px-4 py-1.5 text-xs font-semibold text-white">
              <CheckCircle2 className="h-4 w-4" />
              SWM 2026 Compliant
            </div>
          </div>
        </div>
      </div>

      {/* EPR Plastic Credit Ledger */}
      <div className="no-print pop-card bg-[#F8FAFC] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#1E293B] pb-4">
          <div>
            <span className="inline-block rounded-full bg-[#E0F7FA] px-3 py-0.5 text-[11px] font-semibold text-[#1E293B] border-2 border-[#1E293B]">
              EPR Plastic Credit Ledger
            </span>
            <h3 className="font-display mt-2 text-lg font-bold text-[#1E293B]">
              Verified EPR Credits for Brand Trading
            </h3>
            <p className="text-xs text-[#1E293B]/80">
              (Rigid Plastic {Math.round(metrics.dryPlasticKg)} kg + Packaging &amp; MLP{' '}
              {Math.round(metrics.rdfKg)} kg) / 1,000 = Metric Tons at ₹8,500 / credit
            </p>
          </div>

          <div className="rounded-2xl border-2 border-[#1E293B] bg-white px-5 py-3 text-right">
            <p className="text-[11px] font-semibold text-[#1E293B]/80">Total EPR Value</p>
            <p className="font-display text-2xl font-bold text-[#1E293B]">
              {formatINR(metrics.eprCreditsValueInr)}
            </p>
            <p className="text-xs font-semibold text-[#1E293B]">
              {metrics.eprCreditsMT.toFixed(3)} MT Verified Credits
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border-2 border-[#1E293B] bg-white p-4">
            <p className="text-xs font-semibold text-[#1E293B]/80">Rigid Dry Plastics (PET / HDPE)</p>
            <p className="font-display mt-1 text-2xl font-bold text-[#1E293B]">
              {Math.round(metrics.dryPlasticKg)} kg
            </p>
          </div>

          <div className="rounded-xl border-2 border-[#1E293B] bg-white p-4">
            <p className="text-xs font-semibold text-[#1E293B]/80">Multi-Layer Packaging (MLP)</p>
            <p className="font-display mt-1 text-2xl font-bold text-[#1E293B]">
              {Math.round(metrics.rdfKg)} kg
            </p>
          </div>

          <div className="rounded-xl border-2 border-[#1E293B] bg-[#E0F7FA] p-4">
            <p className="text-xs font-semibold text-[#1E293B]">Commercial Revenue Summary</p>
            <ul className="mt-2 space-y-1 text-xs font-medium text-[#1E293B]">
              <li>1. Enterprise Plan: ₹6,000/mo</li>
              <li>2. Marketplace Fee (8%): {formatINR(metrics.platformCommissionInr)}</li>
              <li>3. EPR Credits: {formatINR(metrics.eprCreditsValueInr)}</li>
            </ul>
          </div>
        </div>

        {/* CSR Sponsorship Impact Report Strip */}
        <div className="mt-6 rounded-2xl border-2 border-[#1E293B] bg-[#FDE68A]/55 p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-block rounded-full border-2 border-[#1E293B] bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#1E293B]">
                CSR Sponsorship Impact Report
              </span>
              <h4 className="font-display mt-2 text-base font-extrabold text-[#1E293B]">
                Corporate-Funded Resident Rewards &amp; Mega Tech Pool
              </h4>
              <p className="mt-1 text-xs font-semibold text-[#334155]">
                420+ families incentivized via CSR-backed Eco-Store rewards • 100% CPCB traceability
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-xl border-2 border-[#1E293B] bg-white px-3.5 py-2 text-xs font-extrabold text-[#1E293B]">
                ₹1,80,000 CSR Pool Funded
              </span>
              <span className="rounded-xl border-2 border-[#1E293B] bg-[#DCFCE7] px-3.5 py-2 text-xs font-extrabold text-[#15803D]">
                128 Tech Rewards Unlocked
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[#1E293B] bg-white px-4 py-3 text-xs">
          <span className="font-medium text-[#1E293B]/80">
            Status: <strong className="text-[#1E293B]">Ready for CPCB EPR Portal Settlement</strong>
          </span>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 font-semibold text-[#1E293B] hover:underline"
          >
            <Download className="h-3.5 w-3.5" />
            Download Audit CSV
          </button>
        </div>
      </div>
    </div>
  );
}
