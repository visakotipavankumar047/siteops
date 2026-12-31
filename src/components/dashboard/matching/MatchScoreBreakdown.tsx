"use client";

import { AlertTriangle, CheckCircle2, ArrowRight } from "lucide-react";
import {
  PIPELINE_STAGES,
  type MatchCandidate,
  type PipelineStatus,
} from "@/lib/matching-engine";
import {
  ComplianceStatus,
  VerificationStatus,
} from "@/components/dashboard/subcontractors/StatusBadges";

interface MatchScoreBreakdownProps {
  candidate: MatchCandidate | null;
  pipelineStatus: PipelineStatus;
  onAdvancePipeline: (status: PipelineStatus) => void;
  onOpenAssign: () => void;
}

const WEIGHT_ROWS: Array<{
  key: keyof MatchCandidate["breakdown"];
  label: string;
  weight: string;
}> = [
  { key: "trade", label: "Trade compatibility", weight: "30%" },
  { key: "availability", label: "Workforce availability", weight: "25%" },
  { key: "location", label: "Location suitability", weight: "20%" },
  { key: "compliance", label: "Compliance & certs", weight: "15%" },
  { key: "experience", label: "Relevant experience", weight: "10%" },
];

export function MatchScoreBreakdown({
  candidate,
  pipelineStatus,
  onAdvancePipeline,
  onOpenAssign,
}: MatchScoreBreakdownProps) {
  if (!candidate) {
    return (
      <div className="border border-site-rule bg-site-white p-6 h-full flex items-center justify-center text-center">
        <p className="text-xs text-site-ink-muted">
          Select a ranked subcontractor to inspect match scoring, eligibility and assignment details.
        </p>
      </div>
    );
  }

  const { record, breakdown, score, distanceKm, reasons, limitations } = candidate;

  return (
    <div className="border border-site-rule bg-site-white flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-site-rule p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-site-ink truncate">
              {record.companyName}
            </h2>
            <p className="text-xs text-site-ink-muted mt-0.5">
              {record.trade} · {record.location} ({distanceKm} km)
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-2xl font-medium tracking-tight text-site-forest tabular-nums leading-none">
              {score}
            </p>
            <p className="font-mono text-[10px] text-site-ink-muted mt-0.5">
              match score
            </p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <VerificationStatus state={record.verificationStatus} />
          <ComplianceStatus state={record.complianceStatus} />
        </div>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* Pipeline status progression */}
        <div>
          <p className="text-[11px] font-medium text-site-ink-muted mb-2">
            Pipeline status
          </p>
          <div className="flex flex-wrap gap-1">
            {PIPELINE_STAGES.map((stage) => (
              <button
                key={stage}
                type="button"
                onClick={() => onAdvancePipeline(stage)}
                className={`px-2 py-1 text-[10px] font-medium border transition-colors cursor-pointer ${
                  pipelineStatus === stage
                    ? "bg-site-forest text-site-ivory border-site-forest"
                    : "bg-site-ivory text-site-ink-muted border-site-rule hover:text-site-ink"
                }`}
              >
                {stage}
              </button>
            ))}
          </div>
        </div>

        {/* Component breakdown */}
        <div className="border-t border-site-rule pt-4 space-y-3">
          <p className="text-[11px] font-medium text-site-ink-muted">
            Deterministic score breakdown
          </p>
          {WEIGHT_ROWS.map(({ key, label, weight }) => (
            <div key={key}>
              <div className="flex items-baseline justify-between text-xs mb-1">
                <span className="text-site-ink">
                  {label}{" "}
                  <span className="font-mono text-[10px] text-site-ink-muted">
                    ({weight})
                  </span>
                </span>
                <span className="font-mono text-[11px] font-medium text-site-ink tabular-nums">
                  {breakdown[key]}
                </span>
              </div>
              <div className="h-1.5 w-full bg-site-ivory-warm border border-site-rule">
                <div
                  className="h-full bg-site-forest transition-[width] duration-300"
                  style={{ width: `${breakdown[key]}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Why recommended */}
        {reasons.length > 0 && (
          <div className="border-t border-site-rule pt-4">
            <p className="text-[11px] font-medium text-site-ink-muted mb-2">
              Eligibility &amp; fit signals
            </p>
            <ul className="space-y-1.5">
              {reasons.map((r) => (
                <li key={r} className="flex items-start gap-2 text-xs text-site-ink">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-site-forest mt-0.5" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Limitations */}
        {limitations.length > 0 && (
          <div className="border-t border-site-rule pt-4">
            <p className="text-[11px] font-medium text-site-ink-muted mb-2">
              Limitations to review
            </p>
            <ul className="space-y-1.5">
              {limitations.map((l) => (
                <li key={l} className="flex items-start gap-2 text-xs text-site-danger">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="text-[10px] leading-relaxed text-site-ink-muted border-t border-site-rule pt-3">
          Scores reflect weighted attribute compatibility only and do not guarantee site performance.
        </p>
      </div>

      {/* Action footer */}
      <div className="border-t border-site-rule bg-site-ivory p-3.5">
        <button
          type="button"
          onClick={onOpenAssign}
          className="w-full inline-flex items-center justify-center gap-2 bg-site-forest px-4 py-2.5 text-xs font-medium text-site-ivory hover:bg-site-forest-deep transition-colors cursor-pointer"
        >
          <span>Assign workers to project</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
