"use client";

import type { GermanCity } from "@/data/analytics-data";

export interface RegionalRow {
  city: GermanCity;
  activeProjects: number;
  available: number;
  required: number;
  fulfillmentPct: number;
  matchSuccessPct: number;
}

interface RegionalPerformanceProps {
  regions: RegionalRow[];
  selectedCity: "All" | GermanCity;
  onSelectCity: (city: "All" | GermanCity) => void;
}

export function RegionalPerformance({
  regions,
  selectedCity,
  onSelectCity,
}: RegionalPerformanceProps) {
  return (
    <section
      aria-labelledby="regional-heading"
      className="an-item border border-site-rule bg-site-white p-5 flex flex-col h-full"
    >
      <div className="border-b border-site-rule pb-4 mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 id="regional-heading" className="text-sm font-semibold text-site-ink">
            Regional performance
          </h2>
          <p className="text-xs text-site-ink-muted mt-0.5">
            German construction markets · click a city to filter
          </p>
        </div>
        {selectedCity !== "All" && (
          <button
            type="button"
            onClick={() => onSelectCity("All")}
            className="text-xs font-medium text-site-forest hover:text-site-forest-deep cursor-pointer"
          >
            Show all
          </button>
        )}
      </div>

      <ul className="space-y-3">
        {regions.map((row) => {
          const isSelected = selectedCity === row.city;
          return (
            <li key={row.city}>
              <button
                type="button"
                onClick={() =>
                  onSelectCity(isSelected ? "All" : row.city)
                }
                className={`w-full text-left border p-3 transition-colors cursor-pointer ${
                  isSelected
                    ? "border-site-forest bg-site-sage-soft/45"
                    : "border-site-rule bg-site-ivory/60 hover:border-site-forest/50"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                  <span className="font-semibold text-site-ink">{row.city}</span>
                  <span className="font-mono text-[11px] text-site-ink-muted">
                    {row.activeProjects} projects · {row.available}/{row.required} supply
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 flex-1 bg-site-white border border-site-rule">
                    <div
                      className={`h-full ${
                        row.fulfillmentPct < 78
                          ? "bg-site-danger/75"
                          : "bg-site-forest"
                      }`}
                      style={{ width: `${row.fulfillmentPct}%` }}
                    />
                  </div>
                  <span className="font-mono text-[11px] text-site-ink w-10 text-right tabular-nums">
                    {row.fulfillmentPct}%
                  </span>
                </div>
                <p className="mt-1 text-[10px] text-site-ink-muted">
                  Match success: {row.matchSuccessPct}%
                </p>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
