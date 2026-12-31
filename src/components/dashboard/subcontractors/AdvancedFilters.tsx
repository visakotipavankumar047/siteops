"use client";

import { useEffect, useRef, useState } from "react";
import { X, BookmarkPlus } from "lucide-react";
import gsap from "gsap";
import { FilterSelect } from "@/components/ui/FilterSelect";
import {
  COMPANY_SIZE_BANDS,
  COMPLIANCE_STATES,
  GERMAN_LOCATIONS,
  TRADE_TYPES,
  VERIFICATION_STATES,
  type CompanySizeBand,
  type ComplianceState,
  type DirectoryFilters,
  type GermanLocation,
  type TradeType,
  type VerificationState,
} from "@/data/subcontractors";

interface AdvancedFiltersProps {
  open: boolean;
  filters: DirectoryFilters;
  matchCount: number;
  onClose: () => void;
  onUpdate: <K extends keyof DirectoryFilters>(
    key: K,
    val: DirectoryFilters[K]
  ) => void;
  onClear: () => void;
  onSaveView: (name: string) => void;
}

export function AdvancedFilters({
  open,
  filters,
  matchCount,
  onClose,
  onUpdate,
  onClear,
  onSaveView,
}: AdvancedFiltersProps) {
  const panelRef = useRef<HTMLElement>(null);
  const [viewName, setViewName] = useState("");

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);

    if (
      panelRef.current &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.fromTo(
        panelRef.current,
        { x: 24, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.28, ease: "power3.out" }
      );
    }

    return () => document.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = viewName.trim();
    if (!trimmed) return;
    onSaveView(trimmed);
    setViewName("");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Advanced directory filters"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-site-ink/35 backdrop-blur-[1px]"
      />
      <aside
        ref={panelRef}
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-site-rule bg-site-white"
      >
        <div className="flex items-center justify-between border-b border-site-rule px-5 py-4">
          <div>
            <h2 className="text-sm font-semibold text-site-ink">
              Advanced filters
            </h2>
            <p className="text-xs text-site-ink-muted mt-0.5 font-mono">
              {matchCount.toLocaleString()} matching subcontractors
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="p-1.5 text-site-ink-muted hover:text-site-ink cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          <div>
            <label htmlFor="adv-company" className="block text-xs font-medium text-site-ink mb-1.5">
              Company name contains
            </label>
            <input
              id="adv-company"
              type="text"
              value={filters.companyQuery}
              onChange={(e) => onUpdate("companyQuery", e.target.value)}
              placeholder="e.g. Alpen, Timber, Volt"
              className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs text-site-ink focus-visible:outline-2 focus-visible:outline-site-forest"
            />
          </div>

          <div className="grid grid-cols-1 gap-4">
            <FilterSelect
              label="Trade"
              value={filters.trade}
              minWidthClass="w-full"
              options={[
                { value: "All", label: "All trades" },
                ...TRADE_TYPES.map((t) => ({ value: t, label: t })),
              ]}
              onChange={(v) => onUpdate("trade", v as "All" | TradeType)}
            />
            <FilterSelect
              label="Region"
              value={filters.location}
              minWidthClass="w-full"
              options={[
                { value: "All", label: "All German cities" },
                ...GERMAN_LOCATIONS.map((c) => ({ value: c, label: c })),
              ]}
              onChange={(v) => onUpdate("location", v as "All" | GermanLocation)}
            />
            <FilterSelect
              label="Size"
              value={filters.companySize}
              minWidthClass="w-full"
              options={[
                { value: "All", label: "Any company size" },
                ...COMPANY_SIZE_BANDS.map((s) => ({ value: s, label: s })),
              ]}
              onChange={(v) =>
                onUpdate("companySize", v as "All" | CompanySizeBand)
              }
            />
            <FilterSelect
              label="Verify"
              value={filters.verification}
              minWidthClass="w-full"
              options={[
                { value: "All", label: "Any verification state" },
                ...VERIFICATION_STATES.map((s) => ({ value: s, label: s })),
              ]}
              onChange={(v) =>
                onUpdate("verification", v as "All" | VerificationState)
              }
            />
            <FilterSelect
              label="Comply"
              value={filters.compliance}
              minWidthClass="w-full"
              options={[
                { value: "All", label: "Any compliance state" },
                ...COMPLIANCE_STATES.map((s) => ({ value: s, label: s })),
              ]}
              onChange={(v) =>
                onUpdate("compliance", v as "All" | ComplianceState)
              }
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label htmlFor="adv-avail" className="block text-[11px] font-medium text-site-ink mb-1">
                Min available
              </label>
              <input
                id="adv-avail"
                type="number"
                min={0}
                value={filters.minAvailableWorkers}
                onChange={(e) =>
                  onUpdate("minAvailableWorkers", Number(e.target.value) || 0)
                }
                className="h-9 w-full border border-site-rule bg-site-ivory px-2.5 text-xs text-site-ink"
              />
            </div>
            <div>
              <label htmlFor="adv-exp" className="block text-[11px] font-medium text-site-ink mb-1">
                Min years
              </label>
              <input
                id="adv-exp"
                type="number"
                min={0}
                value={filters.minExperience}
                onChange={(e) =>
                  onUpdate("minExperience", Number(e.target.value) || 0)
                }
                className="h-9 w-full border border-site-rule bg-site-ivory px-2.5 text-xs text-site-ink"
              />
            </div>
            <div>
              <label htmlFor="adv-rating" className="block text-[11px] font-medium text-site-ink mb-1">
                Min rating
              </label>
              <input
                id="adv-rating"
                type="number"
                min={0}
                max={5}
                step={0.1}
                value={filters.minRating}
                onChange={(e) =>
                  onUpdate("minRating", Number(e.target.value) || 0)
                }
                className="h-9 w-full border border-site-rule bg-site-ivory px-2.5 text-xs text-site-ink"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="adv-avail-date" className="block text-[11px] font-medium text-site-ink mb-1">
                Available before
              </label>
              <input
                id="adv-avail-date"
                type="date"
                value={filters.availableBefore}
                onChange={(e) => onUpdate("availableBefore", e.target.value)}
                className="h-9 w-full border border-site-rule bg-site-ivory px-2.5 text-xs text-site-ink"
              />
            </div>
            <div>
              <label htmlFor="adv-reg-date" className="block text-[11px] font-medium text-site-ink mb-1">
                Registered after
              </label>
              <input
                id="adv-reg-date"
                type="date"
                value={filters.registeredAfter}
                onChange={(e) => onUpdate("registeredAfter", e.target.value)}
                className="h-9 w-full border border-site-rule bg-site-ivory px-2.5 text-xs text-site-ink"
              />
            </div>
          </div>

          {/* Save current filter set as named view */}
          <form onSubmit={handleSave} className="border-t border-site-rule pt-5">
            <label htmlFor="save-view-name" className="block text-xs font-medium text-site-ink mb-1.5">
              Save as named view
            </label>
            <div className="flex gap-2">
              <input
                id="save-view-name"
                type="text"
                value={viewName}
                onChange={(e) => setViewName(e.target.value)}
                placeholder="e.g. Verified Munich Electrical"
                className="h-9 flex-1 border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
              />
              <button
                type="submit"
                className="inline-flex h-9 items-center gap-1.5 border border-site-forest px-3 text-xs font-medium text-site-forest hover:bg-site-forest hover:text-site-ivory transition-colors cursor-pointer"
              >
                <BookmarkPlus className="h-3.5 w-3.5" />
                <span>Save</span>
              </button>
            </div>
          </form>
        </div>

        <div className="flex items-center justify-between border-t border-site-rule px-5 py-3.5 bg-site-ivory">
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-medium text-site-ink-muted hover:text-site-danger cursor-pointer"
          >
            Reset all
          </button>
          <button
            type="button"
            onClick={onClose}
            className="bg-site-forest px-4 py-2 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
          >
            Show {matchCount.toLocaleString()} results
          </button>
        </div>
      </aside>
    </div>
  );
}
