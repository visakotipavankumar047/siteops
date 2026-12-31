"use client";

import { useState } from "react";
import { Calendar } from "lucide-react";
import type { ComplianceRecord } from "@/data/compliance";

interface ExpirationTimelineProps {
  records: ComplianceRecord[];
  onSelect: (rec: ComplianceRecord) => void;
}

export function ExpirationTimeline({
  records,
  onSelect,
}: ExpirationTimelineProps) {
  const [windowDays, setWindowDays] = useState<7 | 30 | 90>(30);

  const upcoming = records
    .filter(
      (r) =>
        r.complianceStatus !== "Missing documentation" &&
        r.daysUntilExpiry >= -14 &&
        r.daysUntilExpiry <= windowDays
    )
    .sort((a, b) => a.daysUntilExpiry - b.daysUntilExpiry)
    .slice(0, 8);

  return (
    <section
      aria-labelledby="exp-timeline-heading"
      className="border border-site-rule bg-site-white p-5 flex flex-col h-full"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-site-rule pb-4 mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-site-forest" />
          <div>
            <h2 id="exp-timeline-heading" className="text-sm font-semibold text-site-ink">
              Certification expiration timeline
            </h2>
            <p className="text-xs text-site-ink-muted">
              Click any item to inspect details or request renewal
            </p>
          </div>
        </div>

        <div className="inline-flex border border-site-rule bg-site-ivory p-0.5">
          {([7, 30, 90] as const).map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={windowDays === d}
              onClick={() => setWindowDays(d)}
              className={`px-2.5 py-1 font-mono text-[11px] cursor-pointer ${
                windowDays === d
                  ? "bg-site-forest text-site-ivory"
                  : "text-site-ink-muted hover:text-site-ink"
              }`}
            >
              {d}d
            </button>
          ))}
        </div>
      </div>

      {upcoming.length === 0 ? (
        <p className="py-10 text-center text-xs text-site-ink-muted">
          No expirations within the next {windowDays} days.
        </p>
      ) : (
        <ul className="divide-y divide-site-rule">
          {upcoming.map((rec) => {
            const isExpired = rec.daysUntilExpiry < 0;
            return (
              <li key={rec.id}>
                <button
                  type="button"
                  onClick={() => onSelect(rec)}
                  className="w-full py-2.5 text-left flex items-center justify-between gap-3 hover:bg-site-ivory/70 px-2 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-site-ink truncate">
                      {rec.certType}
                    </p>
                    <p className="text-[11px] text-site-ink-muted truncate">
                      {rec.companyName} · {rec.location}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span
                      className={`inline-block px-2 py-0.5 font-mono text-[10px] font-medium ${
                        isExpired
                          ? "bg-site-danger-soft text-site-danger"
                          : rec.daysUntilExpiry <= 14
                            ? "bg-site-ivory-warm text-site-danger border border-site-danger/25"
                            : "bg-site-sage-soft text-site-forest"
                      }`}
                    >
                      {isExpired
                        ? `${Math.abs(rec.daysUntilExpiry)}d overdue`
                        : `in ${rec.daysUntilExpiry}d`}
                    </span>
                    <p className="font-mono text-[10px] text-site-ink-muted mt-0.5">
                      {rec.expirationDate}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
