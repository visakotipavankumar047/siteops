"use client";

import { useMemo, useState } from "react";
import { Download, Search, LayoutList, Clock } from "lucide-react";
import { FilterSelect } from "@/components/ui/FilterSelect";
import {
  ACTIVITY_MODULES,
  ACTIVITY_USERS,
  exportActivityCsv,
  generateActivityEvents,
  type ActivityEvent,
  type ActivityModule,
  type ActivityStatus,
} from "@/data/activity";
import { ActivityTable } from "./ActivityTable";
import { ActivityTimeline } from "./ActivityTimeline";
import { EventDetailDrawer } from "./EventDetailDrawer";

export function ActivityWorkspace() {
  const [events] = useState<ActivityEvent[]>(() => generateActivityEvents(5000));
  const [search, setSearch] = useState("");
  const [moduleFilter, setModuleFilter] = useState<"All" | ActivityModule>("All");
  const [userFilter, setUserFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState<"All" | ActivityStatus>("All");
  const [viewMode, setViewMode] = useState<"table" | "timeline">("table");
  const [selectedEvent, setSelectedEvent] = useState<ActivityEvent | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events.filter((e) => {
      if (moduleFilter !== "All" && e.module !== moduleFilter) return false;
      if (userFilter !== "All" && e.user !== userFilter) return false;
      if (statusFilter !== "All" && e.status !== statusFilter) return false;
      if (q) {
        const hay = `${e.id} ${e.action} ${e.entityName} ${e.user} ${e.projectName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [events, search, moduleFilter, userFilter, statusFilter]);

  const metrics = useMemo(() => {
    return [
      { label: "Total events", value: filtered.length },
      { label: "Assignments", value: filtered.filter((e) => e.module === "Matching").length },
      { label: "Sub updates", value: filtered.filter((e) => e.module === "Subcontractors").length },
      { label: "Doc reviews", value: filtered.filter((e) => e.module === "Documents").length },
      { label: "Onboarding", value: filtered.filter((e) => e.module === "Onboarding").length },
      { label: "Compliance", value: filtered.filter((e) => e.module === "Compliance").length },
    ];
  }, [filtered]);

  return (
    <div className="p-5 sm:p-6 lg:p-8 max-w-360 mx-auto space-y-5">
      <header className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between border-b border-site-rule pb-5">
        <div>
          <p className="font-mono text-xs text-site-forest mb-1.5">
            {events.length.toLocaleString()} demo events · Frontend trace log
          </p>
          <h1 className="text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium tracking-[-0.03em] text-site-ink">
            Activity Logs
          </h1>
          <p className="mt-1 text-sm text-site-ink-muted">
            Inspect operational changes across subcontractors, projects, matching and compliance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex h-9 border border-site-rule bg-site-white p-0.5">
            <button
              type="button"
              onClick={() => setViewMode("table")}
              aria-pressed={viewMode === "table"}
              className={`inline-flex items-center gap-1.5 px-2.5 text-xs font-medium cursor-pointer ${
                viewMode === "table" ? "bg-site-forest text-site-ivory" : "text-site-ink-muted"
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" />
              <span>Table</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("timeline")}
              aria-pressed={viewMode === "timeline"}
              className={`inline-flex items-center gap-1.5 px-2.5 text-xs font-medium cursor-pointer ${
                viewMode === "timeline" ? "bg-site-forest text-site-ivory" : "text-site-ink-muted"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>Timeline</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => exportActivityCsv(filtered.slice(0, 1000))}
            className="inline-flex h-9 items-center gap-1.5 bg-site-forest px-4 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Activity</span>
          </button>
        </div>
      </header>

      <section className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 border border-site-rule bg-site-white divide-y sm:divide-y-0 sm:divide-x divide-site-rule">
        {metrics.map((m) => (
          <div key={m.label} className="px-4 py-3">
            <p className="text-[11px] font-medium text-site-ink-muted truncate">{m.label}</p>
            <p className="mt-1 text-xl font-medium text-site-ink tabular-nums">
              {m.value.toLocaleString()}
            </p>
          </div>
        ))}
      </section>

      <div className="border border-site-rule bg-site-white p-3.5 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-52 max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-site-ink-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search event ID, action, entity, user..."
            aria-label="Search activity logs"
            className="h-9 w-full border border-site-rule bg-site-ivory pl-9 pr-3 text-xs"
          />
        </div>

        <FilterSelect
          label="Module"
          value={moduleFilter}
          minWidthClass="min-w-36"
          options={[
            { value: "All", label: "All modules" },
            ...ACTIVITY_MODULES.map((m) => ({ value: m, label: m })),
          ]}
          onChange={(v) => setModuleFilter(v as "All" | ActivityModule)}
        />
        <FilterSelect
          label="User"
          value={userFilter}
          minWidthClass="min-w-40"
          options={[
            { value: "All", label: "All users" },
            ...ACTIVITY_USERS.map((u) => ({ value: u, label: u })),
          ]}
          onChange={setUserFilter}
        />
        <FilterSelect
          label="Status"
          value={statusFilter}
          minWidthClass="min-w-32"
          options={[
            { value: "All", label: "All" },
            { value: "Success", label: "Success" },
            { value: "Warning", label: "Warning" },
            { value: "Info", label: "Info" },
          ]}
          onChange={(v) => setStatusFilter(v as "All" | ActivityStatus)}
        />
      </div>

      {viewMode === "table" ? (
        <ActivityTable events={filtered} onSelect={setSelectedEvent} />
      ) : (
        <ActivityTimeline events={filtered} onSelect={setSelectedEvent} />
      )}

      <EventDetailDrawer
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  );
}
