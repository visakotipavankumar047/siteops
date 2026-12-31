"use client";

import { Download, RotateCcw } from "lucide-react";
import { FilterSelect } from "@/components/ui/FilterSelect";
import {
  GERMAN_CITIES,
  TRADE_CATEGORIES,
  type AnalyticsProject,
  type AnalyticsRange,
  type GermanCity,
  type TradeCategory,
} from "@/data/analytics-data";

export interface AnalyticsFilterState {
  range: AnalyticsRange;
  comparePrevious: boolean;
  projectId: string;
  trade: "All" | TradeCategory;
  city: "All" | GermanCity;
}

interface AnalyticsFiltersProps {
  filters: AnalyticsFilterState;
  projects: AnalyticsProject[];
  onChange: (next: AnalyticsFilterState) => void;
  onReset: () => void;
  onExport: () => void;
}

const RANGES: Array<{ key: AnalyticsRange; label: string }> = [
  { key: "7d", label: "7D" },
  { key: "30d", label: "30D" },
  { key: "90d", label: "90D" },
];

export function AnalyticsFilters({
  filters,
  projects,
  onChange,
  onReset,
  onExport,
}: AnalyticsFiltersProps) {
  const hasActiveFilter =
    filters.projectId !== "All" ||
    filters.trade !== "All" ||
    filters.city !== "All" ||
    filters.range !== "30d";

  return (
    <header className="an-item border-b border-site-rule pb-6 space-y-5">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="font-mono text-xs text-site-forest mb-1.5">
            Marketplace Intelligence
          </p>
          <h1 className="text-[clamp(1.75rem,2.6vw,2.35rem)] font-medium leading-[1.08] tracking-[-0.03em] text-site-ink">
            Analytics
          </h1>
          <p className="mt-1.5 text-sm text-site-ink-muted">
            Deterministic performance metrics derived from synthetic operations data.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Date range */}
          <div
            role="group"
            aria-label="Analytics date range"
            className="inline-flex border border-site-rule bg-site-white p-0.5"
          >
            {RANGES.map((r) => (
              <button
                key={r.key}
                type="button"
                aria-pressed={filters.range === r.key}
                onClick={() => onChange({ ...filters, range: r.key })}
                className={`px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  filters.range === r.key
                    ? "bg-site-forest text-site-ivory font-medium"
                    : "text-site-ink-muted hover:text-site-ink"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-pressed={filters.comparePrevious}
            onClick={() =>
              onChange({ ...filters, comparePrevious: !filters.comparePrevious })
            }
            className={`border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
              filters.comparePrevious
                ? "border-site-forest bg-site-sage-soft text-site-forest"
                : "border-site-rule bg-site-white text-site-ink-muted hover:text-site-ink"
            }`}
          >
            Compare previous
          </button>

          <button
            type="button"
            onClick={onExport}
            className="inline-flex items-center gap-1.5 bg-site-forest px-4 py-2 text-xs font-medium text-site-ivory hover:bg-site-forest-deep transition-colors cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Shared cross-filter bar */}
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <FilterSelect
          label="Project"
          value={filters.projectId}
          minWidthClass="min-w-48"
          options={[
            { value: "All", label: "All projects" },
            ...projects.map((p) => ({ value: p.id, label: p.name })),
          ]}
          onChange={(projectId) => onChange({ ...filters, projectId })}
        />

        <FilterSelect
          label="Trade"
          value={filters.trade}
          minWidthClass="min-w-36"
          options={[
            { value: "All", label: "All trades" },
            ...TRADE_CATEGORIES.map((t) => ({ value: t, label: t })),
          ]}
          onChange={(trade) =>
            onChange({ ...filters, trade: trade as "All" | TradeCategory })
          }
        />

        <FilterSelect
          label="Location"
          value={filters.city}
          minWidthClass="min-w-36"
          options={[
            { value: "All", label: "All regions" },
            ...GERMAN_CITIES.map((c) => ({ value: c, label: c })),
          ]}
          onChange={(city) =>
            onChange({ ...filters, city: city as "All" | GermanCity })
          }
        />

        {hasActiveFilter && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-medium text-site-forest hover:text-site-forest-deep cursor-pointer ml-auto"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset filters</span>
          </button>
        )}
      </div>
    </header>
  );
}
