"use client";

import { useMemo, useState } from "react";
import {
  FolderPlus,
  Upload,
  LayoutList,
  LayoutGrid,
  Search,
} from "lucide-react";
import { FilterSelect } from "@/components/ui/FilterSelect";
import {
  DOCUMENT_CATEGORIES,
  generateDocuments,
  type DocVerification,
  type DocumentCategory,
  type DocumentRecord,
} from "@/data/documents";
import { DocumentsTable } from "./DocumentsTable";
import { DocumentsGrid } from "./DocumentsGrid";
import { DocumentPreviewModal } from "./DocumentPreviewModal";
import { UploadDocumentModal } from "./UploadDocumentModal";

export function DocumentsWorkspace() {
  const [docs, setDocs] = useState<DocumentRecord[]>(() =>
    generateDocuments(140)
  );
  const [category, setCategory] = useState<"All" | DocumentCategory>("All");
  const [statusFilter, setStatusFilter] = useState<"All" | DocVerification>("All");
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [previewDoc, setPreviewDoc] = useState<DocumentRecord | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const flash = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice((p) => (p === msg ? null : p)), 3200);
  };

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { All: docs.length };
    for (const c of DOCUMENT_CATEGORIES) {
      map[c] = docs.filter((d) => d.category === c).length;
    }
    return map;
  }, [docs]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return docs.filter((d) => {
      if (category !== "All" && d.category !== category) return false;
      if (statusFilter !== "All" && d.status !== statusFilter) return false;
      if (q) {
        const hay = `${d.fileName} ${d.companyName} ${d.projectName} ${d.id}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [docs, category, statusFilter, search]);

  const toggleRow = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleUpdateStatus = (
    docId: string,
    status: DocVerification,
    reason?: string
  ) => {
    setDocs((prev) =>
      prev.map((d) =>
        d.id === docId
          ? {
              ...d,
              status,
              notes: reason ? `Rejected: ${reason}` : d.notes,
              lastModified: "2026-12-31",
            }
          : d
      )
    );
    setPreviewDoc((prev) => (prev && prev.id === docId ? { ...prev, status } : prev));
    flash(`Document ${docId} marked as ${status}.`);
  };

  return (
    <div className="p-5 sm:p-6 lg:p-8 max-w-360 mx-auto space-y-5">
      <header className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between border-b border-site-rule pb-5">
        <div>
          <p className="font-mono text-xs text-site-forest mb-1.5">
            {docs.length} documents · Synthetic repository
          </p>
          <h1 className="text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium tracking-[-0.03em] text-site-ink">
            Documents
          </h1>
          <p className="mt-1 text-sm text-site-ink-muted">
            Organize, preview, verify and version subcontractor and project files.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex h-9 border border-site-rule bg-site-white p-0.5">
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-pressed={viewMode === "list"}
              className={`px-2.5 cursor-pointer ${
                viewMode === "list"
                  ? "bg-site-forest text-site-ivory"
                  : "text-site-ink-muted"
              }`}
              aria-label="List view"
            >
              <LayoutList className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={`px-2.5 cursor-pointer ${
                viewMode === "grid"
                  ? "bg-site-forest text-site-ivory"
                  : "text-site-ink-muted"
              }`}
              aria-label="Grid view"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => flash("New folder dialog preview (demo mode).")}
            className="inline-flex h-9 items-center gap-1.5 border border-site-rule bg-site-white px-3.5 text-xs font-medium text-site-ink hover:border-site-forest cursor-pointer"
          >
            <FolderPlus className="h-3.5 w-3.5" />
            <span>Create Folder</span>
          </button>

          <button
            type="button"
            onClick={() => setUploadOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 bg-site-forest px-4 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Upload Document</span>
          </button>
        </div>
      </header>

      {notice && (
        <div role="status" className="border border-site-forest/30 bg-site-sage-soft px-4 py-2.5 text-xs font-medium text-site-forest">
          {notice}
        </div>
      )}

      {/* Categories strip */}
      <div className="flex flex-wrap gap-1.5">
        {(["All", ...DOCUMENT_CATEGORIES] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
              category === cat
                ? "bg-site-forest text-site-ivory border-site-forest font-medium"
                : "bg-site-white text-site-ink-muted border-site-rule hover:text-site-ink"
            }`}
          >
            {cat === "All" ? "All documents" : cat}{" "}
            <span className="font-mono text-[10px] opacity-75 ml-1">
              {categoryCounts[cat]}
            </span>
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div className="border border-site-rule bg-site-white p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-52 max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-site-ink-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search filename, company, project..."
            aria-label="Search documents"
            className="h-9 w-full border border-site-rule bg-site-ivory pl-9 pr-3 text-xs"
          />
        </div>

        <FilterSelect
          label="Status"
          value={statusFilter}
          minWidthClass="min-w-40"
          options={[
            { value: "All", label: "All statuses" },
            { value: "Verified", label: "Verified" },
            { value: "Pending review", label: "Pending review" },
            { value: "Expiring soon", label: "Expiring soon" },
            { value: "Rejected", label: "Rejected" },
          ]}
          onChange={(v) => setStatusFilter(v as "All" | DocVerification)}
        />
      </div>

      {/* Bulk action bar */}
      {selectedIds.size > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 bg-site-forest text-site-ivory px-4 py-2.5 text-xs">
          <span className="font-mono">{selectedIds.size} selected</span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => flash(`Requested verification for ${selectedIds.size} files.`)}
              className="border border-site-ivory/30 px-2.5 py-1 hover:bg-site-ivory/15 cursor-pointer"
            >
              Request verification
            </button>
            <button
              type="button"
              onClick={() => {
                setDocs((prev) => prev.filter((d) => !selectedIds.has(d.id)));
                flash(`Archived ${selectedIds.size} documents.`);
                setSelectedIds(new Set());
              }}
              className="border border-site-ivory/30 px-2.5 py-1 hover:bg-site-ivory/15 cursor-pointer"
            >
              Archive selected
            </button>
            <button
              type="button"
              onClick={() => setSelectedIds(new Set())}
              className="underline px-1 cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {viewMode === "list" ? (
        <DocumentsTable
          documents={filtered}
          selectedIds={selectedIds}
          onToggleRow={toggleRow}
          onInspect={setPreviewDoc}
        />
      ) : (
        <DocumentsGrid documents={filtered} onInspect={setPreviewDoc} />
      )}

      <DocumentPreviewModal
        doc={previewDoc}
        onClose={() => setPreviewDoc(null)}
        onUpdateStatus={handleUpdateStatus}
      />

      <UploadDocumentModal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onUpload={(doc) => {
          setDocs((prev) => [doc, ...prev]);
          flash(`Uploaded ${doc.fileName} (simulated local file).`);
        }}
      />
    </div>
  );
}
