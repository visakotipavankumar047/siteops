"use client";

import { useEffect, useState } from "react";
import { X, Check } from "lucide-react";
import type { MatchCandidate } from "@/lib/matching-engine";
import type { ProjectRecord, WorkforceRequirement } from "@/data/projects";

interface AssignmentModalProps {
  open: boolean;
  project: ProjectRecord;
  requirement: WorkforceRequirement;
  candidate: MatchCandidate | null;
  onClose: () => void;
  onConfirm: (workers: number, startDate: string, endDate: string, notes: string) => void;
}

export function AssignmentModal({
  open,
  project,
  requirement,
  candidate,
  onClose,
  onConfirm,
}: AssignmentModalProps) {
  const remaining = Math.max(0, requirement.required - requirement.assigned);
  const maxAssignable = candidate
    ? Math.min(candidate.record.availableWorkers, Math.max(remaining, 1))
    : 1;

  const [workers, setWorkers] = useState(Math.min(4, maxAssignable));
  const [startDate, setStartDate] = useState(requirement.requiredDate);
  const [endDate, setEndDate] = useState(project.completionDate);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || !candidate) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (workers < 1) {
      setError("Assign at least 1 worker.");
      return;
    }
    if (workers > candidate.record.availableWorkers) {
      setError(`Exceeds available workforce (${candidate.record.availableWorkers}).`);
      return;
    }
    if (remaining > 0 && workers > remaining) {
      setError(`Exceeds remaining requirement (${remaining}).`);
      return;
    }
    if (endDate < startDate) {
      setError("Completion date must be after start date.");
      return;
    }
    setConfirmed(true);
    window.setTimeout(() => {
      onConfirm(workers, startDate, endDate, notes);
      setConfirmed(false);
      setNotes("");
      onClose();
    }, 650);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="assign-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-site-ink/40 backdrop-blur-[1px]"
      />
      <div className="relative z-10 w-full max-w-md border border-site-rule bg-site-white">
        <div className="flex items-start justify-between border-b border-site-rule px-5 py-4">
          <div>
            <h2 id="assign-title" className="text-sm font-semibold text-site-ink">
              Confirm assignment
            </h2>
            <p className="text-xs text-site-ink-muted mt-0.5">
              {candidate.record.companyName} → {project.name}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close assignment dialog"
            className="p-1 text-site-ink-muted hover:text-site-ink cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {confirmed ? (
          <div className="py-10 px-6 text-center">
            <span className="mx-auto flex h-10 w-10 items-center justify-center bg-site-sage-soft text-site-forest">
              <Check className="h-5 w-5" />
            </span>
            <p className="mt-3 text-sm font-medium text-site-ink">
              Assignment confirmed
            </p>
            <p className="mt-1 text-xs text-site-ink-muted">
              Updated project requirement and subcontractor availability in session.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            {error && (
              <div className="border border-site-danger/30 bg-site-danger-soft px-3 py-2 text-xs text-site-danger">
                {error}
              </div>
            )}

            <div className="border border-site-rule bg-site-ivory p-3 text-xs space-y-1">
              <p className="font-medium text-site-ink">
                Trade: {requirement.trade}
              </p>
              <p className="text-site-ink-muted">
                Available: {candidate.record.availableWorkers} workers · Remaining gap: {remaining}
              </p>
            </div>

            <div>
              <label htmlFor="assign-workers" className="block text-xs font-medium text-site-ink mb-1">
                Workers to assign
              </label>
              <input
                id="assign-workers"
                type="number"
                min={1}
                max={maxAssignable}
                value={workers}
                onChange={(e) => setWorkers(Number(e.target.value) || 1)}
                className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="assign-start" className="block text-xs font-medium text-site-ink mb-1">
                  Start date
                </label>
                <input
                  id="assign-start"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="h-9 w-full border border-site-rule bg-site-ivory px-2.5 text-xs text-site-ink"
                />
              </div>
              <div>
                <label htmlFor="assign-end" className="block text-xs font-medium text-site-ink mb-1">
                  Completion date
                </label>
                <input
                  id="assign-end"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="h-9 w-full border border-site-rule bg-site-ivory px-2.5 text-xs text-site-ink"
                />
              </div>
            </div>

            <div>
              <label htmlFor="assign-notes" className="block text-xs font-medium text-site-ink mb-1">
                Mobilization notes
              </label>
              <textarea
                id="assign-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Site gate access, induction contact..."
                className="w-full border border-site-rule bg-site-ivory p-2.5 text-xs text-site-ink"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="border border-site-rule px-4 py-2 text-xs font-medium text-site-ink hover:bg-site-ivory cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-site-forest px-4 py-2 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
              >
                Confirm assignment
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
