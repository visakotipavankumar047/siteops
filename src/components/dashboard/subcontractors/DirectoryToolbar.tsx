"use client";

import { type RefObject } from "react";
import {
  Search,
  SlidersHorizontal,
  LayoutList,
  LayoutGrid,
  X,
  Columns3,
} from "lucide-react";
import { FilterSelect } from "@/components/ui/FilterSelect";
import {
  AVAILABILITY_STATES,
  GERMAN_LOCATIONS,
  TRADE_TYPES,
  VERIFICATION_STATES,
  type AvailabilityState,
  type DirectoryFilters,
  type GermanLocation,
  type SortKey,
  type TradeType,
  type VerificationState,
} from "@/data/subcontractors";

export interface DirectoryColumnOption {
  id: string;
  label: string;
  visible: boolean;
}

interface DirectoryToolbarProps {
  searchRef: RefObject<HTMLInputElement | null>;
  searchValue: string;
  onSearchChange: (val: string) => void;
  filters: DirectoryFilters;
  onUpdateFilter: <K extends keyof DirectoryFilters>(
    key: K,
    val: DirectoryFilters[K]
  ) => void;
  onClearFilters: () => void;
  onOpenAdvanced: () => void;
  viewMode: "table" | "grid";
  onViewModeChange: (mode: "table" | "grid") => void;
  density: "compact" | "comfortable";
  onDensityChange: (density: "compact" | "comfortable") => void;
  sortBy: SortKey;
  onSortByChange: (key: SortKey) => void;
  columns: DirectoryColumnOption[];
  onToggleColumn: (id: string) => void;
  showColMenu: boolean;
  onToggleColMenu: () => void;
  resultCount: number;
}

const SORT_OPTIONS: Array<{ value: SortKey; label: string }> = [
  { value: "companyName", label: "Company name" },
  { value: "rating", label: "Rating" },
  { value: "availableWorkers", label: "Available workers" },
  { value: "workforceSize", label: "Workforce size" },
  { value: "activeProjects", label: "Active projects" },
  { value: "lastActivityDays", label: "Recent activity" },
];

