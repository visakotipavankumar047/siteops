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
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  ImageIcon,
  Eye,
} from "lucide-react";
import type { DocVerification, DocumentRecord } from "@/data/documents";

interface DocumentsTableProps {
  documents: DocumentRecord[];
  selectedIds: Set<string>;
  onToggleRow: (id: string) => void;
  onInspect: (doc: DocumentRecord) => void;
}

const _features = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns,
});

const STATUS_CLS: Record<DocVerification, string> = {
  Verified: "bg-site-sage-soft text-site-forest",
  "Pending review": "bg-site-ivory-warm text-site-ink border border-site-rule",
  "Expiring soon": "bg-site-ivory-warm text-site-danger border border-site-danger/25",
  Rejected: "bg-site-danger-soft text-site-danger",
};

export function DocumentsTable({
  documents,
  selectedIds,
  onToggleRow,
  onInspect,
}: DocumentsTableProps) {
  const columns = useMemo<Array<ColumnDef<typeof _features, DocumentRecord, unknown>>>(
    () => [
      {
        id: "select",
        header: "",
        enableSorting: false,
        cell: ({ row }) => (
          <input
            type="checkbox"
            checked={selectedIds.has(row.original.id)}
            onClick={(e) => e.stopPropagation()}
            onChange={() => onToggleRow(row.original.id)}
            aria-label={`Select ${row.original.fileName}`}
            className="accent-site-forest cursor-pointer"
          />
        ),
      },
      {
        accessorKey: "fileName",
        header: "File",
        cell: ({ row }) => {
          const Icon = row.original.fileType === "PDF" ? FileText : ImageIcon;
          return (
            <div className="flex items-center gap-2.5 min-w-0">
              <Icon className="h-4 w-4 shrink-0 text-site-forest" strokeWidth={1.75} />
              <div className="min-w-0">
                <p className="text-xs font-medium text-site-ink truncate max-w-60">
                  {row.original.fileName}
                </p>
                <p className="font-mono text-[10px] text-site-ink-muted">
                  {row.original.id} · {row.original.folder}
                </p>
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: "category",
        header: "Category",
        cell: ({ row }) => (
          <span className="text-xs text-site-ink-muted whitespace-nowrap">
            {row.original.category}
          </span>
        ),
      },
      {
        accessorKey: "companyName",
        header: "Subcontractor",
        cell: ({ row }) => (
          <span className="text-xs text-site-ink whitespace-nowrap">
            {row.original.companyName}
          </span>
        ),
      },
      {
        accessorKey: "projectName",
        header: "Project",
        cell: ({ row }) => (
          <span className="text-xs text-site-ink-muted whitespace-nowrap">
            {row.original.projectName}
          </span>
        ),
      },
      {
        accessorKey: "fileSize",
        header: "Size",
        cell: ({ row }) => (
          <span className="font-mono text-[11px] text-site-ink-muted whitespace-nowrap">
            {row.original.fileSize}
          </span>
        ),
      },
      {
        accessorKey: "expirationDate",
        header: "Expires",
        cell: ({ row }) => (
          <span className="font-mono text-[11px] text-site-ink-muted whitespace-nowrap">
            {row.original.expirationDate}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <span className={`inline-block px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${STATUS_CLS[row.original.status]}`}>
            {row.original.status}
          </span>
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
              onInspect(row.original);
            }}
            aria-label={`Preview ${row.original.fileName}`}
            className="p-1 text-site-ink-muted hover:text-site-forest cursor-pointer"
          >
            <Eye className="h-4 w-4" />
          </button>
        ),
      },
    ],
    [onInspect, onToggleRow, selectedIds]
  );

  const table = useTable({
    features: _features,
    data: documents,
    columns,
    initialState: { pagination: { pageIndex: 0, pageSize: 12 } },
  });

  return (
    <div className="border border-site-rule bg-site-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-240 border-collapse text-left">
          <thead className="border-b border-site-rule bg-site-ivory text-[11px] text-site-ink-muted">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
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
          <tbody className="divide-y divide-site-rule">
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="py-12 text-center text-xs text-site-ink-muted">
                  No documents match your current filters.
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => onInspect(row.original)}
                  className="hover:bg-site-ivory/70 cursor-pointer transition-colors"
                >
                  {row.getAllCells().map((cell) => (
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
          {Math.max(table.getPageCount(), 1)} · {documents.length} documents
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
