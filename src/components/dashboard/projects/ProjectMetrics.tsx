"use client";

import type {
  ProjectMetricsSummary,
  ProjectStatus,
} from "@/data/projects";

interface ProjectMetricsProps {
  metrics: ProjectMetricsSummary;
  activeStatus: "All" | ProjectStatus;
  onSelectStatus: (status: "All" | ProjectStatus) => void;
}

export function ProjectMetrics({
  metrics,
  activeStatus,
  onSelectStatus,
}: ProjectMetricsProps) {
  const items: Array<{ label: string; value: number; filter: "All" | ProjectStatus }> = [
    { label: "Total projects", value: metrics.total, filter: "All" },
    { label: "Active", value: metrics.active, filter: "Active" },
    { label: "Upcoming", value: metrics.upcoming, filter: "Upcoming" },
    { label: "Completed", value: metrics.completed, filter: "Completed" },
    { label: "Requiring subs", value: metrics.needsSubs, filter: "Needs subcontractors" },
    { label: "At risk", value: metrics.atRisk, filter: "At risk" },
  ];

  return (
    <section
      aria-label="Project operational metrics"
      className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 border border-site-rule bg-site-white divide-y sm:divide-y-0 sm:divide-x divide-site-rule"
    >
      {items.map((item) => {
        const isActive = activeStatus === item.filter;
        return (
          <button
            key={item.label}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectStatus(item.filter)}
            className={`px-4 py-3 text-left transition-colors cursor-pointer ${
              isActive ? "bg-site-sage-soft/65" : "hover:bg-site-ivory"
            }`}
          >
            <p className="text-[11px] font-medium text-site-ink-muted truncate">
              {item.label}
            </p>
            <p
              className={`mt-1 text-xl font-medium tabular-nums ${
                item.filter === "At risk" && item.value > 0
                  ? "text-site-danger"
                  : isActive
                    ? "text-site-forest"
                    : "text-site-ink"
              }`}
            >
              {item.value}
            </p>
          </button>
        );
      })}
    </section>
  );
}
