"use client";

import { useEffect, useState } from "react";
import { X, Check } from "lucide-react";

export type QuickActionMode = "project" | "subcontractor" | null;

interface QuickActionDialogProps {
  mode: QuickActionMode;
  onClose: () => void;
}

export function QuickActionDialog({ mode, onClose }: QuickActionDialogProps) {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!mode) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [mode, onClose]);

  if (!mode) return null;

  const isProject = mode === "project";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    window.setTimeout(() => {
      setSubmitted(false);
      setName("");
      setLocation("");
      onClose();
    }, 900);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-action-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-site-ink/40 backdrop-blur-[1px]"
      />
      <div className="relative w-full max-w-md border border-site-rule bg-site-white p-6">
        <div className="flex items-start justify-between gap-4 border-b border-site-rule pb-4 mb-5">
          <div>
            <h2 id="quick-action-title" className="text-base font-semibold text-site-ink">
              {isProject ? "Create project" : "Add subcontractor"}
            </h2>
            <p className="text-xs text-site-ink-muted mt-1">
              {isProject
                ? "Draft a new construction project record (demo preview)."
                : "Start an onboarding dossier for a trade firm (demo preview)."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1 text-site-ink-muted hover:text-site-ink cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <span className="mx-auto flex h-10 w-10 items-center justify-center bg-site-sage-soft text-site-forest">
              <Check className="h-5 w-5" />
            </span>
            <p className="mt-3 text-sm font-medium text-site-ink">
              {isProject ? "Project draft created" : "Subcontractor invited"}
            </p>
            <p className="mt-1 text-xs text-site-ink-muted">
              Synthetic preview saved locally in session.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="qa-name"
                className="block text-xs font-medium text-site-ink mb-1.5"
              >
                {isProject ? "Project name" : "Company name"}
              </label>
              <input
                id="qa-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={
                  isProject ? "e.g. HafenQuartier Block C" : "e.g. WestBau GmbH"
                }
                className="w-full border border-site-rule bg-site-ivory px-3 py-2.5 text-sm text-site-ink focus-visible:outline-2 focus-visible:outline-site-forest"
              />
            </div>

            <div>
              <label
                htmlFor="qa-location"
                className="block text-xs font-medium text-site-ink mb-1.5"
              >
                {isProject ? "City / region" : "Primary trade"}
              </label>
              <input
                id="qa-location"
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder={
                  isProject ? "e.g. Hamburg" : "e.g. Electrical & HV"
                }
                className="w-full border border-site-rule bg-site-ivory px-3 py-2.5 text-sm text-site-ink focus-visible:outline-2 focus-visible:outline-site-forest"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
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
                {isProject ? "Create draft" : "Send invite"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
