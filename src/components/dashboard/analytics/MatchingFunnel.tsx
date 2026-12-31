"use client";

import { useState } from "react";

interface FunnelStage {
  id: string;
  label: string;
  count: number;
  note: string;
}

interface MatchingFunnelProps {
  stages: FunnelStage[];
}

export function MatchingFunnel({ stages }: MatchingFunnelProps) {
  const [selectedId, setSelectedId] = useState(stages[0]?.id ?? "");
  const topCount = Math.max(stages[0]?.count ?? 1, 1);
  const overallEfficiency =
    stages.length >= 2
      ? Math.round((stages[stages.length - 1].count / topCount) * 100)
      : 0;

  const selectedStage =
    stages.find((s) => s.id === selectedId) ?? stages[0];

  return (
    <section
      aria-labelledby="funnel-heading"
      className="an-item border border-site-rule bg-site-white p-5 flex flex-col justify-between h-full"
    >
      <div>
        <div className="flex items-start justify-between gap-3 border-b border-site-rule pb-4 mb-5">
          <div>
            <h2 id="funnel-heading" className="text-sm font-semibold text-site-ink">
              Matching funnel
            </h2>
            <p className="text-xs text-site-ink-muted mt-0.5">
              Click any stage to inspect conversion and drop-off
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="font-mono text-sm font-semibold text-site-forest">
              {overallEfficiency}%
            </p>
            <p className="text-[10px] text-site-ink-muted">Efficiency</p>
          </div>
        </div>

        <div className="space-y-3">
          {stages.map((stage, idx) => {
            const pctOfTop = Math.max(
              14,
              Math.round((stage.count / topCount) * 100)
            );
            const prevCount = idx === 0 ? stage.count : stages[idx - 1].count;
            const conv =
              prevCount > 0 ? Math.round((stage.count / prevCount) * 100) : 0;
            const dropOff = 100 - conv;
            const isSelected = stage.id === selectedStage?.id;

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelectedId(stage.id)}
                className={`w-full text-left border p-3 transition-colors cursor-pointer ${
                  isSelected
                    ? "border-site-forest bg-site-sage-soft/45"
                    : "border-site-rule bg-site-ivory hover:border-site-forest/50"
                }`}
              >
                <div className="flex items-baseline justify-between gap-2 text-xs mb-1.5">
                  <span className="font-medium text-site-ink">{stage.label}</span>
                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    <span className="text-site-ink font-semibold tabular-nums">
                      {stage.count}
                    </span>
                    {idx > 0 && (
                      <span className="text-site-forest">{conv}% conv</span>
                    )}
                  </div>
                </div>
                <div className="h-2.5 w-full bg-site-white border border-site-rule">
                  <div
                    className={`h-full transition-[width] duration-300 ${
                      idx === stages.length - 1
                        ? "bg-site-forest"
                        : idx === 2
                          ? "bg-site-sage"
                          : "bg-site-ink/75"
                    }`}
                    style={{ width: `${pctOfTop}%` }}
                  />
                </div>
                {idx > 0 && (
                  <p className="mt-1 text-[10px] text-site-ink-muted">
                    {dropOff}% drop-off from {stages[idx - 1].label.toLowerCase()}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {selectedStage && (
        <div className="mt-4 pt-3 border-t border-site-rule text-xs text-site-ink-muted">
          <span className="font-medium text-site-ink">{selectedStage.label}:</span>{" "}
          {selectedStage.note}
        </div>
      )}
    </section>
  );
}
