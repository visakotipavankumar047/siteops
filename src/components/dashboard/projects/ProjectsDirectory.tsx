"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  Download,
  Plus,
  Search,
  LayoutGrid,
  LayoutList,
  GanttChartSquare,
  X,
} from "lucide-react";
import { FilterSelect } from "@/components/ui/FilterSelect";
import { GERMAN_LOCATIONS, type GermanLocation } from "@/data/subcontractors";
import {
  DEFAULT_PROJECT_FILTERS,
  PROJECT_CATEGORIES,
  PROJECT_COMPLIANCE_STATES,
  PROJECT_PRIORITIES,
  PROJECT_STATUSES,
  computeProjectMetrics,
  exportProjectsListCsv,
  filterProjects,
  generateProjects,
  type ProjectCategory,
  type ProjectCompliance,
  type ProjectFilters,
  type ProjectPriority,
  type ProjectRecord,
  type ProjectStatus,
} from "@/data/projects";
import { ProjectMetrics } from "./ProjectMetrics";
import { ProjectGrid } from "./ProjectGrid";
import { ProjectsTable } from "./ProjectsTable";

const ProjectTimeline = dynamic(
  () => import("./ProjectTimeline").then((m) => m.ProjectTimeline),
  {
    ssr: false,
    loading: () => (
      <div className="border border-site-rule bg-site-white h-96 animate-pulse" />
    ),
  }
);

const CreateProjectModal = dynamic(
  () => import("./CreateProjectModal").then((m) => m.CreateProjectModal),
  { ssr: false }
);

