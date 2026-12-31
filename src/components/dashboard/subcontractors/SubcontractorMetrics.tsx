"use client";

import type { DirectoryMetrics } from "@/data/subcontractors";

export type MetricQuickFilter =
  | "all"
  | "verified"
  | "available"
  | "assigned"
  | "pending"
  | "compliance";

interface SubcontractorMetricsProps {
  metrics: DirectoryMetrics;
  activeQuick: MetricQuickFilter | null;
  onSelect: (key: MetricQuickFilter) => void;
}

export function SubcontractorMetrics({
  metrics,
  activeQuick,
  onSelect,
}: SubcontractorMetricsProps) {
  const items: Array<{ key: MetricQuickFilter; label: string; value: number }> = [
    { key: "all", label: "Total subcontractors", value: metrics.total },
    { key: "verified", label: "Verified", value: metrics.verified },
    { key: "available", label: "Available", value: metrics.available },
    { key: "assigned", label: "Currently assigned", value: metrics.assigned },
    { key: "pending", label: "Pending verification", value: metrics.pending },
    { key: "compliance", label: "Compliance issues", value: metrics.complianceIssues },
  ];

  return (
    <section
      aria-label="Directory summary metrics"
      className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 border border-site-rule bg-site-white divide-y sm:divide-y-0 sm:divide-x divide-site-rule"
    >
      {items.map((item) => {
        const isActive = activeQuick === item.key;
        return (
          <button
            key={item.key}
            type="button"
            onClick={() => onSelect(item.key)}
            aria-pressed={isActive}
            className={`px-4 py-3 text-left transition-colors duration-150 cursor-pointer ${
              isActive
                ? "bg-site-sage-soft/65"
                : "hover:bg-site-ivory"
            }`}
          >
            <p className="text-[11px] font-medium text-site-ink-muted truncate">
              {item.label}
            </p>
            <p
              className={`mt-1 text-xl font-medium tracking-tight tabular-nums ${
                item.key === "compliance" && item.value > 0
                  ? "text-site-danger"
                  : isActive
                    ? "text-site-forest"
                    : "text-site-ink"
              }`}
            >
              {item.value.toLocaleString()}
            </p>
          </button>
        );
      })}
    </section>
  );
}
