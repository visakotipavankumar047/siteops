"use client";

import { useMemo, useState } from "react";
import {
  useTable,
  tableFeatures,
  rowSortingFeature,
  rowPaginationFeature,
  columnVisibilityFeature,
  createSortedRowModel,
  createPaginatedRowModel,
  sortFns,
  FlexRender,
  type ColumnDef,
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  Download,
  Search,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";
import {
  exportProjectsToCsv,
  type AnalyticsProject,
} from "@/data/analytics-data";

interface ProjectPerformanceTableProps {
  projects: AnalyticsProject[];
}

const _features = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
  columnVisibilityFeature,
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns,
});

const COMPLIANCE_BADGE: Record<AnalyticsProject["complianceStatus"], string> = {
  Compliant: "bg-site-sage-soft text-site-forest",
  Expiring: "bg-site-ivory-warm text-site-ink border border-site-rule",
  "Action needed": "bg-site-danger-soft text-site-danger",
};

export function ProjectPerformanceTable({
  projects,
}: ProjectPerformanceTableProps) {
  const [query, setQuery] = useState("");
  const [showCols, setShowCols] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q)
    );
  }, [projects, query]);

  const columns = useMemo<
    Array<ColumnDef<typeof _features, AnalyticsProject, unknown>>
  >(
    () => [
      {
        accessorKey: "name",
        header: "Project",
        cell: ({ row }) => (
          <div>
            <p className="text-[13px] font-medium text-site-ink">
              {row.original.name}
            </p>
            <p className="font-mono text-[11px] text-site-ink-muted">
              {row.original.code}
            </p>
          </div>
        ),
      },
      {
        accessorKey: "location",
        header: "Location",
        cell: ({ row }) => (
          <span className="text-xs text-site-ink-muted">
            {row.original.location}
          </span>
        ),
      },
      {
        accessorKey: "requiredWorkers",
        header: "Required",
        cell: ({ row }) => (
          <span className="font-mono text-xs text-site-ink tabular-nums">
            {row.original.requiredWorkers}
          </span>
        ),
      },
      {
        accessorKey: "assignedWorkers",
        header: "Assigned",
        cell: ({ row }) => (
          <span className="font-mono text-xs text-site-ink tabular-nums">
            {row.original.assignedWorkers}
          </span>
        ),
      },
      {
        id: "fulfillment",
        accessorFn: (r) => Math.round((r.assignedWorkers / r.requiredWorkers) * 100),
        header: "Fulfillment",
        cell: ({ getValue }) => {
          const pct = getValue() as number;
          return (
            <div className="flex items-center gap-2 min-w-24">
              <div className="h-1.5 flex-1 bg-site-ivory-warm border border-site-rule">
                <div
                  className={`h-full ${
                    pct < 75 ? "bg-site-danger/75" : "bg-site-forest"
                  }`}
                  style={{ width: `${Math.min(pct, 100)}%` }}
                />
              </div>
              <span className="font-mono text-[11px] text-site-ink-muted w-8 text-right tabular-nums">
                {pct}%
              </span>
            </div>
          );
        },
      },
      {
        accessorKey: "subcontractors",
        header: "Subs",
        cell: ({ row }) => (
          <span className="font-mono text-xs text-site-ink tabular-nums">
            {row.original.subcontractors}
          </span>
        ),
      },
      {
        accessorKey: "progress",
        header: "Progress",
        cell: ({ row }) => (
          <span className="font-mono text-xs text-site-ink-muted tabular-nums">
            {row.original.progress}%
          </span>
        ),
      },
      {
        accessorKey: "complianceStatus",
        header: "Compliance",
        cell: ({ row }) => (
          <span
            className={`inline-block px-2 py-0.5 text-[11px] font-medium ${
              COMPLIANCE_BADGE[row.original.complianceStatus]
            }`}
          >
            {row.original.complianceStatus}
          </span>
        ),
      },
    ],
    []
  );

  const table = useTable({
    features: _features,
    data: filtered,
    columns,
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 6,
      },
    },
  });

  return (
    <section
      aria-labelledby="project-perf-heading"
      className="an-item border border-site-rule bg-site-white"
    >
      <div className="border-b border-site-rule px-5 py-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 id="project-perf-heading" className="text-sm font-semibold text-site-ink">
            Project performance
          </h2>
          <p className="text-xs text-site-ink-muted mt-0.5">
            {filtered.length} matching projects · sortable, paginated &amp; exportable
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-site-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects"
              aria-label="Search project performance table"
              className="border border-site-rule bg-site-ivory pl-8 pr-3 py-1.5 text-xs text-site-ink placeholder:text-site-ink-muted/70 focus-visible:outline-2 focus-visible:outline-site-forest w-44"
            />
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowCols((prev) => !prev)}
              className="inline-flex items-center gap-1.5 border border-site-rule bg-site-white px-2.5 py-1.5 text-xs font-medium text-site-ink hover:border-site-forest cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Columns</span>
            </button>

            {showCols && (
              <div className="absolute right-0 mt-1.5 z-30 w-44 border border-site-rule bg-site-white p-2 shadow-[0_8px_20px_rgba(23,28,25,0.08)]">
                {table.getAllLeafColumns().map((col) => (
                  <label
                    key={col.id}
                    className="flex items-center gap-2 px-2 py-1 text-xs text-site-ink cursor-pointer hover:bg-site-ivory"
                  >
                    <input
                      type="checkbox"
                      checked={col.getIsVisible()}
                      onChange={col.getToggleVisibilityHandler()}
                      className="accent-site-forest"
                    />
                    <span className="capitalize">{col.id}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => exportProjectsToCsv(filtered)}
            className="inline-flex items-center gap-1.5 border border-site-rule bg-site-white px-2.5 py-1.5 text-xs font-medium text-site-ink hover:border-site-forest cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>CSV</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-195">
          <thead>
            {table.getHeaderGroups().map((hg) => (
              <tr
                key={hg.id}
                className="border-b border-site-rule bg-site-ivory/70 text-[11px] text-site-ink-muted"
              >
                {hg.headers.map((header) => (
                  <th key={header.id} className="py-2.5 px-5 font-medium">
                    {header.isPlaceholder ? null : header.column.getCanSort() ? (
                      <button
                        type="button"
                        onClick={header.column.getToggleSortingHandler()}
                        className="inline-flex items-center gap-1 hover:text-site-ink cursor-pointer"
                      >
                        <FlexRender header={header} />
                        <ArrowUpDown className="h-3 w-3 opacity-60" />
                      </button>
                    ) : (
                      <FlexRender header={header} />
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td
                  colSpan={table.getVisibleLeafColumns().length}
                  className="py-10 px-5 text-center text-sm text-site-ink-muted"
                >
                  No projects match your current filters.
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-site-rule last:border-b-0 hover:bg-site-ivory/60 transition-colors"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="py-3 px-5">
                      <FlexRender cell={cell} />
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between border-t border-site-rule px-5 py-3 text-xs text-site-ink-muted bg-site-ivory/50">
        <span className="font-mono">
          Page {table.state.pagination.pageIndex + 1} of{" "}
          {Math.max(table.getPageCount(), 1)}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
            aria-label="Previous page"
            className="border border-site-rule bg-site-white p-1.5 text-site-ink disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:border-site-forest"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
            aria-label="Next page"
            className="border border-site-rule bg-site-white p-1.5 text-site-ink disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:border-site-forest"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
