"use client";

import { Download, FolderPlus, FileCheck, Tag, X } from "lucide-react";

interface BulkActionToolbarProps {
  selectedCount: number;
  onClearSelection: () => void;
  onAssignProject: () => void;
  onRequestDocs: () => void;
  onSetAvailable: () => void;
  onAddTag: () => void;
  onExportSelected: () => void;
}

export function BulkActionToolbar({
  selectedCount,
  onClearSelection,
  onAssignProject,
  onRequestDocs,
  onSetAvailable,
  onAddTag,
  onExportSelected,
}: BulkActionToolbarProps) {
  if (selectedCount === 0) return null;

  return (
    <div
      role="region"
      aria-label="Bulk actions"
      className="flex flex-wrap items-center justify-between gap-3 border border-site-forest bg-site-forest text-site-ivory px-4 py-2.5"
    >
      <div className="flex items-center gap-3 text-xs font-medium">
        <span className="font-mono">{selectedCount} selected</span>
        <button
          type="button"
          onClick={onClearSelection}
          className="inline-flex items-center gap-1 text-site-ivory/75 hover:text-site-ivory cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
          <span>Clear</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <button
          type="button"
          onClick={onAssignProject}
          className="inline-flex items-center gap-1.5 border border-site-ivory/30 px-2.5 py-1.5 hover:bg-site-ivory/15 cursor-pointer"
        >
          <FolderPlus className="h-3.5 w-3.5" />
          <span>Assign to project</span>
        </button>
        <button
          type="button"
          onClick={onRequestDocs}
          className="inline-flex items-center gap-1.5 border border-site-ivory/30 px-2.5 py-1.5 hover:bg-site-ivory/15 cursor-pointer"
        >
          <FileCheck className="h-3.5 w-3.5" />
          <span>Request documents</span>
        </button>
        <button
          type="button"
          onClick={onSetAvailable}
          className="inline-flex items-center gap-1.5 border border-site-ivory/30 px-2.5 py-1.5 hover:bg-site-ivory/15 cursor-pointer"
        >
          <span>Mark available</span>
        </button>
        <button
          type="button"
          onClick={onAddTag}
          className="inline-flex items-center gap-1.5 border border-site-ivory/30 px-2.5 py-1.5 hover:bg-site-ivory/15 cursor-pointer"
        >
          <Tag className="h-3.5 w-3.5" />
          <span>Add tag</span>
        </button>
        <button
          type="button"
          onClick={onExportSelected}
          className="inline-flex items-center gap-1.5 bg-site-ivory text-site-ink px-2.5 py-1.5 font-medium hover:bg-site-sage-soft cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Export</span>
        </button>
      </div>
    </div>
  );
}
