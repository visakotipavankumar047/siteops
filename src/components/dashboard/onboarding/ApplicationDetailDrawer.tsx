"use client";

import { useEffect, useRef, useState } from "react";
import { X, Check, FileText, AlertTriangle } from "lucide-react";
import gsap from "gsap";
import { FilterSelect } from "@/components/ui/FilterSelect";
import {
  ONBOARDING_STAGES,
  REVIEWERS,
  getChecklistProgress,
  type DocReviewStatus,
  type OnboardingApplication,
  type OnboardingStage,
  type VerificationChecks,
} from "@/data/onboarding";

interface ApplicationDetailDrawerProps {
  app: OnboardingApplication | null;
  onClose: () => void;
  onChangeStage: (appId: string, target: OnboardingStage, rejectionReason?: string) => void;
  onUpdateDocStatus: (appId: string, docId: string, status: DocReviewStatus) => void;
  onToggleCheck: (appId: string, key: keyof VerificationChecks) => void;
  onAssignReviewer: (appId: string, reviewer: string) => void;
}

const CHECK_LABELS: Array<{ key: keyof VerificationChecks; label: string }> = [
  { key: "companyInfo", label: "Company information verified" },
  { key: "identityReg", label: "Identity and registration verified" },
  { key: "documentsReviewed", label: "Required documents reviewed" },
  { key: "certificationsValid", label: "Certifications valid" },
  { key: "insuranceSatisfied", label: "Insurance requirements satisfied" },
  { key: "operationalComplete", label: "Operational information complete" },
];

