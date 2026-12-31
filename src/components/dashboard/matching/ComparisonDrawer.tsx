"use client";

import { X } from "lucide-react";
import type { MatchCandidate } from "@/lib/matching-engine";

interface ComparisonDrawerProps {
  candidates: MatchCandidate[];
  open: boolean;
  onClose: () => void;
  onRemove: (id: string) => void;
  onAssign: (candidate: MatchCandidate) => void;
}

export function ComparisonDrawer({
  candidates,
  open,
  onClose,
  onRemove,
  onAssign,
}: ComparisonDrawerProps) {
  if (!open || candidates.length === 0) return null;

  const rows: Array<{ label: string; render: (c: MatchCandidate) => string }> = [
    { label: "Overall match score", render: (c) => `${c.score} / 100` },
    { label: "Available workforce", render: (c) => `${c.record.availableWorkers} workers` },
    { label: "Primary trade", render: (c) => c.record.trade },
    { label: "Distance to site", render: (c) => `${c.distanceKm} km (${c.record.location})` },
    { label: "Compliance status", render: (c) => c.record.complianceStatus },
    { label: "Relevant experience", render: (c) => `${c.record.yearsExperience} years` },
    { label: "Availability date", render: (c) => c.record.availabilityDate },
    { label: "Active projects", render: (c) => `${c.record.activeProjects}` },
    { label: "Rating", render: (c) => `${c.record.rating.toFixed(1)} / 5.0` },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Compare subcontractor candidates"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-site-ink/40 backdrop-blur-[1px]"
      />
      <div className="relative z-10 w-full max-w-4xl max-h-[85svh] overflow-auto border border-site-rule bg-site-white">
        <div className="flex items-center justify-between border-b border-site-rule px-5 py-4">
          <div>
            <h2 className="text-sm font-semibold text-site-ink">
              Side-by-side comparison ({candidates.length} / 3)
            </h2>
            <p className="text-xs text-site-ink-muted">
              Evaluate capacity, distance and compliance before assigning.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            className="p-1.5 text-site-ink-muted hover:text-site-ink cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left min-w-150">
            <thead>
              <tr className="border-b border-site-rule bg-site-ivory">
                <th className="w-44 px-5 py-3 text-xs font-medium text-site-ink-muted">
                  Attribute
                </th>
                {candidates.map((c) => (
                  <th key={c.record.id} className="px-4 py-3 text-xs font-semibold text-site-ink">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate">{c.record.companyName}</span>
                      <button
                        type="button"
                        onClick={() => onRemove(c.record.id)}
                        aria-label={`Remove ${c.record.companyName}`}
                        className="text-site-ink-muted hover:text-site-danger cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-site-rule text-xs">
              {rows.map((row) => (
                <tr key={row.label}>
                  <td className="px-5 py-2.5 text-site-ink-muted font-medium">
                    {row.label}
                  </td>
                  {candidates.map((c) => (
                    <td key={c.record.id} className="px-4 py-2.5 text-site-ink font-mono">
                      {row.render(c)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="px-5 py-3" />
                {candidates.map((c) => (
                  <td key={c.record.id} className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onAssign(c);
                      }}
                      className="w-full bg-site-forest px-3 py-2 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
                    >
                      Assign
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
