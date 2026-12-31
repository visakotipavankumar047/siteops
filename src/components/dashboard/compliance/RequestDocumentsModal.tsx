"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { FilterSelect } from "@/components/ui/FilterSelect";

interface RequestDocumentsModalProps {
  open: boolean;
  defaultCompany?: string;
  onClose: () => void;
  onSubmit: (summary: string) => void;
}

const DOC_TYPES = [
  "General Liability Policy",
  "ISO 45001 Safety Audit",
  "Trade Chamber License",
  "Height Safety Certificate",
  "Business Registration",
];

export function RequestDocumentsModal({
  open,
  defaultCompany = "",
  onClose,
  onSubmit,
}: RequestDocumentsModalProps) {
  const [company, setCompany] = useState(defaultCompany);
  const [docType, setDocType] = useState(DOC_TYPES[0]);
  const [deadline, setDeadline] = useState("2027-01-15");
  const [reviewer, setReviewer] = useState("Elena Hartman");
  const [message, setMessage] = useState("");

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
    if (!company.trim()) return;
    onSubmit(`Demo request logged: ${docType} from ${company.trim()} due ${deadline}.`);
    setMessage("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="req-doc-title"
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
        <div className="flex items-center justify-between border-b border-site-rule pb-3">
          <div>
            <h2 id="req-doc-title" className="text-sm font-semibold text-site-ink">
              Request documents
            </h2>
            <p className="text-[11px] text-site-ink-muted">
              Local demonstration request — no external emails sent.
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="p-1 text-site-ink-muted hover:text-site-ink cursor-pointer">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div>
          <label htmlFor="rd-company" className="block text-xs font-medium text-site-ink mb-1">
            Subcontractor
          </label>
          <input
            id="rd-company"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g. Alpen Steel Works"
            className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
          />
        </div>

        <FilterSelect
          label="Document"
          value={docType}
          minWidthClass="w-full"
          options={DOC_TYPES.map((d) => ({ value: d, label: d }))}
          onChange={setDocType}
        />

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="rd-deadline" className="block text-xs font-medium text-site-ink mb-1">
              Deadline
            </label>
            <input
              id="rd-deadline"
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="h-9 w-full border border-site-rule bg-site-ivory px-2.5 text-xs"
            />
          </div>
          <div>
            <label htmlFor="rd-reviewer" className="block text-xs font-medium text-site-ink mb-1">
              Reviewer
            </label>
            <input
              id="rd-reviewer"
              value={reviewer}
              onChange={(e) => setReviewer(e.target.value)}
              className="h-9 w-full border border-site-rule bg-site-ivory px-2.5 text-xs"
            />
          </div>
        </div>

        <div>
          <label htmlFor="rd-msg" className="block text-xs font-medium text-site-ink mb-1">
            Message
          </label>
          <textarea
            id="rd-msg"
            rows={2}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Please upload renewed policy PDF before site mobilization."
            className="w-full border border-site-rule bg-site-ivory p-2.5 text-xs"
          />
        </div>

        <div className="flex justify-end gap-2 border-t border-site-rule pt-3">
          <button type="button" onClick={onClose} className="border border-site-rule px-4 py-2 text-xs cursor-pointer">
            Cancel
          </button>
          <button type="submit" className="bg-site-forest px-4 py-2 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer">
            Log request
          </button>
        </div>
      </form>
    </div>
  );
}