export function ApplicationDetailDrawer({
  app,
  onClose,
  onChangeStage,
  onUpdateDocStatus,
  onToggleCheck,
  onAssignReviewer,
}: ApplicationDetailDrawerProps) {
  const panelRef = useRef<HTMLElement>(null);
  const [tab, setTab] = useState<"Overview" | "Documents" | "Verification" | "Activity">("Overview");
  const [rejectReason, setRejectReason] = useState("");
  const [showRejectBox, setShowRejectBox] = useState(false);

  useEffect(() => {
    if (!app) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    if (
      panelRef.current &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.fromTo(
        panelRef.current,
        { x: 24, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.25, ease: "power3.out" }
      );
    }
    return () => document.removeEventListener("keydown", onKey);
  }, [app, onClose]);

  if (!app) return null;

  const progress = getChecklistProgress(app.checks);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Onboarding details for ${app.companyName}`}
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-site-ink/35 backdrop-blur-[1px]"
      />
      <aside
        ref={panelRef}
        className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-site-rule bg-site-white"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-site-rule px-6 py-4">
          <div className="min-w-0">
            <p className="font-mono text-[11px] text-site-ink-muted">
              {app.id} · {app.trade} · {app.location}
            </p>
            <h2 className="mt-1 text-base font-semibold text-site-ink truncate">
              {app.companyName}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close application drawer"
            className="p-1.5 text-site-ink-muted hover:text-site-ink cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Stage & Reviewer bar */}
        <div className="flex flex-wrap items-center gap-3 border-b border-site-rule bg-site-ivory px-6 py-3">
          <FilterSelect
            label="Stage"
            value={app.stage}
            minWidthClass="min-w-44"
            options={ONBOARDING_STAGES.map((s) => ({ value: s, label: s }))}
            onChange={(val) => {
              const target = val as OnboardingStage;
              if (target === "Rejected") {
                setShowRejectBox(true);
              } else {
                onChangeStage(app.id, target);
              }
            }}
          />
          <FilterSelect
            label="Reviewer"
            value={app.reviewer}
            minWidthClass="min-w-40"
            options={REVIEWERS.map((r) => ({ value: r, label: r }))}
            onChange={(val) => onAssignReviewer(app.id, val)}
          />
        </div>

        {/* Rejection reason prompt */}
        {showRejectBox && (
          <div className="border-b border-site-danger/30 bg-site-danger-soft/50 px-6 py-3 space-y-2">
            <label htmlFor="rej-reason" className="block text-xs font-medium text-site-danger">
              Rejection reason (required)
            </label>
            <input
              id="rej-reason"
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="e.g. Expired general liability insurance"
              className="h-8 w-full border border-site-danger/30 bg-site-white px-2.5 text-xs text-site-ink"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  if (!rejectReason.trim()) return;
                  onChangeStage(app.id, "Rejected", rejectReason.trim());
                  setShowRejectBox(false);
                  setRejectReason("");
                }}
                className="bg-site-danger px-3 py-1.5 text-xs font-medium text-site-ivory cursor-pointer"
              >
                Confirm reject
              </button>
              <button
                type="button"
                onClick={() => setShowRejectBox(false)}
                className="border border-site-rule bg-site-white px-3 py-1.5 text-xs cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div role="tablist" className="flex border-b border-site-rule px-6 gap-1">
          {(["Overview", "Documents", "Verification", "Activity"] as const).map((t) => (
            <button
              key={t}
              role="tab"
              type="button"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`px-3 py-2.5 text-xs font-medium border-b-2 cursor-pointer ${
                tab === t
                  ? "border-site-forest text-site-forest"
                  : "border-transparent text-site-ink-muted hover:text-site-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {tab === "Overview" && (
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="border border-site-rule bg-site-ivory p-3">
                  <p className="text-site-ink-muted">Contact person</p>
                  <p className="mt-1 font-medium text-site-ink">{app.contactPerson}</p>
                </div>
                <div className="border border-site-rule bg-site-ivory p-3">
                  <p className="text-site-ink-muted">Workforce size</p>
                  <p className="mt-1 font-mono font-medium text-site-ink">{app.workforceSize} workers</p>
                </div>
                <div className="border border-site-rule bg-site-ivory p-3">
                  <p className="text-site-ink-muted">Application date</p>
                  <p className="mt-1 font-mono text-site-ink">{app.applicationDate}</p>
                </div>
                <div className="border border-site-rule bg-site-ivory p-3">
                  <p className="text-site-ink-muted">Time in stage</p>
                  <p className="mt-1 font-mono text-site-ink">{app.daysInStage} days</p>
                </div>
              </div>
              <p className="text-site-ink-muted">Email: {app.email}</p>
              {app.rejectionReason && (
                <div className="border border-site-danger/30 bg-site-danger-soft/50 p-3 flex items-start gap-2 text-site-danger">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>Rejected: {app.rejectionReason}</span>
                </div>
              )}
            </div>
          )}

          {tab === "Documents" && (
            <div className="space-y-2.5">
              {app.documents.map((doc) => (
                <div
                  key={doc.id}
                  className="border border-site-rule bg-site-ivory p-3 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <FileText className="h-4 w-4 text-site-forest shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="font-medium text-site-ink truncate">{doc.type}</p>
                      <p className="font-mono text-[10px] text-site-ink-muted truncate">
                        {doc.name} · Exp {doc.expiryDate}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span
                      className={`px-2 py-0.5 text-[10px] font-medium ${
                        doc.status === "Approved"
                          ? "bg-site-sage-soft text-site-forest"
                          : doc.status === "Rejected" || doc.status === "Missing"
                            ? "bg-site-danger-soft text-site-danger"
                            : "bg-site-white border border-site-rule text-site-ink-muted"
                      }`}
                    >
                      {doc.status}
                    </span>
                    {doc.status !== "Approved" && (
                      <button
                        type="button"
                        onClick={() => onUpdateDocStatus(app.id, doc.id, "Approved")}
                        className="border border-site-forest px-2 py-0.5 text-[10px] font-medium text-site-forest hover:bg-site-forest hover:text-site-ivory cursor-pointer"
                      >
                        Approve
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "Verification" && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-medium text-site-ink">Verification progress</span>
                  <span className="font-mono text-site-forest">
                    {progress.done} / {progress.total}
                  </span>
                </div>
                <div className="h-2 w-full bg-site-ivory-warm border border-site-rule">
                  <div
                    className="h-full bg-site-forest transition-[width] duration-300"
                    style={{ width: `${(progress.done / progress.total) * 100}%` }}
                  />
                </div>
              </div>

              <div className="divide-y divide-site-rule border border-site-rule">
                {CHECK_LABELS.map(({ key, label }) => {
                  const checked = app.checks[key];
                  return (
                    <label
                      key={key}
                      className="flex items-center gap-3 px-3.5 py-3 text-xs cursor-pointer hover:bg-site-ivory"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleCheck(app.id, key)}
                        className="accent-site-forest"
                      />
                      <span className={checked ? "text-site-ink font-medium" : "text-site-ink-muted"}>
                        {label}
                      </span>
                    </label>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={!progress.allComplete || app.stage === "Approved"}
                onClick={() => onChangeStage(app.id, "Approved")}
                className="w-full inline-flex items-center justify-center gap-2 bg-site-forest px-4 py-2.5 text-xs font-medium text-site-ivory disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-site-forest-deep"
              >
                <Check className="h-4 w-4" />
                <span>
                  {app.stage === "Approved"
                    ? "Application approved"
                    : progress.allComplete
                      ? "Approve subcontractor"
                      : "Complete all checks to approve"}
                </span>
              </button>
            </div>
          )}

          {tab === "Activity" && (
            <ul className="divide-y divide-site-rule border border-site-rule">
              {app.timeline.map((ev) => (
                <li key={ev.id} className="px-4 py-3 text-xs flex justify-between gap-3">
                  <div>
                    <p className="font-medium text-site-ink">{ev.text}</p>
                    <p className="text-[11px] text-site-ink-muted">{ev.actor}</p>
                  </div>
                  <span className="font-mono text-[10px] text-site-ink-muted shrink-0">
                    {ev.timestamp}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
