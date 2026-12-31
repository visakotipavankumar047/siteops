"use client";

import {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import dynamic from "next/dynamic";
import { Download, Plus, Upload } from "lucide-react";
import {
  DEFAULT_FILTERS,
  computeDirectoryMetrics,
  exportSubcontractorsCsv,
  filterSubcontractors,
  generateSubcontractors,
  sortSubcontractors,
  type DirectoryFilters,
  type SavedView,
  type SortKey,
  type SubcontractorRecord,
} from "@/data/subcontractors";
import {
  SubcontractorMetrics,
  type MetricQuickFilter,
} from "./SubcontractorMetrics";
import {
  DirectoryToolbar,
  type DirectoryColumnOption,
} from "./DirectoryToolbar";
import { SavedViews } from "./SavedViews";
import { BulkActionToolbar } from "./BulkActionToolbar";
import { SubcontractorTable } from "./SubcontractorTable";
import { SubcontractorGrid } from "./SubcontractorGrid";

const AdvancedFilters = dynamic(
  () => import("./AdvancedFilters").then((m) => m.AdvancedFilters),
  { ssr: false }
);
const SubcontractorDetailDrawer = dynamic(
  () =>
    import("./SubcontractorDetailDrawer").then(
      (m) => m.SubcontractorDetailDrawer
    ),
  { ssr: false }
);
const AddSubcontractorForm = dynamic(
  () => import("./AddSubcontractorForm").then((m) => m.AddSubcontractorForm),
  { ssr: false }
);

const INITIAL_VISIBLE_COLUMNS: Record<string, boolean> = {
  trade: true,
  location: true,
  contact: true,
  workforce: true,
  available: true,
  verification: true,
  availability: true,
  compliance: true,
  projects: true,
  rating: true,
  activity: true,
};

const COLUMN_LABELS: Array<{ id: string; label: string }> = [
  { id: "trade", label: "Trade" },
  { id: "location", label: "Location" },
  { id: "contact", label: "Contact" },
  { id: "workforce", label: "Workforce" },
  { id: "available", label: "Available" },
  { id: "verification", label: "Verification" },
  { id: "availability", label: "Availability" },
  { id: "compliance", label: "Compliance" },
  { id: "projects", label: "Projects" },
  { id: "rating", label: "Rating" },
  { id: "activity", label: "Activity" },
];

export function SubcontractorDirectory() {
  const searchRef = useRef<HTMLInputElement>(null);

  // Lazy-initialize 10,000 deterministic records once
  const [records, setRecords] = useState<SubcontractorRecord[]>(() =>
    generateSubcontractors(10000)
  );
  const [filters, setFilters] = useState<DirectoryFilters>(DEFAULT_FILTERS);
  const [searchInput, setSearchInput] = useState("");
  const deferredSearch = useDeferredValue(searchInput);
  const [sortBy, setSortBy] = useState<SortKey>("companyName");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const [density, setDensity] = useState<"compact" | "comfortable">("compact");
  const [visibleColumns, setVisibleColumns] = useState(INITIAL_VISIBLE_COLUMNS);
  const [showColMenu, setShowColMenu] = useState(false);
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] =
    useState<SubcontractorRecord | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [savedViews, setSavedViews] = useState<SavedView[]>([
    {
      id: "view-default-avail",
      name: "Verified & Available",
      filters: {
        ...DEFAULT_FILTERS,
        verification: "Verified",
        availability: "Available",
      },
    },
  ]);
  const [notice, setNotice] = useState<string | null>(null);

  // Keyboard shortcut: "/" focuses global search
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inField =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;
      if (e.key === "/" && !inField) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const flashNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => {
      setNotice((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const metrics = useMemo(() => computeDirectoryMetrics(records), [records]);

  const effectiveFilters = useMemo<DirectoryFilters>(
    () => ({ ...filters, search: deferredSearch }),
    [filters, deferredSearch]
  );

  const filteredRows = useMemo(
    () => filterSubcontractors(records, effectiveFilters),
    [records, effectiveFilters]
  );

  const sortedRows = useMemo(
    () => sortSubcontractors(filteredRows, sortBy, sortDir),
    [filteredRows, sortBy, sortDir]
  );

  const activeQuickMetric: MetricQuickFilter | null = useMemo(() => {
    if (
      filters.verification === "Verified" &&
      filters.availability === "All" &&
      filters.compliance === "All"
    )
      return "verified";
    if (filters.availability === "Available" && filters.verification === "All")
      return "available";
    if (filters.availability === "Fully assigned") return "assigned";
    if (filters.verification === "Pending review") return "pending";
    if (filters.compliance === "Expired" || filters.compliance === "Missing documents")
      return "compliance";
    return "all";
  }, [filters]);

  const handleMetricSelect = (key: MetricQuickFilter) => {
    const base = { ...DEFAULT_FILTERS };
    if (key === "verified") base.verification = "Verified";
    else if (key === "available") base.availability = "Available";
    else if (key === "assigned") base.availability = "Fully assigned";
    else if (key === "pending") base.verification = "Pending review";
    else if (key === "compliance") base.compliance = "Expired";
    setFilters(base);
    setSearchInput("");
  };

  const updateFilter = <K extends keyof DirectoryFilters>(
    key: K,
    val: DirectoryFilters[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: val }));
  };

  const clearFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setSearchInput("");
  };

  const handleSort = (key: SortKey) => {
    if (sortBy === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(key);
      setSortDir("asc");
    }
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAllVisible = () => {
    const slice = sortedRows.slice(0, 50);
    const allIn = slice.every((r) => selectedIds.has(r.id));
    setSelectedIds((prev) => {
      const next = new Set(prev);
      slice.forEach((r) => {
        if (allIn) next.delete(r.id);
        else next.add(r.id);
      });
      return next;
    });
  };

  const handleSaveView = (name: string) => {
    setSavedViews((prev) => [
      ...prev,
      { id: `view-${Date.now()}`, name, filters: { ...filters } },
    ]);
    flashNotice(`Saved view "${name}"`);
  };

  const handleBulkAction = (label: string) => {
    flashNotice(`${label} queued for ${selectedIds.size} selected subcontractors (demo).`);
  };

  const handleBulkMarkAvailable = () => {
    setRecords((prev) =>
      prev.map((r) =>
        selectedIds.has(r.id) ? { ...r, availabilityStatus: "Available" } : r
      )
    );
    flashNotice(`Marked ${selectedIds.size} subcontractors as Available.`);
    setSelectedIds(new Set());
  };

  const handleExportSelected = () => {
    const selected = records.filter((r) => selectedIds.has(r.id));
    exportSubcontractorsCsv(selected, "siteops-selected-subcontractors.csv");
    flashNotice(`Exported ${selected.length} selected records.`);
  };

  const columnOptions: DirectoryColumnOption[] = COLUMN_LABELS.map((c) => ({
    id: c.id,
    label: c.label,
    visible: Boolean(visibleColumns[c.id]),
  }));

  return (
    <div className="p-5 sm:p-6 lg:p-8 max-w-360 mx-auto space-y-5">
      {/* Header */}
      <header className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between border-b border-site-rule pb-5">
        <div>
          <div className="flex items-center gap-3 mb-1.5">
            <span className="font-mono text-xs text-site-forest">
              Marketplace Directory
            </span>
            <span className="font-mono text-xs text-site-ink-muted">
              {records.length.toLocaleString()} records
            </span>
          </div>
          <h1 className="text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-site-ink">
            Subcontractors
          </h1>
          <p className="mt-1 text-sm text-site-ink-muted">
            Discover, verify, filter and coordinate specialist trade firms across Germany.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => flashNotice("CSV import preview ready (demo mode).")}
            className="inline-flex h-9 items-center gap-1.5 border border-site-rule bg-site-white px-3.5 text-xs font-medium text-site-ink hover:border-site-forest cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Import</span>
          </button>
          <button
            type="button"
            onClick={() => {
              exportSubcontractorsCsv(sortedRows.slice(0, 500));
              flashNotice(`Exported ${Math.min(sortedRows.length, 500)} matching rows.`);
            }}
            className="inline-flex h-9 items-center gap-1.5 border border-site-rule bg-site-white px-3.5 text-xs font-medium text-site-ink hover:border-site-forest cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export</span>
          </button>
          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 bg-site-forest px-4 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2} />
            <span>Add Subcontractor</span>
          </button>
        </div>
      </header>

      {/* Inline status feedback */}
      {notice && (
        <div
          role="status"
          className="border border-site-forest/30 bg-site-sage-soft px-4 py-2.5 text-xs font-medium text-site-forest"
        >
          {notice}
        </div>
      )}

      {/* Summary metrics strip */}
      <SubcontractorMetrics
        metrics={metrics}
        activeQuick={activeQuickMetric}
        onSelect={handleMetricSelect}
      />

      {/* Saved views */}
      <SavedViews
        views={savedViews}
        onApply={(view) => {
          setFilters(view.filters);
          flashNotice(`Applied view "${view.name}"`);
        }}
        onDelete={(id) =>
          setSavedViews((prev) => prev.filter((v) => v.id !== id))
        }
      />

      {/* Directory toolbar */}
      <DirectoryToolbar
        searchRef={searchRef}
        searchValue={searchInput}
        onSearchChange={setSearchInput}
        filters={filters}
        onUpdateFilter={updateFilter}
        onClearFilters={clearFilters}
        onOpenAdvanced={() => setAdvancedOpen(true)}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        density={density}
        onDensityChange={setDensity}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        columns={columnOptions}
        onToggleColumn={(id) =>
          setVisibleColumns((prev) => ({ ...prev, [id]: !prev[id] }))
        }
        showColMenu={showColMenu}
        onToggleColMenu={() => setShowColMenu((p) => !p)}
        resultCount={sortedRows.length}
      />

      {/* Contextual bulk actions */}
      <BulkActionToolbar
        selectedCount={selectedIds.size}
        onClearSelection={() => setSelectedIds(new Set())}
        onAssignProject={() => handleBulkAction("Assign to project")}
        onRequestDocs={() => handleBulkAction("Document request")}
        onSetAvailable={handleBulkMarkAvailable}
        onAddTag={() => handleBulkAction("Tag update")}
        onExportSelected={handleExportSelected}
      />

      {/* Primary Table / Grid view */}
      {viewMode === "table" ? (
        <SubcontractorTable
          rows={sortedRows}
          selectedIds={selectedIds}
          onToggleRow={toggleRow}
          onToggleAllVisible={toggleAllVisible}
          onSelectSubcontractor={setSelectedRecord}
          sortBy={sortBy}
          sortDir={sortDir}
          onSort={handleSort}
          density={density}
          visibleColumns={visibleColumns}
        />
      ) : (
        <SubcontractorGrid rows={sortedRows} onView={setSelectedRecord} />
      )}

      {/* Drawers & dialogs (lazy loaded) */}
      <AdvancedFilters
        open={advancedOpen}
        filters={filters}
        matchCount={sortedRows.length}
        onClose={() => setAdvancedOpen(false)}
        onUpdate={updateFilter}
        onClear={clearFilters}
        onSaveView={handleSaveView}
      />

      <SubcontractorDetailDrawer
        record={selectedRecord}
        onClose={() => setSelectedRecord(null)}
        onAction={(action, rec) =>
          flashNotice(`${action}: ${rec.companyName} (demo preview).`)
        }
      />

      <AddSubcontractorForm
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onAdd={(rec) => {
          setRecords((prev) => [rec, ...prev]);
          flashNotice(`Added ${rec.companyName} to the directory.`);
        }}
      />
    </div>
  );
}
