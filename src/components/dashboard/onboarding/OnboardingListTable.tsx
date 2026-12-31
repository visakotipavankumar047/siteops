"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Eye } from "lucide-react";
import {
  getDocumentCompletion,
  type OnboardingApplication,
} from "@/data/onboarding";

interface OnboardingListTableProps {
  rows: OnboardingApplication[];
  onSelect: (app: OnboardingApplication) => void;
}

const PAGE_SIZE = 16;

export function OnboardingListTable({ rows, onSelect }: OnboardingListTableProps) {
  const [page, setPage] = useState(0);
  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const slice = rows.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE);

  return (
    <div className="border border-site-rule bg-site-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-230 border-collapse text-left">
          <thead className="border-b border-site-rule bg-site-ivory text-[11px] text-site-ink-muted">
            <tr>
              <th className="px-4 py-2.5 font-medium">ID</th>
              <th className="px-4 py-2.5 font-medium">Company</th>
              <th className="px-4 py-2.5 font-medium">Trade</th>
              <th className="px-4 py-2.5 font-medium">Location</th>
              <th className="px-4 py-2.5 font-medium">Stage</th>
              <th className="px-4 py-2.5 font-medium">Docs</th>
              <th className="px-4 py-2.5 font-medium">Reviewer</th>
              <th className="px-4 py-2.5 font-medium">Applied</th>
              <th className="px-4 py-2.5 font-medium">Priority</th>
              <th className="px-4 py-2.5 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-site-rule text-xs">
            {slice.length === 0 ? (
              <tr>
                <td colSpan={10} className="py-12 text-center text-site-ink-muted">
                  No applications match your current filters.
                </td>
              </tr>
            ) : (
              slice.map((app) => (
                <tr
                  key={app.id}
                  onClick={() => onSelect(app)}
                  className="hover:bg-site-ivory/70 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-2.5 font-mono text-[11px] text-site-ink-muted">
                    {app.id}
                  </td>
                  <td className="px-4 py-2.5 font-medium text-site-ink">
                    {app.companyName}
                  </td>
                  <td className="px-4 py-2.5 text-site-ink-muted">{app.trade}</td>
                  <td className="px-4 py-2.5 text-site-ink-muted">{app.location}</td>
                  <td className="px-4 py-2.5">
                    <span className="px-2 py-0.5 bg-site-sage-soft text-site-forest text-[11px] font-medium whitespace-nowrap">
                      {app.stage}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-site-ink">
                    {getDocumentCompletion(app)}%
                  </td>
                  <td className="px-4 py-2.5 text-site-ink-muted">{app.reviewer}</td>
                  <td className="px-4 py-2.5 font-mono text-[11px] text-site-ink-muted">
                    {app.applicationDate}
                  </td>
                  <td className="px-4 py-2.5">
                    <span
                      className={
                        app.priority === "High"
                          ? "text-site-danger font-medium"
                          : "text-site-ink-muted"
                      }
                    >
                      {app.priority}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelect(app);
                      }}
                      aria-label={`Review ${app.companyName}`}
                      className="p-1 text-site-ink-muted hover:text-site-forest cursor-pointer"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-site-rule bg-site-ivory px-4 py-2.5 text-xs text-site-ink-muted">
        <span className="font-mono">
          Page {safePage + 1} of {totalPages} · {rows.length} applications
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safePage === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            aria-label="Previous page"
            className="border border-site-rule bg-site-white p-1.5 text-site-ink disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={safePage >= totalPages - 1}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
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
