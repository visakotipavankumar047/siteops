import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface DerivedInsight {
  id: string;
  title: string;
  metric: string;
  detail: string;
  actionLabel: string;
  href: string;
  tone: "warning" | "info";
}

interface OperationalInsightsProps {
  insights: DerivedInsight[];
}

export function OperationalInsights({ insights }: OperationalInsightsProps) {
  return (
    <section
      aria-labelledby="insights-heading"
      className="an-item border border-site-rule bg-site-white p-5"
    >
      <div className="border-b border-site-rule pb-4 mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 id="insights-heading" className="text-sm font-semibold text-site-ink">
            Operational insights
          </h2>
          <p className="text-xs text-site-ink-muted mt-0.5">
            Deterministically computed from the active dataset filters
          </p>
        </div>
        <span className="font-mono text-[11px] text-site-ink-muted">
          {insights.length} findings
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
        {insights.map((insight) => (
          <article
            key={insight.id}
            className={`border p-4 flex flex-col justify-between ${
              insight.tone === "warning"
                ? "border-site-danger/25 bg-site-danger-soft/35"
                : "border-site-rule bg-site-ivory"
            }`}
          >
            <div>
              <span className="font-mono text-xs font-medium text-site-forest">
                {insight.metric}
              </span>
              <h3 className="mt-2 text-[13px] font-semibold text-site-ink leading-snug">
                {insight.title}
              </h3>
              <p className="mt-1.5 text-xs text-site-ink-muted leading-relaxed">
                {insight.detail}
              </p>
            </div>

            <Link
              href={insight.href}
              className="mt-4 pt-2.5 border-t border-site-rule inline-flex items-center justify-between text-xs font-medium text-site-forest hover:text-site-forest-deep"
            >
              <span>{insight.actionLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