export function ProjectsDirectory() {
  const [projects, setProjects] = useState<ProjectRecord[]>(() =>
    generateProjects(200)
  );
  const [filters, setFilters] = useState<ProjectFilters>(DEFAULT_PROJECT_FILTERS);
  const [viewMode, setViewMode] = useState<"grid" | "table" | "timeline">("grid");
  const [createOpen, setCreateOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const metrics = useMemo(() => computeProjectMetrics(projects), [projects]);
  const filtered = useMemo(
    () => filterProjects(projects, filters),
    [projects, filters]
  );

  const hasFilters =
    filters.search !== "" ||
    filters.location !== "All" ||
    filters.category !== "All" ||
    filters.status !== "All" ||
    filters.priority !== "All" ||
    filters.compliance !== "All";

  const flash = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice((prev) => (prev === msg ? null : prev)), 3000);
  };

  return (
    <div className="p-5 sm:p-6 lg:p-8 max-w-360 mx-auto space-y-5">
      <header className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between border-b border-site-rule pb-5">
        <div>
          <div className="flex items-center gap-3 mb-1.5">
            <span className="font-mono text-xs text-site-forest">
              Portfolio Operations
            </span>
            <span className="font-mono text-xs text-site-ink-muted">
              {projects.length} projects
            </span>
          </div>
          <h1 className="text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-site-ink">
            Projects
          </h1>
          <p className="mt-1 text-sm text-site-ink-muted">
            Coordinate German commercial, residential, industrial and infrastructure builds.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Project view mode"
            className="inline-flex h-9 border border-site-rule bg-site-white p-0.5"
          >
            {[
              { id: "grid" as const, label: "Grid", Icon: LayoutGrid },
              { id: "table" as const, label: "Table", Icon: LayoutList },
              { id: "timeline" as const, label: "Timeline", Icon: GanttChartSquare },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={viewMode === id}
                onClick={() => setViewMode(id)}
                className={`inline-flex items-center gap-1.5 px-2.5 text-xs font-medium transition-colors cursor-pointer ${
                  viewMode === id
                    ? "bg-site-forest text-site-ivory"
                    : "text-site-ink-muted hover:text-site-ink"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              exportProjectsListCsv(filtered);
              flash(`Exported ${filtered.length} projects.`);
            }}
            className="inline-flex h-9 items-center gap-1.5 border border-site-rule bg-site-white px-3.5 text-xs font-medium text-site-ink hover:border-site-forest cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export</span>
          </button>

          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 bg-site-forest px-4 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2} />
            <span>Create Project</span>
          </button>
        </div>
      </header>

      {notice && (
        <div
          role="status"
          className="border border-site-forest/30 bg-site-sage-soft px-4 py-2.5 text-xs font-medium text-site-forest"
        >
          {notice}
        </div>
      )}

      <ProjectMetrics
        metrics={metrics}
        activeStatus={filters.status}
        onSelectStatus={(status) => setFilters((prev) => ({ ...prev, status }))}
      />

      {/* Filter toolbar using custom FilterSelect */}
      <div className="border border-site-rule bg-site-white p-3.5 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-52 max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-site-ink-muted" />
            <input
              type="search"
              value={filters.search}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, search: e.target.value }))
              }
              placeholder="Search name, code, city, manager..."
              aria-label="Search projects"
              className="h-9 w-full border border-site-rule bg-site-ivory pl-9 pr-3 text-xs text-site-ink focus-visible:outline-2 focus-visible:outline-site-forest"
            />
          </div>

          <FilterSelect
            label="City"
            value={filters.location}
            minWidthClass="min-w-32"
            options={[
              { value: "All", label: "All cities" },
              ...GERMAN_LOCATIONS.map((c) => ({ value: c, label: c })),
            ]}
            onChange={(v) =>
              setFilters((p) => ({ ...p, location: v as "All" | GermanLocation }))
            }
          />
          <FilterSelect
            label="Type"
            value={filters.category}
            minWidthClass="min-w-36"
            options={[
              { value: "All", label: "All types" },
              ...PROJECT_CATEGORIES.map((c) => ({ value: c, label: c })),
            ]}
            onChange={(v) =>
              setFilters((p) => ({ ...p, category: v as "All" | ProjectCategory }))
            }
          />
          <FilterSelect
            label="Status"
            value={filters.status}
            minWidthClass="min-w-40"
            options={[
              { value: "All", label: "All statuses" },
              ...PROJECT_STATUSES.map((s) => ({ value: s, label: s })),
            ]}
            onChange={(v) =>
              setFilters((p) => ({ ...p, status: v as "All" | ProjectStatus }))
            }
          />
          <FilterSelect
            label="Priority"
            value={filters.priority}
            minWidthClass="min-w-32"
            options={[
              { value: "All", label: "All" },
              ...PROJECT_PRIORITIES.map((s) => ({ value: s, label: s })),
            ]}
            onChange={(v) =>
              setFilters((p) => ({ ...p, priority: v as "All" | ProjectPriority }))
            }
          />
          <FilterSelect
            label="Compliance"
            value={filters.compliance}
            minWidthClass="min-w-36"
            options={[
              { value: "All", label: "All states" },
              ...PROJECT_COMPLIANCE_STATES.map((s) => ({ value: s, label: s })),
            ]}
            onChange={(v) =>
              setFilters((p) => ({
                ...p,
                compliance: v as "All" | ProjectCompliance,
              }))
            }
          />
        </div>

        {hasFilters && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-site-rule text-xs">
            <span className="font-mono text-site-ink-muted">
              {filtered.length} matching
            </span>
            <button
              type="button"
              onClick={() => setFilters(DEFAULT_PROJECT_FILTERS)}
              className="inline-flex items-center gap-1 text-site-forest hover:text-site-danger cursor-pointer font-medium"
            >
              <X className="h-3 w-3" />
              <span>Clear all filters</span>
            </button>
          </div>
        )}
      </div>

      {/* Active view */}
      {viewMode === "grid" && <ProjectGrid projects={filtered} />}
      {viewMode === "table" && <ProjectsTable projects={filtered} />}
      {viewMode === "timeline" && <ProjectTimeline projects={filtered} />}

      <CreateProjectModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreate={(p) => {
          setProjects((prev) => [p, ...prev]);
          flash(`Created project "${p.name}".`);
        }}
      />
    </div>
  );
}
