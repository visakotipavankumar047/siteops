"use client";

import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { Eye } from "lucide-react";
import type { ActivityEvent, ActivityStatus } from "@/data/activity";

interface ActivityTableProps {
  events: ActivityEvent[];
  onSelect: (ev: ActivityEvent) => void;
}

const STATUS_STYLE: Record<ActivityStatus, string> = {
  Success: "bg-site-sage-soft text-site-forest",
  Warning: "bg-site-danger-soft text-site-danger",
  Info: "bg-site-ivory-warm text-site-ink-muted border border-site-rule",
};

export function ActivityTable({ events, onSelect }: ActivityTableProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: events.length,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => 48,
    overscan: 8,
  });

  const vRows = virtualizer.getVirtualItems();
  const totalHeight = virtualizer.getTotalSize();

  if (events.length === 0) {
    return (
      <div className="border border-site-rule bg-site-white py-14 text-center text-xs text-site-ink-muted">
        No activity events match your current filters.
      </div>
    );
  }

  return (
    <div className="border border-site-rule bg-site-white">
      <div ref={scrollRef} className="relative max-h-[60svh] overflow-auto">
        <table className="w-full min-w-230 border-collapse text-left">
          <thead className="sticky top-0 z-10 border-b border-site-rule bg-site-ivory text-[11px] text-site-ink-muted">
            <tr>
              <th className="px-4 py-2.5 font-medium w-28">Event ID</th>
              <th className="px-4 py-2.5 font-medium w-36">Timestamp</th>
              <th className="px-4 py-2.5 font-medium w-36">User</th>
              <th className="px-4 py-2.5 font-medium">Action</th>
              <th className="px-4 py-2.5 font-medium w-44">Entity</th>
              <th className="px-4 py-2.5 font-medium w-28">Module</th>
              <th className="px-4 py-2.5 font-medium w-24">Status</th>
              <th className="px-4 py-2.5 font-medium w-16 text-right">View</th>
            </tr>
          </thead>
          <tbody>
            {vRows.length > 0 && vRows[0].start > 0 && (
              <tr aria-hidden="true">
                <td colSpan={8} style={{ height: `${vRows[0].start}px`, padding: 0 }} />
              </tr>
            )}
            {vRows.map((vr) => {
              const ev = events[vr.index];
              return (
                <tr
                  key={ev.id}
                  onClick={() => onSelect(ev)}
                  className="border-b border-site-rule hover:bg-site-ivory/70 cursor-pointer transition-colors"
                  style={{ height: "48px" }}
                >
                  <td className="px-4 font-mono text-[11px] text-site-ink-muted">
                    {ev.id}
                  </td>
                  <td className="px-4 font-mono text-[11px] text-site-ink-muted whitespace-nowrap">
                    {ev.timestamp}
                  </td>
                  <td className="px-4 text-xs text-site-ink whitespace-nowrap">
                    {ev.user}
                  </td>
                  <td className="px-4 text-xs font-medium text-site-ink truncate max-w-64">
                    {ev.action}
                  </td>
                  <td className="px-4 text-xs text-site-ink-muted truncate max-w-44">
                    {ev.entityName}
                  </td>
                  <td className="px-4 text-xs text-site-ink-muted">
                    {ev.module}
                  </td>
                  <td className="px-4">
                    <span className={`inline-block px-2 py-0.5 text-[10px] font-medium ${STATUS_STYLE[ev.status]}`}>
                      {ev.status}
                    </span>
                  </td>
                  <td className="px-4 text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelect(ev);
                      }}
                      aria-label={`Inspect ${ev.id}`}
                      className="p-1 text-site-ink-muted hover:text-site-forest cursor-pointer"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
            {vRows.length > 0 && totalHeight - vRows[vRows.length - 1].end > 0 && (
              <tr aria-hidden="true">
                <td
                  colSpan={8}
                  style={{
                    height: `${totalHeight - vRows[vRows.length - 1].end}px`,
                    padding: 0,
                  }}
                />
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-site-rule bg-site-ivory px-4 py-2 text-[11px] text-site-ink-muted">
        <span className="font-mono">
          Virtualized · {events.length.toLocaleString()} events
        </span>
        <span>Frontend demonstration log — not an immutable audit trail</span>
      </div>
    </div>
  );
}
