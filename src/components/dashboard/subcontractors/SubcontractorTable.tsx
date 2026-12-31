"use client";

import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { ArrowUpDown, Eye } from "lucide-react";
import type { SortKey, SubcontractorRecord } from "@/data/subcontractors";
import {
  AvailabilityStatus,
  ComplianceStatus,
  VerificationStatus,
} from "./StatusBadges";

interface SubcontractorTableProps {
  rows: SubcontractorRecord[];
  selectedIds: Set<string>;
  onToggleRow: (id: string) => void;
  onToggleAllVisible: () => void;
  onSelectSubcontractor: (record: SubcontractorRecord) => void;
  sortBy: SortKey;
  sortDir: "asc" | "desc";
  onSort: (key: SortKey) => void;
  density: "compact" | "comfortable";
  visibleColumns: Record<string, boolean>;
}

export function SubcontractorTable({
  rows,
  selectedIds,
  onToggleRow,
  onToggleAllVisible,
  onSelectSubcontractor,
  sortBy,
  sortDir,
  onSort,
  density,
  visibleColumns,
}: SubcontractorTableProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const rowHeight = density === "compact" ? 46 : 60;

  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => rowHeight,
    overscan: 8,
  });

  const virtualRows = virtualizer.getVirtualItems();
  const totalHeight = virtualizer.getTotalSize();

  const allSelected =
    rows.length > 0 && rows.slice(0, 50).every((r) => selectedIds.has(r.id));

  const renderSortHeader = (key: SortKey, label: string, widthClass: string) => (
    <th className={`px-3 py-2.5 font-medium whitespace-nowrap ${widthClass}`}>
      <button
        type="button"
        onClick={() => onSort(key)}
        className="inline-flex items-center gap-1 hover:text-site-ink cursor-pointer"
      >
        <span>{label}</span>
        <ArrowUpDown
          className={`h-3 w-3 ${
            sortBy === key ? "text-site-forest opacity-100" : "opacity-45"
          }`}
        />
        {sortBy === key && (
          <span className="sr-only">
            {sortDir === "asc" ? "ascending" : "descending"}
          </span>
        )}
      </button>
    </th>
  );

  if (rows.length === 0) {
    return (
      <div className="border border-site-rule bg-site-white py-16 px-6 text-center">
        <p className="text-sm font-medium text-site-ink">
          No subcontractors match your current filters.
        </p>
        <p className="mt-1 text-xs text-site-ink-muted">
          Adjust search keywords or clear active filters to browse all records.
        </p>
      </div>
    );
  }

  return (
    <div className="border border-site-rule bg-site-white">
      <div
        ref={scrollRef}
        className="relative max-h-[62svh] overflow-auto"
        role="region"
        aria-label="Subcontractor directory table"
      >
        <table className="w-full min-w-280 border-collapse text-left">
          <thead className="sticky top-0 z-20 border-b border-site-rule bg-site-ivory text-[11px] text-site-ink-muted">
            <tr>
              <th className="sticky left-0 z-30 w-10 bg-site-ivory px-3 py-2.5">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={onToggleAllVisible}
                  aria-label="Select first 50 visible subcontractors"
                  className="accent-site-forest cursor-pointer"
                />
              </th>
              <th className="sticky left-10 z-30 w-64 bg-site-ivory px-3 py-2.5 font-medium border-r border-site-rule">
                <button
                  type="button"
                  onClick={() => onSort("companyName")}
                  className="inline-flex items-center gap-1 hover:text-site-ink cursor-pointer"
                >
                  <span>Company</span>
                  <ArrowUpDown className="h-3 w-3 opacity-60" />
                </button>
              </th>
              {visibleColumns.trade && renderSortHeader("trade", "Trade", "w-36")}
              {visibleColumns.location && renderSortHeader("location", "Location", "w-28")}
              {visibleColumns.contact && (
                <th className="w-36 px-3 py-2.5 font-medium whitespace-nowrap">
                  Contact
                </th>
              )}
              {visibleColumns.workforce &&
                renderSortHeader("workforceSize", "Workforce", "w-24")}
              {visibleColumns.available &&
                renderSortHeader("availableWorkers", "Available", "w-24")}
              {visibleColumns.verification && (
                <th className="w-36 px-3 py-2.5 font-medium whitespace-nowrap">
                  Verification
                </th>
              )}
              {visibleColumns.availability && (
                <th className="w-36 px-3 py-2.5 font-medium whitespace-nowrap">
                  Availability
                </th>
              )}
              {visibleColumns.compliance && (
                <th className="w-36 px-3 py-2.5 font-medium whitespace-nowrap">
                  Compliance
                </th>
              )}
              {visibleColumns.projects &&
                renderSortHeader("activeProjects", "Projects", "w-20")}
              {visibleColumns.rating && renderSortHeader("rating", "Rating", "w-20")}
              {visibleColumns.activity &&
                renderSortHeader("lastActivityDays", "Activity", "w-24")}
              <th className="w-16 px-3 py-2.5 font-medium text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {virtualRows.length > 0 && virtualRows[0].start > 0 && (
              <tr aria-hidden="true">
                <td
                  colSpan={14}
                  style={{ height: `${virtualRows[0].start}px`, padding: 0 }}
                />
              </tr>
            )}

            {virtualRows.map((vRow) => {
              const row = rows[vRow.index];
              const isSelected = selectedIds.has(row.id);

              return (
                <tr
                  key={row.id}
                  onClick={() => onSelectSubcontractor(row)}
                  className={`border-b border-site-rule transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-site-sage-soft/45"
                      : "hover:bg-site-ivory/75"
                  }`}
                  style={{ height: `${rowHeight}px` }}
                >
                  <td
                    onClick={(e) => e.stopPropagation()}
                    className={`sticky left-0 z-10 px-3 ${
                      isSelected ? "bg-site-sage-soft/45" : "bg-site-white"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggleRow(row.id)}
                      aria-label={`Select ${row.companyName}`}
                      className="accent-site-forest cursor-pointer"
                    />
                  </td>

                  <td
                    className={`sticky left-10 z-10 px-3 border-r border-site-rule ${
                      isSelected ? "bg-site-sage-soft/45" : "bg-site-white"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-site-ivory-warm border border-site-rule text-[10px] font-semibold text-site-forest">
                        {row.initials}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[13px] font-medium text-site-ink truncate">
                          {row.companyName}
                        </p>
                        <p className="font-mono text-[10px] text-site-ink-muted truncate">
                          {row.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  {visibleColumns.trade && (
                    <td className="px-3 text-xs text-site-ink truncate">
                      {row.trade}
                    </td>
                  )}
                  {visibleColumns.location && (
                    <td className="px-3 text-xs text-site-ink-muted whitespace-nowrap">
                      {row.location}
                    </td>
                  )}
                  {visibleColumns.contact && (
                    <td className="px-3 text-xs text-site-ink-muted truncate">
                      {row.contactPerson}
                    </td>
                  )}
                  {visibleColumns.workforce && (
                    <td className="px-3 font-mono text-xs text-site-ink tabular-nums">
                      {row.workforceSize}
                    </td>
                  )}
                  {visibleColumns.available && (
                    <td className="px-3 font-mono text-xs font-medium text-site-forest tabular-nums">
                      {row.availableWorkers}
                    </td>
                  )}
                  {visibleColumns.verification && (
                    <td className="px-3">
                      <VerificationStatus state={row.verificationStatus} />
                    </td>
                  )}
                  {visibleColumns.availability && (
                    <td className="px-3">
                      <AvailabilityStatus state={row.availabilityStatus} />
                    </td>
                  )}
                  {visibleColumns.compliance && (
                    <td className="px-3">
                      <ComplianceStatus state={row.complianceStatus} />
                    </td>
                  )}
                  {visibleColumns.projects && (
                    <td className="px-3 font-mono text-xs text-site-ink-muted tabular-nums">
                      {row.activeProjects}
                    </td>
                  )}
                  {visibleColumns.rating && (
                    <td className="px-3 font-mono text-xs text-site-ink tabular-nums">
                      {row.rating.toFixed(1)}
                    </td>
                  )}
                  {visibleColumns.activity && (
                    <td className="px-3 font-mono text-[11px] text-site-ink-muted whitespace-nowrap">
                      {row.lastActivityLabel}
                    </td>
                  )}
                  <td className="px-3 text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectSubcontractor(row);
                      }}
                      aria-label={`Inspect ${row.companyName}`}
                      className="p-1 text-site-ink-muted hover:text-site-forest cursor-pointer"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              );
            })}

            {virtualRows.length > 0 &&
              totalHeight - virtualRows[virtualRows.length - 1].end > 0 && (
                <tr aria-hidden="true">
                  <td
                    colSpan={14}
                    style={{
                      height: `${totalHeight - virtualRows[virtualRows.length - 1].end}px`,
                      padding: 0,
                    }}
                  />
                </tr>
              )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-site-rule bg-site-ivory px-4 py-2 text-[11px] text-site-ink-muted">
        <span className="font-mono">
          Virtualized view · {rows.length.toLocaleString()} total records
        </span>
        <span>
          Click any row to inspect details without losing scroll position
        </span>
      </div>
    </div>
  );
}
