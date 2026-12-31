"use client";

import { useMemo } from "react";
import Link from "next/link";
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
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { ProjectRecord } from "@/data/projects";
import {
  ProjectComplianceBadge,
  ProjectStatusBadge,
} from "./ProjectStatusBadge";

interface ProjectsTableProps {
  projects: ProjectRecord[];
}

const _features = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
  columnVisibilityFeature,
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns,
});

export function ProjectsTable({ projects }: ProjectsTableProps) {
  const columns = useMemo<Array<ColumnDef<typeof _features, ProjectRecord, unknown>>>(
    () => [
      {
        accessorKey: "code",
        header: "ID",
        cell: ({ row }) => (
          <span className="font-mono text-[11px] text-site-ink-muted whitespace-nowrap">
            {row.original.code}
          </span>
        ),
      },
      {
        accessorKey: "name",
        header: "Project",
        cell: ({ row }) => (
          <Link
            href={`/dashboard/projects/${row.original.id}`}
            className="text-[13px] font-medium text-site-ink hover:text-site-forest whitespace-nowrap"
          >
            {row.original.name}
          </Link>
        ),
      },
      {
        accessorKey: "location",
        header: "Location",
        cell: ({ row }) => (
          <span className="text-xs text-site-ink-muted whitespace-nowrap">
            {row.original.location}
          </span>
        ),
      },
      {
        accessorKey: "manager",
        header: "Manager",
        cell: ({ row }) => (
          <span className="text-xs text-site-ink-muted whitespace-nowrap">
            {row.original.manager}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <ProjectStatusBadge status={row.original.status} />,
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
          <span className="font-mono text-xs text-site-forest tabular-nums">
            {row.original.assignedWorkers}
          </span>
        ),
      },
      {
        accessorKey: "subcontractors",
        header: "Subs",
        cell: ({ row }) => (
          <span className="font-mono text-xs text-site-ink-muted tabular-nums">
            {row.original.subcontractors}
          </span>
        ),
      },
      {
        accessorKey: "startDate",
        header: "Start",
        cell: ({ row }) => (
          <span className="font-mono text-[11px] text-site-ink-muted whitespace-nowrap">
            {row.original.startDate}
          </span>
        ),
      },
      {
        accessorKey: "completionDate",
        header: "Completion",
        cell: ({ row }) => (
          <span className="font-mono text-[11px] text-site-ink-muted whitespace-nowrap">
            {row.original.completionDate}
          </span>
        ),
      },
      {
        accessorKey: "progress",
        header: "Progress",
        cell: ({ row }) => (
          <div className="flex items-center gap-2 min-w-24">
            <div className="h-1.5 flex-1 bg-site-ivory-warm border border-site-rule">
              <div
                className="h-full bg-site-forest"
                style={{ width: `${row.original.progress}%` }}
              />
            </div>
            <span className="font-mono text-[11px] text-site-ink-muted w-8 text-right">
              {row.original.progress}%
            </span>
          </div>
        ),
      },
      {
        accessorKey: "complianceStatus",
        header: "Compliance",
        cell: ({ row }) => (
          <ProjectComplianceBadge state={row.original.complianceStatus} />
        ),
      },
      {
        id: "open",
        header: "",
        enableSorting: false,
        cell: ({ row }) => (
          <Link
            href={`/dashboard/projects/${row.original.id}`}
            aria-label={`Open ${row.original.name}`}
            className="inline-flex items-center text-site-forest hover:text-site-forest-deep"
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        ),
      },
    ],
    []
  );

  const table = useTable({
    features: _features,
    data: projects,
    columns,
    initialState: {
      pagination: { pageIndex: 0, pageSize: 12 },
    },
  });

  return (
    <div className="border border-site-rule bg-site-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-280 border-collapse text-left">
          <thead>
            {table.getHeaderGroups().map((hg) => (
              <tr
                key={hg.id}
                className="border-b border-site-rule bg-site-ivory text-[11px] text-site-ink-muted"
              >
                {hg.headers.map((header) => (
                  <th key={header.id} className="px-3.5 py-2.5 font-medium whitespace-nowrap">
                    {header.isPlaceholder ? null : header.column.getCanSort() ? (
                      <button
                        type="button"
                        onClick={header.column.getToggleSortingHandler()}
                        className="inline-flex items-center gap-1 hover:text-site-ink cursor-pointer"
                      >
                        <FlexRender header={header} />
                        <ArrowUpDown className="h-3 w-3 opacity-55" />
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
                  colSpan={columns.length}
                  className="py-14 text-center text-sm text-site-ink-muted"
                >
                  No projects match your current filters.
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-site-rule last:border-b-0 hover:bg-site-ivory/70 transition-colors"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-3.5 py-2.5">
                      <FlexRender cell={cell} />
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-site-rule bg-site-ivory px-4 py-2.5 text-xs text-site-ink-muted">
        <span className="font-mono">
          Page {table.state.pagination.pageIndex + 1} of{" "}
          {Math.max(table.getPageCount(), 1)} · {projects.length} projects
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
            aria-label="Previous table page"
            className="border border-site-rule bg-site-white p-1.5 text-site-ink disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
            aria-label="Next table page"
            className="border border-site-rule bg-site-white p-1.5 text-site-ink disabled:opacity-40 cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
