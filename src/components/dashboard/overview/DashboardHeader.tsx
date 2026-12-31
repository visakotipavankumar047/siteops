"use client";

import { Plus, UserPlus } from "lucide-react";
import type { DateRangeKey } from "@/data/dashboard-overview";

interface DashboardHeaderProps {
  dateRange: DateRangeKey;
  onDateRangeChange: (range: DateRangeKey) => void;
  onOpenCreateProject: () => void;
  onOpenAddSubcontractor: () => void;
}

const RANGE_OPTIONS: Array<{ key: DateRangeKey; label: string }> = [
  { key: "7d", label: "7D" },
  { key: "30d", label: "30D" },
  { key: "90d", label: "90D" },
];

export function DashboardHeader({
  dateRange,
  onDateRangeChange,
  onOpenCreateProject,
  onOpenAddSubcontractor,
}: DashboardHeaderProps) {
  return (
    <header className="ov-item border-b border-site-rule pb-6 flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-3 text-xs text-site-ink-muted mb-2">
          <span className="font-mono">Thu, 31 Dec 2026</span>
          <span aria-hidden="true" className="h-3 w-px bg-site-rule" />
          <span className="text-site-forest font-medium">
            DACH Commercial · Active workspace
          </span>
        </div>
        <h1 className="text-[clamp(1.75rem,2.6vw,2.35rem)] font-medium leading-[1.08] tracking-[-0.03em] text-site-ink">
          Operations overview
        </h1>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {/* Date range selector */}
        <div
          role="group"
          aria-label="Date range filter"
          className="inline-flex border border-site-rule bg-site-white p-0.5"
        >
          {RANGE_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => onDateRangeChange(opt.key)}
              aria-pressed={dateRange === opt.key}
              className={`px-3 py-1.5 font-mono text-xs transition-colors duration-150 cursor-pointer ${
                dateRange === opt.key
                  ? "bg-site-forest text-site-ivory font-medium"
                  : "text-site-ink-muted hover:text-site-ink"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpenAddSubcontractor}
          className="inline-flex items-center gap-1.5 border border-site-rule bg-site-white px-3.5 py-2 text-xs font-medium text-site-ink hover:border-site-forest hover:text-site-forest transition-colors duration-150 cursor-pointer"
        >
          <UserPlus className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>Add Subcontractor</span>
        </button>

        <button
          type="button"
          onClick={onOpenCreateProject}
          className="inline-flex items-center gap-1.5 bg-site-forest px-4 py-2 text-xs font-medium text-site-ivory hover:bg-site-forest-deep transition-colors duration-150 cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
          <span>Create Project</span>
        </button>
      </div>
    </header>
  );
}
