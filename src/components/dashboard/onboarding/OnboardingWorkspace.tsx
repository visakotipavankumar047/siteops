"use client";

import { useMemo, useState } from "react";
import { Plus, Search, Kanban, List, AlertCircle } from "lucide-react";
import { FilterSelect } from "@/components/ui/FilterSelect";
import { GERMAN_LOCATIONS, TRADE_TYPES } from "@/data/subcontractors";
import {
  ONBOARDING_STAGES,
  REVIEWERS,
  generateOnboardingApplications,
  validateStageTransition,
  type DocReviewStatus,
  type OnboardingApplication,
  type OnboardingStage,
  type VerificationChecks,
} from "@/data/onboarding";
import { OnboardingKanban } from "./OnboardingKanban";
import { OnboardingListTable } from "./OnboardingListTable";
import { ApplicationDetailDrawer } from "./ApplicationDetailDrawer";
import { NewApplicationModal } from "./NewApplicationModal";

export function OnboardingWorkspace() {
  const [apps, setApps] = useState<OnboardingApplication[]>(() =>
    generateOnboardingApplications(500)
  );
  const [search, setSearch] = useState("");
  const [reviewerFilter, setReviewerFilter] = useState("All");
  const [tradeFilter, setTradeFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");
  const [viewMode, setViewMode] = useState<"board" | "list">("board");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [newOpen, setNewOpen] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; isError?: boolean } | null>(null);

  const flash = (text: string, isError = false) => {
    setFeedback({ text, isError });
    window.setTimeout(() => setFeedback((p) => (p?.text === text ? null : p)), 4000);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return apps.filter((a) => {
      if (reviewerFilter !== "All" && a.reviewer !== reviewerFilter) return false;
      if (tradeFilter !== "All" && a.trade !== tradeFilter) return false;
      if (locationFilter !== "All" && a.location !== locationFilter) return false;
      if (q) {
        const hay = `${a.companyName} ${a.id} ${a.trade} ${a.location} ${a.reviewer}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [apps, search, reviewerFilter, tradeFilter, locationFilter]);

  const grouped = useMemo(() => {
    const map: Record<OnboardingStage, OnboardingApplication[]> = {
      "New Application": [],
      "Documents Required": [],
      "Document Review": [],
      Verification: [],
      Approved: [],
      Rejected: [],
    };
    for (const app of filtered) {
      map[app.stage].push(app);
    }
    return map;
  }, [filtered]);

  const metrics = useMemo(() => {
    const totalPending = apps.filter(
      (a) => a.stage !== "Approved" && a.stage !== "Rejected"
    ).length;
    const avgDays =
      Math.round(
        (apps.reduce((s, a) => s + a.daysInStage, 0) / Math.max(apps.length, 1)) * 10
      ) / 10;
    return [
      { label: "New applications", value: apps.filter((a) => a.stage === "New Application").length },
      { label: "In progress", value: totalPending },
      { label: "Pending documents", value: apps.filter((a) => a.stage === "Documents Required").length },
      { label: "Pending verification", value: apps.filter((a) => a.stage === "Verification").length },
      { label: "Approved", value: apps.filter((a) => a.stage === "Approved").length },
      { label: "Avg time in stage", value: `${avgDays}d` },
    ];
  }, [apps]);

  const selectedApp = useMemo(
    () => apps.find((a) => a.id === selectedId) ?? null,
    [apps, selectedId]
  );

  const handleMoveStage = (
    appId: string,
    target: OnboardingStage,
    rejectionReason?: string
  ) => {
    const app = apps.find((a) => a.id === appId);
    if (!app || app.stage === target) return;

    const candidateApp = rejectionReason ? { ...app, rejectionReason } : app;
    const check = validateStageTransition(candidateApp, target);
    if (!check.allowed) {
      flash(check.reason ?? "Invalid stage transition.", true);
      return;
    }

    setApps((prev) =>
      prev.map((a) =>
        a.id === appId
          ? {
              ...a,
              stage: target,
              daysInStage: 0,
              rejectionReason: target === "Rejected" ? rejectionReason : undefined,
              timeline: [
                {
                  id: `ev-${Date.now()}`,
                  text: `Moved from ${a.stage} to ${target}${rejectionReason ? `: ${rejectionReason}` : ""}`,
                  actor: a.reviewer,
                  timestamp: "Just now",
                },
                ...a.timeline,
              ],
            }
          : a
      )
    );
    flash(`${app.companyName} moved to ${target}.`);
  };

  const handleUpdateDocStatus = (
    appId: string,
    docId: string,
    status: DocReviewStatus
  ) => {
    setApps((prev) =>
      prev.map((a) => {
        if (a.id !== appId) return a;
        const docs = a.documents.map((d) => (d.id === docId ? { ...d, status } : d));
        return {
          ...a,
          documents: docs,
          timeline: [
            { id: `ev-${Date.now()}`, text: `Document marked ${status}`, actor: a.reviewer, timestamp: "Just now" },
            ...a.timeline,
          ],
        };
      })
    );
  };

  const handleToggleCheck = (appId: string, key: keyof VerificationChecks) => {
    setApps((prev) =>
      prev.map((a) =>
        a.id === appId ? { ...a, checks: { ...a.checks, [key]: !a.checks[key] } } : a
      )
    );
  };

  const handleAssignReviewer = (appId: string, reviewer: string) => {
    setApps((prev) =>
      prev.map((a) =>
        a.id === appId
          ? {
              ...a,
              reviewer,
              timeline: [
                { id: `ev-${Date.now()}`, text: `Reviewer assigned: ${reviewer}`, actor: "Marketplace Ops", timestamp: "Just now" },
                ...a.timeline,
              ],
            }
          : a
      )
    );
    flash(`Assigned ${reviewer}.`);
  };

  return (
    <div className="p-5 sm:p-6 lg:p-8 max-w-360 mx-auto space-y-5">
      <header className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between border-b border-site-rule pb-5">
        <div>
          <p className="font-mono text-xs text-site-forest mb-1.5">
            {apps.length} total applications · {ONBOARDING_STAGES.length} stages
          </p>
          <h1 className="text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium tracking-[-0.03em] text-site-ink">
            Onboarding
          </h1>
          <p className="mt-1 text-sm text-site-ink-muted">
            Move subcontractors from application through document review, verification and approval.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex h-9 border border-site-rule bg-site-white p-0.5">
            <button
              type="button"
              onClick={() => setViewMode("board")}
              aria-pressed={viewMode === "board"}
              className={`inline-flex items-center gap-1.5 px-2.5 text-xs font-medium cursor-pointer ${
                viewMode === "board" ? "bg-site-forest text-site-ivory" : "text-site-ink-muted"
              }`}
            >
              <Kanban className="h-3.5 w-3.5" />
              <span>Board</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-pressed={viewMode === "list"}
              className={`inline-flex items-center gap-1.5 px-2.5 text-xs font-medium cursor-pointer ${
                viewMode === "list" ? "bg-site-forest text-site-ivory" : "text-site-ink-muted"
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span>List</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setNewOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 bg-site-forest px-4 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2} />
            <span>New Application</span>
          </button>
        </div>
      </header>

      {feedback && (
        <div
          role={feedback.isError ? "alert" : "status"}
          className={`flex items-center gap-2 border px-4 py-2.5 text-xs font-medium ${
            feedback.isError
              ? "border-site-danger/35 bg-site-danger-soft text-site-danger"
              : "border-site-forest/30 bg-site-sage-soft text-site-forest"
          }`}
        >
          {feedback.isError && <AlertCircle className="h-4 w-4 shrink-0" />}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Metrics strip */}
      <section className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 border border-site-rule bg-site-white divide-y sm:divide-y-0 sm:divide-x divide-site-rule">
        {metrics.map((m) => (
          <div key={m.label} className="px-4 py-3">
            <p className="text-[11px] font-medium text-site-ink-muted truncate">{m.label}</p>
            <p className="mt-1 text-xl font-medium text-site-ink tabular-nums">{m.value}</p>
          </div>
        ))}
      </section>

      {/* Filter toolbar */}
      <div className="border border-site-rule bg-site-white p-3.5 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-52 max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-site-ink-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search company, ID, reviewer..."
            aria-label="Search onboarding applications"
            className="h-9 w-full border border-site-rule bg-site-ivory pl-9 pr-3 text-xs text-site-ink"
          />
        </div>

        <FilterSelect
          label="Reviewer"
          value={reviewerFilter}
          minWidthClass="min-w-40"
          options={[{ value: "All", label: "All reviewers" }, ...REVIEWERS.map((r) => ({ value: r, label: r }))]}
          onChange={setReviewerFilter}
        />
        <FilterSelect
          label="Trade"
          value={tradeFilter}
          minWidthClass="min-w-36"
          options={[{ value: "All", label: "All trades" }, ...TRADE_TYPES.slice(0, 7).map((t) => ({ value: t, label: t }))]}
          onChange={setTradeFilter}
        />
        <FilterSelect
          label="City"
          value={locationFilter}
          minWidthClass="min-w-32"
          options={[{ value: "All", label: "All cities" }, ...GERMAN_LOCATIONS.map((c) => ({ value: c, label: c }))]}
          onChange={setLocationFilter}
        />
      </div>

      {/* Synchronized Board / List view */}
      {viewMode === "board" ? (
        <OnboardingKanban
          grouped={grouped}
          onSelect={(app) => setSelectedId(app.id)}
          onMoveStage={handleMoveStage}
        />
      ) : (
        <OnboardingListTable
          rows={filtered}
          onSelect={(app) => setSelectedId(app.id)}
        />
      )}

      <ApplicationDetailDrawer
        app={selectedApp}
        onClose={() => setSelectedId(null)}
        onChangeStage={handleMoveStage}
        onUpdateDocStatus={handleUpdateDocStatus}
        onToggleCheck={handleToggleCheck}
        onAssignReviewer={handleAssignReviewer}
      />

      <NewApplicationModal
        open={newOpen}
        onClose={() => setNewOpen(false)}
        onCreate={(app) => {
          setApps((prev) => [app, ...prev]);
          flash(`Created application for ${app.companyName}.`);
        }}
      />
    </div>
  );
}
