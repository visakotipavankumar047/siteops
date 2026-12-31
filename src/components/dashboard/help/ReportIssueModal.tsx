"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { FilterSelect } from "@/components/ui/FilterSelect";
import type { SupportTicket } from "@/data/help";

interface ReportIssueModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (ticket: SupportTicket) => void;
}

export function ReportIssueModal({
  open,
  onClose,
  onSubmit,
}: ReportIssueModalProps) {
  const [category, setCategory] = useState("UI feedback");
  const [page, setPage] = useState("/dashboard/matching");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<"High" | "Medium" | "Standard">("Medium");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;
    onSubmit({
      id: `TKT-${Date.now().toString().slice(-3)}`,
      subject: subject.trim(),
      category,
      createdAt: "2026-12-31",
      priority,
      status: "Open",
      page,
    });
    setSubject("");
    setDescription("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-issue-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-site-ink/40 backdrop-blur-[1px]"
      />
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md border border-site-rule bg-site-white p-6 space-y-4"
      >
        <div className="flex items-start justify-between border-b border-site-rule pb-3">
          <div>
            <h2 id="report-issue-title" className="text-sm font-semibold text-site-ink">
              Report an issue
            </h2>
            <p className="text-[11px] text-site-ink-muted">
              Stored locally as a demo support ticket — nothing is sent externally.
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="p-1 text-site-ink-muted cursor-pointer">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap gap-3">
          <FilterSelect
            label="Category"
            value={category}
            minWidthClass="min-w-40"
            options={[
              { value: "UI feedback", label: "UI feedback" },
              { value: "Bug report", label: "Bug report" },
              { value: "Feature request", label: "Feature request" },
            ]}
            onChange={setCategory}
          />
          <FilterSelect
            label="Priority"
            value={priority}
            minWidthClass="min-w-32"
            options={[
              { value: "High", label: "High" },
              { value: "Medium", label: "Medium" },
              { value: "Standard", label: "Standard" },
            ]}
            onChange={(v) => setPriority(v as "High" | "Medium" | "Standard")}
          />
        </div>

        <FilterSelect
          label="Page"
          value={page}
          minWidthClass="w-full"
          options={[
            { value: "/dashboard", label: "Overview" },
            { value: "/dashboard/analytics", label: "Analytics" },
            { value: "/dashboard/subcontractors", label: "Subcontractors" },
            { value: "/dashboard/projects", label: "Projects" },
            { value: "/dashboard/matching", label: "Matching" },
            { value: "/dashboard/onboarding", label: "Onboarding" },
            { value: "/dashboard/compliance", label: "Compliance" },
            { value: "/dashboard/documents", label: "Documents" },
            { value: "/dashboard/messages", label: "Messages" },
            { value: "/dashboard/activity", label: "Activity Logs" },
            { value: "/dashboard/settings", label: "Settings" },
          ]}
          onChange={setPage}
        />

        <div>
          <label htmlFor="ri-subject" className="block text-xs font-medium text-site-ink mb-1">
            Subject
          </label>
          <input
            id="ri-subject"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs"
          />
        </div>

        <div>
          <label htmlFor="ri-desc" className="block text-xs font-medium text-site-ink mb-1">
            Description
          </label>
          <textarea
            id="ri-desc"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-site-rule bg-site-ivory p-2.5 text-xs"
          />
        </div>

        <div className="flex justify-end gap-2 border-t border-site-rule pt-3">
          <button type="button" onClick={onClose} className="border border-site-rule px-4 py-2 text-xs cursor-pointer">
            Cancel
          </button>
          <button type="submit" className="bg-site-forest px-4 py-2 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer">
            Submit demo ticket
          </button>
        </div>
      </form>
    </div>
  );
}
