import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { OnboardingStage } from "@/data/dashboard-overview";

interface OnboardingPipelineProps {
  stages: OnboardingStage[];
}

export function OnboardingPipeline({ stages }: OnboardingPipelineProps) {
  return (
    <section
      aria-labelledby="onboarding-heading"
      className="ov-item border border-site-rule bg-site-white p-5"
    >
      <div className="flex items-center justify-between gap-3 border-b border-site-rule pb-4 mb-5">
        <div>
          <h2 id="onboarding-heading" className="text-sm font-semibold text-site-ink">
            Onboarding pipeline
          </h2>
          <p className="text-xs text-site-ink-muted mt-0.5">
            Subcontractor progression from intake to approved directory
          </p>
        </div>
        <Link
          href="/dashboard/onboarding"
          className="inline-flex items-center gap-1 text-xs font-medium text-site-forest hover:text-site-forest-deep"
        >
          <span>Open queue</span>
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {stages.map((stage, idx) => {
          const isFinal = idx === stages.length - 1;
          return (
            <Link
              key={stage.id}
              href={stage.href}
              className={`group border p-4 transition-colors duration-150 ${
                isFinal
                  ? "border-site-forest/30 bg-site-sage-soft/45 hover:border-site-forest"
                  : "border-site-rule bg-site-ivory hover:border-site-forest"
              }`}
            >
              <div className="flex items-center justify-between text-[11px] text-site-ink-muted mb-2">
                <span className="font-mono">0{idx + 1}</span>
                {idx < stages.length - 1 && (
                  <ArrowRight className="h-3 w-3 text-site-ink-muted/60" />
                )}
              </div>
              <p className="text-2xl font-medium tracking-tight text-site-ink tabular-nums">
                {stage.count}
              </p>
              <p className="mt-1 text-xs font-medium text-site-ink group-hover:text-site-forest transition-colors">
                {stage.label}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