export function DirectoryToolbar({
  searchRef,
  searchValue,
  onSearchChange,
  filters,
  onUpdateFilter,
  onClearFilters,
  onOpenAdvanced,
  viewMode,
  onViewModeChange,
  density,
  onDensityChange,
  sortBy,
  onSortByChange,
  columns,
  onToggleColumn,
  showColMenu,
  onToggleColMenu,
  resultCount,
}: DirectoryToolbarProps) {
  const activeChips: Array<{ key: keyof DirectoryFilters; label: string; clearVal: DirectoryFilters[keyof DirectoryFilters] }> = [];

  if (filters.trade !== "All")
    activeChips.push({ key: "trade", label: `Trade: ${filters.trade}`, clearVal: "All" });
  if (filters.location !== "All")
    activeChips.push({ key: "location", label: `City: ${filters.location}`, clearVal: "All" });
  if (filters.verification !== "All")
    activeChips.push({ key: "verification", label: filters.verification, clearVal: "All" });
  if (filters.availability !== "All")
    activeChips.push({ key: "availability", label: filters.availability, clearVal: "All" });
  if (filters.compliance !== "All")
    activeChips.push({ key: "compliance", label: `Compliance: ${filters.compliance}`, clearVal: "All" });
  if (filters.companySize !== "All")
    activeChips.push({ key: "companySize", label: filters.companySize, clearVal: "All" });
  if (filters.minAvailableWorkers > 0)
    activeChips.push({ key: "minAvailableWorkers", label: `≥${filters.minAvailableWorkers} available`, clearVal: 0 });
  if (filters.minRating > 0)
    activeChips.push({ key: "minRating", label: `≥${filters.minRating}★`, clearVal: 0 });
  if (filters.minExperience > 0)
    activeChips.push({ key: "minExperience", label: `≥${filters.minExperience}y exp`, clearVal: 0 });
  if (filters.companyQuery)
    activeChips.push({ key: "companyQuery", label: `Name: ${filters.companyQuery}`, clearVal: "" });
  if (filters.availableBefore)
    activeChips.push({ key: "availableBefore", label: `Avail ≤ ${filters.availableBefore}`, clearVal: "" });
  if (filters.registeredAfter)
    activeChips.push({ key: "registeredAfter", label: `Reg ≥ ${filters.registeredAfter}`, clearVal: "" });

  const hasAnyFilter = activeChips.length > 0 || searchValue.trim().length > 0;

  return (
    <div className="space-y-3 border border-site-rule bg-site-white p-3.5">
      {/* Row 1: Search, Filters button, View/Density/Columns */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-56 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-site-ink-muted" />
          <input
            ref={searchRef}
            type="search"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search company, trade, city, ID..."
            aria-label="Search subcontractors"
            className="h-9 w-full border border-site-rule bg-site-ivory pl-9 pr-12 text-xs text-site-ink placeholder:text-site-ink-muted/70 focus-visible:outline-2 focus-visible:outline-site-forest"
          />
          <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 border border-site-rule bg-site-white px-1.5 py-0.5 font-mono text-[10px] text-site-ink-muted">
            /
          </kbd>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] text-site-ink-muted mr-1 hidden sm:inline">
            {resultCount.toLocaleString()} results
          </span>

          <button
            type="button"
            onClick={onOpenAdvanced}
            className="inline-flex h-9 items-center gap-1.5 border border-site-rule bg-site-white px-3 text-xs font-medium text-site-ink hover:border-site-forest cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Filters</span>
            {activeChips.length > 0 && (
              <span className="bg-site-forest text-site-ivory px-1.5 py-0.5 font-mono text-[10px] leading-none">
                {activeChips.length}
              </span>
            )}
          </button>

          {viewMode === "table" && (
            <>
              <button
                type="button"
                onClick={() =>
                  onDensityChange(density === "compact" ? "comfortable" : "compact")
                }
                className="inline-flex h-9 items-center border border-site-rule bg-site-white px-2.5 text-xs text-site-ink-muted hover:text-site-ink cursor-pointer"
              >
                {density === "compact" ? "Compact" : "Comfortable"}
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={onToggleColMenu}
                  aria-expanded={showColMenu}
                  aria-label="Toggle visible columns"
                  className="inline-flex h-9 items-center gap-1.5 border border-site-rule bg-site-white px-2.5 text-xs font-medium text-site-ink hover:border-site-forest cursor-pointer"
                >
                  <Columns3 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Columns</span>
                </button>

                {showColMenu && (
                  <div className="absolute right-0 top-full z-40 mt-1.5 w-48 border border-site-rule bg-site-white p-2 shadow-[0_12px_28px_rgba(23,28,25,0.10)]">
                    {columns.map((col) => (
                      <label
                        key={col.id}
                        className="flex items-center gap-2 px-2 py-1.5 text-xs text-site-ink hover:bg-site-ivory cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={col.visible}
                          onChange={() => onToggleColumn(col.id)}
                          className="accent-site-forest"
                        />
                        <span>{col.label}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {/* View mode toggle */}
          <div
            role="group"
            aria-label="Directory view mode"
            className="inline-flex h-9 border border-site-rule bg-site-ivory p-0.5"
          >
            <button
              type="button"
              onClick={() => onViewModeChange("table")}
              aria-pressed={viewMode === "table"}
              aria-label="Table view"
              className={`px-2 transition-colors cursor-pointer ${
                viewMode === "table"
                  ? "bg-site-forest text-site-ivory"
                  : "text-site-ink-muted hover:text-site-ink"
              }`}
            >
              <LayoutList className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange("grid")}
              aria-pressed={viewMode === "grid"}
              aria-label="Grid view"
              className={`px-2 transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? "bg-site-forest text-site-ivory"
                  : "text-site-ink-muted hover:text-site-ink"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Row 2: Custom FilterSelect quick dropdowns */}
      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-site-rule">
        <FilterSelect
          label="Trade"
          value={filters.trade}
          minWidthClass="min-w-36"
          options={[
            { value: "All", label: "All trades" },
            ...TRADE_TYPES.map((t) => ({ value: t, label: t })),
          ]}
          onChange={(v) => onUpdateFilter("trade", v as "All" | TradeType)}
        />
        <FilterSelect
          label="City"
          value={filters.location}
          minWidthClass="min-w-32"
          options={[
            { value: "All", label: "All cities" },
            ...GERMAN_LOCATIONS.map((c) => ({ value: c, label: c })),
          ]}
          onChange={(v) =>
            onUpdateFilter("location", v as "All" | GermanLocation)
          }
        />
        <FilterSelect
          label="Verification"
          value={filters.verification}
          minWidthClass="min-w-40"
          options={[
            { value: "All", label: "All states" },
            ...VERIFICATION_STATES.map((s) => ({ value: s, label: s })),
          ]}
          onChange={(v) =>
            onUpdateFilter("verification", v as "All" | VerificationState)
          }
        />
        <FilterSelect
          label="Availability"
          value={filters.availability}
          minWidthClass="min-w-40"
          options={[
            { value: "All", label: "All states" },
            ...AVAILABILITY_STATES.map((s) => ({ value: s, label: s })),
          ]}
          onChange={(v) =>
            onUpdateFilter("availability", v as "All" | AvailabilityState)
          }
        />
        <FilterSelect
          label="Sort"
          value={sortBy}
          minWidthClass="min-w-40"
          options={SORT_OPTIONS}
          onChange={(v) => onSortByChange(v as SortKey)}
        />
      </div>

      {/* Row 3: Active removable filter chips */}
      {hasAnyFilter && (
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-site-rule">
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => onUpdateFilter(chip.key, chip.clearVal as never)}
              className="inline-flex items-center gap-1.5 bg-site-sage-soft text-site-forest px-2.5 py-1 text-[11px] font-medium hover:bg-site-forest hover:text-site-ivory transition-colors cursor-pointer"
            >
              <span>{chip.label}</span>
              <X className="h-3 w-3" />
            </button>
          ))}
          <button
            type="button"
            onClick={onClearFilters}
            className="text-xs font-medium text-site-ink-muted hover:text-site-danger ml-2 cursor-pointer"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
