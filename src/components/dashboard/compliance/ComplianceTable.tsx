"use client";

import { useMemo } from "react";
import {
  useTable,
  tableFeatures,
  rowSortingFeature,
  rowPaginationFeature,
  createSortedRowModel,
  createPaginatedRowModel,
  sortFns,
  FlexRender,
  type ColumnDef,
} from "@tanstack/react-table";
import { ArrowUpDown, ChevronLeft, ChevronRight, Eye } from "lucide-react";
import type { ComplianceRecord, ComplianceRecordStatus } from "@/data/compliance";

interface ComplianceTableProps {
  records: ComplianceRecord[];
  onSelect: (rec: ComplianceRecord) => void;
}

const _features = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns,
});

const STATUS_STYLE: Record<ComplianceRecordStatus, string> = {
  Compliant: "bg-site-sage-soft text-site-forest",
  "Expiring soon": "bg-site-ivory-warm text-site-ink border border-site-rule",
  "Pending verification": "bg-site-ivory-warm text-site-forest border border-site-forest/25",
  "Missing documentation": "bg-site-danger-soft/75 text-site-danger",
  "Non-compliant": "bg-site-danger-soft text-site-danger",
};

export function ComplianceTable({ records, onSelect }: ComplianceTableProps) {
  const columns = useMemo<
    Array<ColumnDef<typeof _features, ComplianceRecord, unknown>>
  >(
    () => [
      {
        accessorKey: "companyName",
        header: "Subcontractor",
        cell: ({ row }) => (
          <div>
            <p className="text-xs font-medium text-site-ink">{row.original.companyName}</p>
            <p className="font-mono text-[10px] text-site-ink-muted">{row.original.docRef}</p>
          </div>
        ),
      },
      {
        accessorKey: "projectName",
        header: "Project",
        cell: ({ row }) => (
          <span className="text-xs text-site-ink-muted">{row.original.projectName}</span>
        ),
      },
      {
        accessorKey: "certType",
        header: "Certification",
        cell: ({ row }) => (
          <span className="text-xs text-site-ink">{row.original.certType}</span>
        ),
      },
      {
        accessorKey: "issuedDate",
        header: "Issued",
        cell: ({ row }) => (
          <span className="font-mono text-[11px] text-site-ink-muted">{row.original.issuedDate}</span>
        ),
      },
      {
        accessorKey: "expirationDate",
        header: "Expires",
        cell: ({ row }) => (
          <span className="font-mono text-[11px] text-site-ink-muted">{row.original.expirationDate}</span>
        ),
      },
      {
        accessorKey: "verificationStatus",
        header: "Verification",
        cell: ({ row }) => (
          <span className="text-xs text-site-ink-muted">{row.original.verificationStatus}</span>
        ),
      },
      {
        accessorKey: "complianceStatus",
        header: "Compliance",
        cell: ({ row }) => (
          <span className={`inline-block px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${STATUS_STYLE[row.original.complianceStatus]}`}>
            {row.original.complianceStatus}
          </span>
        ),
      },
      {
        accessorKey: "reviewer",
        header: "Reviewer",
        cell: ({ row }) => (
          <span className="text-xs text-site-ink-muted">{row.original.reviewer}</span>
        ),
      },
      {
        id: "action",
        header: "",
        enableSorting: false,
        cell: ({ row }) => (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(row.original);
            }}
            aria-label={`Inspect ${row.original.companyName}`}
            className="p-1 text-site-ink-muted hover:text-site-forest cursor-pointer"
          >
            <Eye className="h-4 w-4" />
          </button>
        ),
      },
    ],
    [onSelect]
  );

  const table = useTable({
    features: _features,
    data: records,
    columns,
    initialState: { pagination: { pageIndex: 0, pageSize: 12 } },
  });

  return (
    <div className="border border-site-rule bg-site-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-235 border-collapse text-left">
          <thead className="border-b border-site-rule bg-site-ivory text-[11px] text-site-ink-muted">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header) => (
                  <th key={header.id} className="px-4 py-2.5 font-medium whitespace-nowrap">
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
          <tbody className="divide-y divide-site-rule">
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="py-12 text-center text-xs text-site-ink-muted">
                  No compliance records match your current filters.
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => onSelect(row.original)}
                  className="hover:bg-site-ivory/70 cursor-pointer transition-colors"
                >
                  {row.getAllCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-2.5">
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
          {Math.max(table.getPageCount(), 1)} · {records.length} records
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
            aria-label="Previous page"
            className="border border-site-rule bg-site-white p-1.5 text-site-ink disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
            aria-label="Next page"
            className="border border-site-rule bg-site-white p-1.5 text-site-ink disabled:opacity-40 cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
