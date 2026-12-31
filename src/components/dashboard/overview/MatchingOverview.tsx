import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { MatchingStage } from "@/data/dashboard-overview";

interface MatchingOverviewProps {
  stages: MatchingStage[];
}

export function MatchingOverview({ stages }: MatchingOverviewProps) {
  const max = Math.max(...stages.map((s) => s.count), 1);

  return (
    <section
      aria-labelledby="matching-heading"
      className="ov-item border border-site-rule bg-site-white p-5 flex flex-col justify-between h-full"
    >
      <div>
        <div className="flex items-start justify-between gap-3 border-b border-site-rule pb-4 mb-5">
          <div>
            <h2 id="matching-heading" className="text-sm font-semibold text-site-ink">
              Marketplace matching
            </h2>
            <p className="text-xs text-site-ink-muted mt-0.5">
              Pipeline from open requirement to confirmed assignment
            </p>
          </div>
          <Link
            href="/dashboard/matching"
            className="inline-flex items-center gap-1 text-xs font-medium text-site-forest hover:text-site-forest-deep shrink-0"
          >
            <span>Open</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="space-y-4">
          {stages.map((stage, idx) => {
            const widthPct = Math.max(18, Math.round((stage.count / max) * 100));
            const barTone =
              idx === 3
                ? "bg-site-forest"
                : idx === 2
                  ? "bg-site-sage"
                  : idx === 1
                    ? "bg-site-ink/75"
                    : "bg-site-ink-muted/45";
            return (
              <div key={stage.label}>
                <div className="flex items-baseline justify-between gap-2 text-xs mb-1.5">
                  <span className="font-medium text-site-ink">{stage.label}</span>
                  <span className="font-mono font-medium text-site-ink tabular-nums">
                    {stage.count}
                  </span>
                </div>
                <div className="h-2.5 w-full bg-site-ivory-warm border border-site-rule">
                  <div
                    className={`h-full ${barTone} transition-[width] duration-300`}
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
                <p className="mt-1 text-[11px] text-site-ink-muted">{stage.note}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
