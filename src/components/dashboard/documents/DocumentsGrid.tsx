"use client";

import { useState } from "react";
import { FileText, ImageIcon, ChevronLeft, ChevronRight } from "lucide-react";
import type { DocumentRecord } from "@/data/documents";

interface DocumentsGridProps {
  documents: DocumentRecord[];
  onInspect: (doc: DocumentRecord) => void;
}

const PAGE_SIZE = 12;

export function DocumentsGrid({ documents, onInspect }: DocumentsGridProps) {
  const [page, setPage] = useState(0);
  const totalPages = Math.max(1, Math.ceil(documents.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const slice = documents.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE);

  if (documents.length === 0) {
    return (
      <div className="border border-site-rule bg-site-white py-14 text-center text-xs text-site-ink-muted">
        No documents match your current filters.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
        {slice.map((doc) => {
          const Icon = doc.fileType === "PDF" ? FileText : ImageIcon;
          return (
            <button
              key={doc.id}
              type="button"
              onClick={() => onInspect(doc)}
              className="group text-left border border-site-rule bg-site-white p-4 flex flex-col justify-between hover:border-site-forest transition-colors cursor-pointer"
            >
              <div className="h-24 w-full border border-site-rule bg-site-ivory flex flex-col items-center justify-center gap-1.5 mb-3">
                <Icon className="h-7 w-7 text-site-forest" strokeWidth={1.5} />
                <span className="font-mono text-[10px] text-site-ink-muted">
                  {doc.fileType} · {doc.fileSize}
                </span>
              </div>

              <div>
                <p className="text-xs font-semibold text-site-ink truncate group-hover:text-site-forest">
                  {doc.fileName}
                </p>
                <p className="text-[11px] text-site-ink-muted truncate mt-0.5">
                  {doc.category}
                </p>
                <p className="text-[11px] text-site-ink-muted truncate mt-0.5">
                  {doc.companyName}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-site-rule flex items-center justify-between text-[10px]">
                <span className="font-mono text-site-ink-muted">{doc.uploadDate}</span>
                <span className="font-medium text-site-forest">{doc.status}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between border border-site-rule bg-site-white px-4 py-2.5 text-xs text-site-ink-muted">
        <span className="font-mono">
          Page {safePage + 1} of {totalPages} · {documents.length} documents
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safePage === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="border border-site-rule bg-site-ivory p-1.5 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={safePage >= totalPages - 1}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            className="border border-site-rule bg-site-ivory p-1.5 disabled:opacity-40 cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
