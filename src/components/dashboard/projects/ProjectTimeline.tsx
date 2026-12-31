"use client";

import { useState } from "react";
import Link from "next/link";
import type { ProjectRecord } from "@/data/projects";

interface ProjectTimelineProps {
  projects: ProjectRecord[];
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKS = ["W01", "W04", "W08", "W12", "W16", "W20", "W24", "W28", "W32", "W36", "W40", "W44"];

export function ProjectTimeline({ projects }: ProjectTimelineProps) {
  const [scale, setScale] = useState<"monthly" | "weekly">("monthly");
  const headers = scale === "monthly" ? MONTHS : WEEKS;
  const rows = projects.slice(0, 16);

  return (
    <div className="border border-site-rule bg-site-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-site-rule px-5 py-3.5">
        <div>
          <h2 className="text-sm font-semibold text-site-ink">
            Schedule timeline
          </h2>
          <p className="text-xs text-site-ink-muted">
            Showing first {rows.length} matching projects · progress overlay
          </p>
        </div>
        <div className="inline-flex border border-site-rule bg-site-ivory p-0.5">
          {(["monthly", "weekly"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setScale(s)}
              aria-pressed={scale === s}
              className={`px-2.5 py-1 text-[11px] font-medium capitalize cursor-pointer ${
                scale === s
                  ? "bg-site-forest text-site-ivory"
                  : "text-site-ink-muted hover:text-site-ink"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-220 p-5">
          <div className="grid grid-cols-12 gap-2 border-b border-site-rule pb-2 text-[10px] font-mono text-site-ink-muted pl-56">
            {headers.map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>

          <div className="divide-y divide-site-rule">
            {rows.map((project, idx) => {
              const startCol = Math.min(8, (idx % 6) + 1);
              const spanCols = Math.min(12 - startCol, 3 + (idx % 4));
              const leftPct = (startCol / 12) * 100;
              const widthPct = (spanCols / 12) * 100;

              return (
                <div
                  key={project.id}
                  className="flex items-center gap-4 py-3"
                >
                  <div className="w-52 shrink-0 min-w-0">
                    <Link
                      href={`/dashboard/projects/${project.id}`}
                      className="block text-xs font-medium text-site-ink truncate hover:text-site-forest"
                    >
                      {project.name}
                    </Link>
                    <p className="font-mono text-[10px] text-site-ink-muted">
                      {project.location} · {project.progress}%
                    </p>
                  </div>

                  <div className="relative flex-1 h-7 bg-site-ivory border border-site-rule">
                    <Link
                      href={`/dashboard/projects/${project.id}`}
                      title={`${project.name}: ${project.startDate} to ${project.completionDate} (${project.progress}%)`}
                      className="absolute top-1 bottom-1 bg-site-sage-soft border border-site-forest/30 overflow-hidden hover:border-site-forest transition-colors"
                      style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                    >
                      <span
                        className={`block h-full ${
                          project.status === "At risk"
                            ? "bg-site-danger/70"
                            : "bg-site-forest"
                        }`}
                        style={{ width: `${project.progress}%` }}
                      />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
