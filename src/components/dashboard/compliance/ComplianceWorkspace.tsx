"use client";

import { useMemo, useState } from "react";
import { Download, FilePlus2, Search, ShieldCheck } from "lucide-react";
import { FilterSelect } from "@/components/ui/FilterSelect";
import { GERMAN_LOCATIONS, TRADE_TYPES } from "@/data/subcontractors";
import {
  DEFAULT_COMPLIANCE_RULES,
  exportComplianceCsv,
  generateComplianceRecords,
  type ComplianceRecord,
  type ComplianceRecordStatus,
} from "@/data/compliance";
import { ExpirationTimeline } from "./ExpirationTimeline";
import { ComplianceTable } from "./ComplianceTable";
import { ComplianceDetailDrawer } from "./ComplianceDetailDrawer";
import { RequestDocumentsModal } from "./RequestDocumentsModal";

const RISK_CATEGORIES: ComplianceRecordStatus[] = [
  "Compliant",
  "Expiring soon",
  "Pending verification",
  "Missing documentation",
  "Non-compliant",
];

export function ComplianceWorkspace() {
  const [records, setRecords] = useState<ComplianceRecord[]>(() =>
    generateComplianceRecords(160)
  );
  const [statusFilter, setStatusFilter] = useState<"All" | ComplianceRecordStatus>("All");
  const [tradeFilter, setTradeFilter] = useState("All");
  const [cityFilter, setCityFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<ComplianceRecord | null>(null);
  const [reqOpen, setReqOpen] = useState(false);
  const [reqCompany, setReqCompany] = useState("");
  const [rules, setRules] = useState(DEFAULT_COMPLIANCE_RULES);
  const [notice, setNotice] = useState<string | null>(null);

  const flash = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice((p) => (p === msg ? null : p)), 3500);
  };

  const metrics = useMemo(() => {
    const total = records.length;
    const compliant = records.filter((r) => r.complianceStatus === "Compliant").length;
    const missing = records.filter((r) => r.complianceStatus === "Missing documentation").length;
    const expiring30 = records.filter(
      (r) => r.complianceStatus === "Expiring soon" && r.daysUntilExpiry <= 30
    ).length;
    const expired = records.filter((r) => r.complianceStatus === "Non-compliant").length;
    const pending = records.filter((r) => r.complianceStatus === "Pending verification").length;
    const rate = total > 0 ? Math.round((compliant / total) * 100) : 0;
    return { rate, compliant, missing, expiring30, expired, pending };
  }, [records]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return records.filter((r) => {
      if (statusFilter !== "All" && r.complianceStatus !== statusFilter) return false;
      if (tradeFilter !== "All" && r.trade !== tradeFilter) return false;
      if (cityFilter !== "All" && r.location !== cityFilter) return false;
      if (q) {
        const hay = `${r.companyName} ${r.certType} ${r.projectName} ${r.docRef}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [records, statusFilter, tradeFilter, cityFilter, search]);

  const handleMarkVerified = (rec: ComplianceRecord) => {
    setRecords((prev) =>
      prev.map((r) =>
        r.id === rec.id
          ? { ...r, complianceStatus: "Compliant", verificationStatus: "Verified" }
          : r
      )
    );
    setSelected(null);
    flash(`Marked ${rec.companyName} — ${rec.certType} as verified.`);
  };

  return (
    <div className="p-5 sm:p-6 lg:p-8 max-w-360 mx-auto space-y-5">
      <header className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between border-b border-site-rule pb-5">
        <div>
          <p className="font-mono text-xs text-site-forest mb-1.5">
            Risk &amp; Verification Control
          </p>
          <h1 className="text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium tracking-[-0.03em] text-site-ink">
            Compliance
          </h1>
          <p className="mt-1 text-sm text-site-ink-muted">
            Monitor subcontractor certifications, expirations and configurable project rules (demo data).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              exportComplianceCsv(filtered);
              flash(`Exported ${filtered.length} compliance records.`);
            }}
            className="inline-flex h-9 items-center gap-1.5 border border-site-rule bg-site-white px-3.5 text-xs font-medium text-site-ink hover:border-site-forest cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Generate Report</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setReqCompany("");
              setReqOpen(true);
            }}
            className="inline-flex h-9 items-center gap-1.5 bg-site-forest px-4 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
          >
            <FilePlus2 className="h-3.5 w-3.5" />
            <span>Request Documents</span>
          </button>
        </div>
      </header>

      {notice && (
        <div role="status" className="border border-site-forest/30 bg-site-sage-soft px-4 py-2.5 text-xs font-medium text-site-forest">
          {notice}
        </div>
      )}

      {/* Clickable metrics strip */}
      <section className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 border border-site-rule bg-site-white divide-y sm:divide-y-0 sm:divide-x divide-site-rule">
        {[
          { label: "Compliance rate", value: `${metrics.rate}%`, filter: "All" as const },
          { label: "Compliant", value: metrics.compliant, filter: "Compliant" as const },
          { label: "Missing docs", value: metrics.missing, filter: "Missing documentation" as const },
          { label: "Expiring 30d", value: metrics.expiring30, filter: "Expiring soon" as const },
          { label: "Non-compliant", value: metrics.expired, filter: "Non-compliant" as const },
          { label: "Pending review", value: metrics.pending, filter: "Pending verification" as const },
        ].map((m) => (
          <button
            key={m.label}
            type="button"
            onClick={() => setStatusFilter(m.filter)}
            aria-pressed={statusFilter === m.filter}
            className={`px-4 py-3 text-left transition-colors cursor-pointer ${
              statusFilter === m.filter ? "bg-site-sage-soft/65" : "hover:bg-site-ivory"
            }`}
          >
            <p className="text-[11px] font-medium text-site-ink-muted truncate">{m.label}</p>
            <p
              className={`mt-1 text-xl font-medium tabular-nums ${
                (m.filter === "Non-compliant" || m.filter === "Missing documentation")
                  ? "text-site-danger"
                  : "text-site-ink"
              }`}
            >
              {m.value}
            </p>
          </button>
        ))}
      </section>

      {/* Risk overview + Expiration timeline */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <div className="xl:col-span-5 border border-site-rule bg-site-white p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-site-ink border-b border-site-rule pb-4 mb-4">
              Compliance risk breakdown
            </h2>
            <div className="space-y-3.5">
              {RISK_CATEGORIES.map((cat) => {
                const count = records.filter((r) => r.complianceStatus === cat).length;
                const pct = Math.round((count / Math.max(records.length, 1)) * 100);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setStatusFilter(cat)}
                    className="w-full text-left group cursor-pointer"
                  >
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-site-ink group-hover:text-site-forest">
                        {cat}
                      </span>
                      <span className="font-mono text-site-ink-muted">
                        {count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full bg-site-ivory-warm border border-site-rule">
                      <div
                        className={`h-full ${
                          cat === "Non-compliant" || cat === "Missing documentation"
                            ? "bg-site-danger/75"
                            : cat === "Compliant"
                              ? "bg-site-forest"
                              : "bg-site-sage"
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-5 border-t border-site-rule pt-3 text-[11px] text-site-ink-muted">
            Select any risk category to filter the records table below.
          </p>
        </div>

        <div className="xl:col-span-7">
          <ExpirationTimeline records={records} onSelect={setSelected} />
        </div>
      </div>

      {/* Filters toolbar */}
      <div className="border border-site-rule bg-site-white p-3.5 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-52 max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-site-ink-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search company, cert, doc ref..."
            aria-label="Search compliance records"
            className="h-9 w-full border border-site-rule bg-site-ivory pl-9 pr-3 text-xs text-site-ink"
          />
        </div>

        <FilterSelect
          label="Status"
          value={statusFilter}
          minWidthClass="min-w-44"
          options={[
            { value: "All", label: "All statuses" },
            ...RISK_CATEGORIES.map((s) => ({ value: s, label: s })),
          ]}
          onChange={(v) => setStatusFilter(v as "All" | ComplianceRecordStatus)}
        />
        <FilterSelect
          label="Trade"
          value={tradeFilter}
          minWidthClass="min-w-36"
          options={[
            { value: "All", label: "All trades" },
            ...TRADE_TYPES.slice(0, 7).map((t) => ({ value: t, label: t })),
          ]}
          onChange={setTradeFilter}
        />
        <FilterSelect
          label="City"
          value={cityFilter}
          minWidthClass="min-w-32"
          options={[
            { value: "All", label: "All cities" },
            ...GERMAN_LOCATIONS.map((c) => ({ value: c, label: c })),
          ]}
          onChange={setCityFilter}
        />
      </div>

      <ComplianceTable records={filtered} onSelect={setSelected} />

      {/* Configurable demonstration rules */}
      <section className="border border-site-rule bg-site-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-site-rule pb-4 mb-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-site-forest" />
            <h2 className="text-sm font-semibold text-site-ink">
              Compliance requirements (demo rules)
            </h2>
          </div>
          <span className="text-[11px] text-site-ink-muted">
            Configurable demonstration rules — not legal compliance advice
          </span>
        </div>

        <div className="divide-y divide-site-rule text-xs">
          {rules.map((rule) => (
            <div key={rule.id} className="py-3 flex items-center justify-between gap-4">
              <div>
                <p className="font-medium text-site-ink">{rule.docType}</p>
                <p className="text-site-ink-muted">
                  Applies to: {rule.trade} · Alert window: {rule.expiryWindowDays}d
                </p>
              </div>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rule.mandatory}
                  onChange={() =>
                    setRules((prev) =>
                      prev.map((r) =>
                        r.id === rule.id ? { ...r, mandatory: !r.mandatory } : r
                      )
                    )
                  }
                  className="accent-site-forest"
                />
                <span className="text-site-ink-muted">
                  {rule.mandatory ? "Mandatory" : "Optional"}
                </span>
              </label>
            </div>
          ))}
        </div>
      </section>

      <ComplianceDetailDrawer
        record={selected}
        onClose={() => setSelected(null)}
        onMarkVerified={handleMarkVerified}
        onRequestDoc={(rec) => {
          setReqCompany(rec.companyName);
          setSelected(null);
          setReqOpen(true);
        }}
      />

      <RequestDocumentsModal
        open={reqOpen}
        defaultCompany={reqCompany}
        onClose={() => setReqOpen(false)}
        onSubmit={flash}
      />
    </div>
  );
}
