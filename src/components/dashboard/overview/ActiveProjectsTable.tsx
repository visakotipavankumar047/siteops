"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  useTable,
  tableFeatures,
  rowSortingFeature,
  createSortedRowModel,
  sortFns,
  FlexRender,
  type ColumnDef,
} from "@tanstack/react-table";
import { Search, ArrowUpDown, ArrowUpRight } from "lucide-react";
import type { ProjectRow } from "@/data/dashboard-overview";

interface ActiveProjectsTableProps {
  projects: ProjectRow[];
}

const _features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns,
});

const STATUS_STYLE: Record<ProjectRow["status"], string> = {
  "On track": "bg-site-sage-soft text-site-forest",
  Verified: "bg-site-forest text-site-ivory",
  Matching: "bg-site-ivory-warm text-site-ink border border-site-rule",
  "At risk": "bg-site-danger-soft text-site-danger",
};

const STATUS_FILTERS: Array<"All" | ProjectRow["status"]> = [
  "All",
  "On track",
  "At risk",
  "Matching",
  "Verified",
];

export function ActiveProjectsTable({ projects }: ActiveProjectsTableProps) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | ProjectRow["status"]>("All");

  const filteredData = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesStatus = statusFilter === "All" || p.status === statusFilter;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [projects, query, statusFilter]);

  const columns = useMemo<Array<ColumnDef<typeof _features, ProjectRow, unknown>>>(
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
          <span className="text-[13px] text-site-ink-muted">
            {row.original.location}
          </span>
        ),
      },
      {
        accessorKey: "subcontractors",
        header: "Subs",
        cell: ({ row }) => (
          <span className="font-mono text-xs text-site-ink">
            {row.original.subcontractors}
          </span>
        ),
      },
      {
        accessorKey: "workforceReq",
        header: "Workforce",
        cell: ({ row }) => (
          <span className="text-xs text-site-ink-muted">
            {row.original.workforceReq}
          </span>
        ),
      },
      {
        accessorKey: "progress",
        header: "Progress",
        cell: ({ row }) => (
          <div className="flex items-center gap-2 min-w-28">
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
        accessorKey: "deadline",
        header: "Deadline",
        cell: ({ row }) => (
          <span className="font-mono text-xs text-site-ink-muted">
            {row.original.deadline}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <span
            className={`inline-block px-2 py-0.5 text-[11px] font-medium ${
              STATUS_STYLE[row.original.status]
            }`}
          >
            {row.original.status}
          </span>
        ),
      },
      {
        id: "action",
        header: "",
        enableSorting: false,
        cell: ({ row }) => (
          <Link
            href={`/dashboard/projects/${row.original.id}`}
            aria-label={`Open ${row.original.name}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-site-forest hover:text-site-forest-deep"
          >
            <span>Open</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        ),
      },
    ],
    []
  );

  const table = useTable({
    features: _features,
    data: filteredData,
    columns,
  });

  return (
    <section
      aria-labelledby="projects-table-heading"
      className="ov-item border border-site-rule bg-site-white"
    >
      <div className="border-b border-site-rule px-5 py-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 id="projects-table-heading" className="text-sm font-semibold text-site-ink">
            Active projects
          </h2>
          <p className="text-xs text-site-ink-muted mt-0.5">
            Synthetic German commercial builds · sortable &amp; filterable
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-site-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects"
              aria-label="Search active projects"
              className="border border-site-rule bg-site-ivory pl-8 pr-3 py-1.5 text-xs text-site-ink placeholder:text-site-ink-muted/70 focus-visible:outline-2 focus-visible:outline-site-forest w-44 sm:w-52"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1">
            {STATUS_FILTERS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter(s)}
                className={`px-2.5 py-1 text-[11px] font-medium border transition-colors cursor-pointer ${
                  statusFilter === s
                    ? "bg-site-forest text-site-ivory border-site-forest"
                    : "bg-site-ivory text-site-ink-muted border-site-rule hover:text-site-ink"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <Link
            href="/dashboard/projects"
            className="text-xs font-medium text-site-forest hover:text-site-forest-deep ml-1"
          >
            View all projects
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-190">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr
                key={headerGroup.id}
                className="border-b border-site-rule bg-site-ivory/70 text-[11px] text-site-ink-muted"
              >
                {headerGroup.headers.map((header) => {
                  const canSort = header.column.getCanSort();
                  return (
                    <th key={header.id} className="py-2.5 px-5 font-medium">
                      {header.isPlaceholder ? null : canSort ? (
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
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="py-10 px-5 text-center text-sm text-site-ink-muted"
                >
                  No projects match your current search or status filter.
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-site-rule last:border-b-0 hover:bg-site-ivory/60 transition-colors duration-150"
                >
                  {row.getAllCells().map((cell) => (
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
    </section>
  );
}
