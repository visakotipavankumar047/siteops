"use client";

import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useVirtualizer } from "@tanstack/react-virtual";
import { Bookmark, Columns2, Check, SlidersHorizontal } from "lucide-react";
import { FilterSelect } from "@/components/ui/FilterSelect";
import {
  generateSubcontractors,
  type SubcontractorRecord,
} from "@/data/subcontractors";
import { generateProjects, type ProjectRecord } from "@/data/projects";
import {
  PIPELINE_STAGES,
  scoreCandidatesForRequirement,
  type MatchCandidate,
  type MatchFilterOptions,
  type PipelineStatus,
} from "@/lib/matching-engine";
import {
  ComplianceStatus,
  VerificationStatus,
} from "@/components/dashboard/subcontractors/StatusBadges";
import { MatchScoreBreakdown } from "./MatchScoreBreakdown";
import { ComparisonDrawer } from "./ComparisonDrawer";
import { AssignmentModal } from "./AssignmentModal";

export function MatchingWorkspace() {
  const searchParams = useSearchParams();
  const initialProjectParam = searchParams.get("project");

  const [projects, setProjects] = useState<ProjectRecord[]>(() =>
    generateProjects(200)
  );
  const [subcontractors, setSubcontractors] = useState<SubcontractorRecord[]>(
    () => generateSubcontractors(10000)
  );

  const [selectedProjectId, setSelectedProjectId] = useState<string>(() => {
    const match = projects.find((p) => p.id === initialProjectParam);
    return match ? match.id : projects[0].id;
  });

  const project = useMemo(
    () => projects.find((p) => p.id === selectedProjectId) ?? projects[0],
    [projects, selectedProjectId]
  );

  const [selectedReqId, setSelectedReqId] = useState<string>(
    () => project.requirements[0]?.id ?? ""
  );

  const activeRequirement = useMemo(
    () =>
      project.requirements.find((r) => r.id === selectedReqId) ??
      project.requirements[0],
    [project, selectedReqId]
  );

  const [filterOptions, setFilterOptions] = useState<MatchFilterOptions>({
    maxDistanceKm: 550,
    minWorkers: 1,
    minRating: 0,
    minExperience: 0,
    verifiedOnly: true,
    requireValidCert: true,
  });

  const [sortBy, setSortBy] = useState<"score" | "availability" | "distance" | "experience">("score");
  const [pipelineMap, setPipelineMap] = useState<Record<string, PipelineStatus>>({});
  const [pipelineFilter, setPipelineFilter] = useState<"All" | PipelineStatus>("All");
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [assignOpen, setAssignOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const listScrollRef = useRef<HTMLDivElement>(null);

  const flash = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice((p) => (p === msg ? null : p)), 3200);
  };

  // Run deterministic scoring against all 10,000 subcontractors
  const matchResult = useMemo(() => {
    if (!activeRequirement) {
      return { candidates: [], excludedCount: 0, durationMs: 0 };
    }
    return scoreCandidatesForRequirement(
      subcontractors,
      project,
      activeRequirement,
      filterOptions
    );
  }, [subcontractors, project, activeRequirement, filterOptions]);

  const displayedCandidates = useMemo(() => {
    let list = matchResult.candidates;
    if (pipelineFilter !== "All") {
      list = list.filter(
        (c) => (pipelineMap[c.record.id] ?? "Suggested") === pipelineFilter
      );
    }
    if (sortBy === "score") return list;
    return [...list].sort((a, b) => {
      if (sortBy === "availability")
        return b.record.availableWorkers - a.record.availableWorkers;
      if (sortBy === "distance") return a.distanceKm - b.distanceKm;
      return b.record.yearsExperience - a.record.yearsExperience;
    });
  }, [matchResult.candidates, pipelineFilter, pipelineMap, sortBy]);

  const virtualizer = useVirtualizer({
    count: displayedCandidates.length,
    getScrollElement: () => listScrollRef.current,
    estimateSize: () => 92,
    overscan: 6,
  });

  const selectedCandidate: MatchCandidate | null = useMemo(() => {
    if (selectedCandidateId) {
      return (
        displayedCandidates.find((c) => c.record.id === selectedCandidateId) ??
        displayedCandidates[0] ??
        null
      );
    }
    return displayedCandidates[0] ?? null;
  }, [displayedCandidates, selectedCandidateId]);

  const compareCandidates = useMemo(
    () =>
      compareIds
        .map((id) => matchResult.candidates.find((c) => c.record.id === id))
        .filter((x): x is MatchCandidate => Boolean(x)),
    [compareIds, matchResult.candidates]
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) {
        flash("You can compare up to 3 subcontractors at once.");
        return prev;
      }
      return [...prev, id];
    });
  };

  const setPipelineStatus = (id: string, status: PipelineStatus) => {
    setPipelineMap((prev) => ({ ...prev, [id]: status }));
  };

  const handleConfirmAssignment = (workers: number) => {
    if (!selectedCandidate || !activeRequirement) return;
    const subId = selectedCandidate.record.id;

    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== project.id) return p;
        const reqs = p.requirements.map((r) =>
          r.id === activeRequirement.id
            ? { ...r, assigned: r.assigned + workers }
            : r
        );
        return {
          ...p,
          requirements: reqs,
          assignedWorkers: p.assignedWorkers + workers,
          subcontractors: p.subcontractors + 1,
        };
      })
    );

    setSubcontractors((prev) =>
      prev.map((s) =>
        s.id === subId
          ? {
              ...s,
              availableWorkers: Math.max(0, s.availableWorkers - workers),
              activeProjects: s.activeProjects + 1,
            }
          : s
      )
    );

    setPipelineStatus(subId, "Assigned");
    flash(`Assigned ${workers} workers from ${selectedCandidate.record.companyName} to ${project.name}.`);
  };

  const remainingWorkers = activeRequirement
    ? Math.max(0, activeRequirement.required - activeRequirement.assigned)
    : 0;

  const pendingCount = Object.values(pipelineMap).filter(
    (s) => s === "Shortlisted" || s === "Contacted"
  ).length;
  const assignedCount = Object.values(pipelineMap).filter(
    (s) => s === "Assigned"
  ).length;

  return (
    <div className="p-5 sm:p-6 lg:p-6 max-w-360 mx-auto space-y-4">
      {/* Header */}
      <header className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between border-b border-site-rule pb-4">
        <div>
          <p className="font-mono text-xs text-site-forest">
            Deterministic Engine · Scored {subcontractors.length.toLocaleString()} records in {matchResult.durationMs}ms
          </p>
          <h1 className="mt-1 text-2xl font-medium tracking-tight text-site-ink">
            Marketplace Matching
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="border border-site-rule bg-site-white px-3 py-1.5">
            <span className="text-site-ink-muted">Open req: </span>
            <span className="font-mono font-semibold text-site-ink">{remainingWorkers}</span>
          </div>
          <div className="border border-site-rule bg-site-white px-3 py-1.5">
            <span className="text-site-ink-muted">Pending: </span>
            <span className="font-mono font-semibold text-site-ink">{pendingCount}</span>
          </div>
          <div className="border border-site-rule bg-site-white px-3 py-1.5">
            <span className="text-site-ink-muted">Assigned: </span>
            <span className="font-mono font-semibold text-site-forest">{assignedCount}</span>
          </div>
          {compareIds.length > 0 && (
            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              className="inline-flex items-center gap-1.5 bg-site-forest px-3.5 py-2 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
            >
              <Columns2 className="h-3.5 w-3.5" />
              <span>Compare ({compareIds.length})</span>
            </button>
          )}
        </div>
      </header>

      {notice && (
        <div
          role="status"
          className="border border-site-forest/30 bg-site-sage-soft px-4 py-2 text-xs font-medium text-site-forest"
        >
          {notice}
        </div>
      )}

      {/* Three-panel desktop workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* LEFT PANEL: Project requirements & matching filters */}
        <aside className="lg:col-span-3 space-y-4">
          <div className="border border-site-rule bg-site-white p-4 space-y-4">
            <FilterSelect
              label="Project"
              value={project.id}
              minWidthClass="w-full"
              options={projects.slice(0, 40).map((p) => ({
                value: p.id,
                label: p.name,
              }))}
              onChange={(id) => {
                setSelectedProjectId(id);
                const nextP = projects.find((x) => x.id === id);
                if (nextP?.requirements[0]) {
                  setSelectedReqId(nextP.requirements[0].id);
                }
                setSelectedCandidateId(null);
              }}
            />

            <div className="border-t border-site-rule pt-3 space-y-1.5 text-xs">
              <p className="font-semibold text-site-ink">{project.name}</p>
              <p className="text-site-ink-muted">
                {project.location} · {project.category}
              </p>
              <p className="font-mono text-[11px] text-site-ink-muted">
                {project.startDate} → {project.completionDate}
              </p>
            </div>

            {/* Requirement tabs */}
            <div className="border-t border-site-rule pt-3">
              <p className="text-[11px] font-medium text-site-ink-muted mb-2">
                Trade requirements
              </p>
              <div className="space-y-1.5">
                {project.requirements.map((req) => {
                  const gap = Math.max(0, req.required - req.assigned);
                  const active = req.id === activeRequirement?.id;
                  return (
                    <button
                      key={req.id}
                      type="button"
                      onClick={() => {
                        setSelectedReqId(req.id);
                        setSelectedCandidateId(null);
                      }}
                      className={`w-full text-left border px-3 py-2 text-xs transition-colors cursor-pointer ${
                        active
                          ? "border-site-forest bg-site-sage-soft/55 text-site-ink"
                          : "border-site-rule bg-site-ivory text-site-ink-muted hover:text-site-ink"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-site-ink">{req.trade}</span>
                        <span className="font-mono text-[10px] text-site-forest">
                          {gap === 0 ? "Fulfilled" : `${gap} open`}
                        </span>
                      </div>
                      <p className="text-[10px] text-site-ink-muted mt-0.5 truncate">
                        {req.certification}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Matching Filters */}
          <div className="border border-site-rule bg-site-white p-4 space-y-3 text-xs">
            <div className="flex items-center gap-2 font-semibold text-site-ink border-b border-site-rule pb-2.5">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Eligibility &amp; Filters</span>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-site-ink-muted">Max distance</span>
                <span className="font-mono">{filterOptions.maxDistanceKm} km</span>
              </div>
              <input
                type="range"
                min={0}
                max={650}
                step={50}
                value={filterOptions.maxDistanceKm}
                onChange={(e) =>
                  setFilterOptions((p) => ({
                    ...p,
                    maxDistanceKm: Number(e.target.value),
                  }))
                }
                className="w-full accent-site-forest"
              />
            </div>

            <div>
              <label htmlFor="m-min-workers" className="block text-site-ink-muted mb-1">
                Min available workers
              </label>
              <input
                id="m-min-workers"
                type="number"
                min={0}
                value={filterOptions.minWorkers}
                onChange={(e) =>
                  setFilterOptions((p) => ({
                    ...p,
                    minWorkers: Number(e.target.value) || 0,
                  }))
                }
                className="h-8 w-full border border-site-rule bg-site-ivory px-2.5 text-xs"
              />
            </div>

            <label className="flex items-center gap-2 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={filterOptions.verifiedOnly}
                onChange={(e) =>
                  setFilterOptions((p) => ({
                    ...p,
                    verifiedOnly: e.target.checked,
                  }))
                }
                className="accent-site-forest"
              />
              <span>Verified subcontractors only</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filterOptions.requireValidCert}
                onChange={(e) =>
                  setFilterOptions((p) => ({
                    ...p,
                    requireValidCert: e.target.checked,
                  }))
                }
                className="accent-site-forest"
              />
              <span>Require valid certification</span>
            </label>

            <p className="border-t border-site-rule pt-2.5 font-mono text-[10px] text-site-ink-muted">
              {matchResult.candidates.length} eligible · {matchResult.excludedCount.toLocaleString()} excluded
            </p>
          </div>
        </aside>

        {/* CENTER PANEL: Virtualized ranked candidates */}
        <section className="lg:col-span-5 border border-site-rule bg-site-white flex flex-col">
          <div className="border-b border-site-rule p-3.5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-site-ink">
                Ranked candidates ({displayedCandidates.length})
              </h2>
              <FilterSelect
                label="Sort"
                value={sortBy}
                minWidthClass="min-w-32"
                options={[
                  { value: "score", label: "Match score" },
                  { value: "availability", label: "Availability" },
                  { value: "distance", label: "Distance" },
                  { value: "experience", label: "Experience" },
                ]}
                onChange={(v) =>
                  setSortBy(
                    v as "score" | "availability" | "distance" | "experience"
                  )
                }
              />
            </div>

            <div className="flex flex-wrap gap-1">
              {(["All", ...PIPELINE_STAGES] as const).map((stage) => (
                <button
                  key={stage}
                  type="button"
                  onClick={() => setPipelineFilter(stage)}
                  className={`px-2 py-0.5 text-[10px] font-medium border cursor-pointer ${
                    pipelineFilter === stage
                      ? "bg-site-forest text-site-ivory border-site-forest"
                      : "bg-site-ivory text-site-ink-muted border-site-rule"
                  }`}
                >
                  {stage}
                </button>
              ))}
            </div>
          </div>

          {displayedCandidates.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <p className="text-sm font-medium text-site-ink">
                No eligible candidates match these constraints.
              </p>
              <p className="text-xs text-site-ink-muted">
                Increase the max distance, lower minimum available workers, or relax certification filtering.
              </p>
              <button
                type="button"
                onClick={() =>
                  setFilterOptions({
                    maxDistanceKm: 650,
                    minWorkers: 1,
                    minRating: 0,
                    minExperience: 0,
                    verifiedOnly: false,
                    requireValidCert: false,
                  })
                }
                className="border border-site-forest px-3.5 py-1.5 text-xs font-medium text-site-forest hover:bg-site-forest hover:text-site-ivory cursor-pointer"
              >
                Relax matching filters
              </button>
            </div>
          ) : (
            <div
              ref={listScrollRef}
              className="relative h-[62svh] overflow-y-auto divide-y divide-site-rule"
            >
              <div
                style={{
                  height: `${virtualizer.getTotalSize()}px`,
                  position: "relative",
                }}
              >
                {virtualizer.getVirtualItems().map((vRow) => {
                  const candidate = displayedCandidates[vRow.index];
                  const { record, score, distanceKm } = candidate;
                  const isSelected = selectedCandidate?.record.id === record.id;
                  const inCompare = compareIds.includes(record.id);
                  const status = pipelineMap[record.id] ?? "Suggested";

                  return (
                    <div
                      key={record.id}
                      onClick={() => setSelectedCandidateId(record.id)}
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: `${vRow.size}px`,
                        transform: `translateY(${vRow.start}px)`,
                      }}
                      className={`px-4 py-3 border-b border-site-rule flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-site-sage-soft/55"
                          : "bg-site-white hover:bg-site-ivory/75"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="text-[13px] font-semibold text-site-ink truncate">
                            {record.companyName}
                          </p>
                          <span className="font-mono text-[10px] text-site-ink-muted shrink-0">
                            {status}
                          </span>
                        </div>
                        <p className="text-[11px] text-site-ink-muted mt-0.5 truncate">
                          {record.location} ({distanceKm} km) · {record.availableWorkers} avail · {record.yearsExperience}y exp
                        </p>
                        <div className="mt-1.5 flex items-center gap-2">
                          <VerificationStatus state={record.verificationStatus} />
                          <ComplianceStatus state={record.complianceStatus} />
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <span className="font-mono text-base font-semibold text-site-forest tabular-nums">
                          {score}
                        </span>
                        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                          <button
                            type="button"
                            onClick={() =>
                              setPipelineStatus(
                                record.id,
                                status === "Shortlisted" ? "Suggested" : "Shortlisted"
                              )
                            }
                            aria-label={`Shortlist ${record.companyName}`}
                            className={`p-1 border text-[10px] cursor-pointer ${
                              status === "Shortlisted"
                                ? "bg-site-forest text-site-ivory border-site-forest"
                                : "border-site-rule text-site-ink-muted hover:text-site-ink"
                            }`}
                          >
                            <Bookmark className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleCompare(record.id)}
                            aria-label={`Compare ${record.companyName}`}
                            className={`p-1 border text-[10px] cursor-pointer ${
                              inCompare
                                ? "bg-site-sage-soft text-site-forest border-site-forest"
                                : "border-site-rule text-site-ink-muted hover:text-site-ink"
                            }`}
                          >
                            {inCompare ? <Check className="h-3 w-3" /> : <Columns2 className="h-3 w-3" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* RIGHT PANEL: Match explanation & assignment */}
        <aside className="lg:col-span-4 lg:sticky lg:top-4 h-[70svh]">
          <MatchScoreBreakdown
            candidate={selectedCandidate}
            pipelineStatus={
              selectedCandidate
                ? (pipelineMap[selectedCandidate.record.id] ?? "Suggested")
                : "Suggested"
            }
            onAdvancePipeline={(status) => {
              if (selectedCandidate) {
                setPipelineStatus(selectedCandidate.record.id, status);
                flash(`Moved ${selectedCandidate.record.companyName} to ${status}.`);
              }
            }}
            onOpenAssign={() => setAssignOpen(true)}
          />
        </aside>
      </div>

      <ComparisonDrawer
        candidates={compareCandidates}
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        onRemove={(id) => setCompareIds((prev) => prev.filter((x) => x !== id))}
        onAssign={(c) => {
          setSelectedCandidateId(c.record.id);
          setAssignOpen(true);
        }}
      />

      {activeRequirement && (
        <AssignmentModal
          open={assignOpen}
          project={project}
          requirement={activeRequirement}
          candidate={selectedCandidate}
          onClose={() => setAssignOpen(false)}
          onConfirm={handleConfirmAssignment}
        />
      )}
    </div>
  );
}
