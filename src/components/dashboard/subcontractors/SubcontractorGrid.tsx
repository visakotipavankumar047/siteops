"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { SubcontractorRecord } from "@/data/subcontractors";
import { SubcontractorCard } from "./SubcontractorCard";

interface SubcontractorGridProps {
  rows: SubcontractorRecord[];
  onView: (record: SubcontractorRecord) => void;
}

const PAGE_SIZE = 24;

export function SubcontractorGrid({ rows, onView }: SubcontractorGridProps) {
  const [page, setPage] = useState(0);
  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const slice = rows.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE);

  if (rows.length === 0) {
    return (
      <div className="border border-site-rule bg-site-white py-16 px-6 text-center">
        <p className="text-sm font-medium text-site-ink">
          No subcontractors match your current filters.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
        {slice.map((record) => (
          <SubcontractorCard key={record.id} record={record} onView={onView} />
        ))}
      </div>

      <div className="flex items-center justify-between border border-site-rule bg-site-white px-4 py-2.5 text-xs text-site-ink-muted">
        <span className="font-mono">
          Page {safePage + 1} of {totalPages.toLocaleString()} ·{" "}
          {rows.length.toLocaleString()} records
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safePage === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            aria-label="Previous grid page"
            className="border border-site-rule bg-site-ivory p-1.5 text-site-ink disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={safePage >= totalPages - 1}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            aria-label="Next grid page"
            className="border border-site-rule bg-site-ivory p-1.5 text-site-ink disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
