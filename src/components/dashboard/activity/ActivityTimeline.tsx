"use client";

import type { ActivityEvent } from "@/data/activity";

interface ActivityTimelineProps {
  events: ActivityEvent[];
  onSelect: (ev: ActivityEvent) => void;
}

export function ActivityTimeline({ events, onSelect }: ActivityTimelineProps) {
  const slice = events.slice(0, 60);
  const grouped = new Map<string, ActivityEvent[]>();
  for (const ev of slice) {
    const arr = grouped.get(ev.dateGroup) ?? [];
    arr.push(ev);
    grouped.set(ev.dateGroup, arr);
  }

  return (
    <div className="space-y-5">
      {Array.from(grouped.entries()).map(([date, list]) => (
        <div key={date} className="border border-site-rule bg-site-white">
          <div className="border-b border-site-rule bg-site-ivory px-4 py-2 flex items-center justify-between">
            <span className="font-mono text-xs font-medium text-site-ink">{date}</span>
            <span className="font-mono text-[10px] text-site-ink-muted">
              {list.length} events shown
            </span>
          </div>

          <ul className="divide-y divide-site-rule">
            {list.map((ev) => (
              <li key={ev.id}>
                <button
                  type="button"
                  onClick={() => onSelect(ev)}
                  className="w-full text-left px-4 py-3 hover:bg-site-ivory/70 flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-site-ink">
                      {ev.action} · <span className="text-site-forest">{ev.entityName}</span>
                    </p>
                    <p className="text-[11px] text-site-ink-muted mt-0.5">
                      {ev.user} · {ev.module} · {ev.department}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-site-ink-muted shrink-0">
                    {ev.timestamp.slice(11)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
