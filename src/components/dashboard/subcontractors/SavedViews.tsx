"use client";

import { Bookmark, X } from "lucide-react";
import type { SavedView } from "@/data/subcontractors";

interface SavedViewsProps {
  views: SavedView[];
  onApply: (view: SavedView) => void;
  onDelete: (id: string) => void;
}

export function SavedViews({ views, onApply, onDelete }: SavedViewsProps) {
  if (views.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="inline-flex items-center gap-1 text-[11px] text-site-ink-muted mr-1">
        <Bookmark className="h-3 w-3" />
        <span>Views</span>
      </span>
      {views.map((view) => (
        <span
          key={view.id}
          className="inline-flex items-center border border-site-rule bg-site-white text-[11px]"
        >
          <button
            type="button"
            onClick={() => onApply(view)}
            className="px-2.5 py-1 font-medium text-site-ink hover:text-site-forest cursor-pointer"
          >
            {view.name}
          </button>
          <button
            type="button"
            onClick={() => onDelete(view.id)}
            aria-label={`Remove saved view ${view.name}`}
            className="px-1.5 py-1 border-l border-site-rule text-site-ink-muted hover:text-site-danger cursor-pointer"
          >
            <X className="h-3 w-3" />
          </button>
        </span>
      ))}
    </div>
  );
}
