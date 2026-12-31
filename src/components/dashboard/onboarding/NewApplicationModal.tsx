"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { FilterSelect } from "@/components/ui/FilterSelect";
import { GERMAN_LOCATIONS, TRADE_TYPES, type GermanLocation, type TradeType } from "@/data/subcontractors";
import { REVIEWERS, type OnboardingApplication } from "@/data/onboarding";

interface NewApplicationModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (app: OnboardingApplication) => void;
}

export function NewApplicationModal({
  open,
  onClose,
  onCreate,
}: NewApplicationModalProps) {
  const [companyName, setCompanyName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [trade, setTrade] = useState<TradeType>("Electrical");
  const [location, setLocation] = useState<GermanLocation>("Munich");
  const [workforceSize, setWorkforceSize] = useState(12);
  const [reviewer, setReviewer] = useState(REVIEWERS[0]);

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
    if (!companyName.trim() || !contactPerson.trim()) return;
    const serial = Date.now().toString().slice(-4);
    const initials = companyName
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("");

    onCreate({
      id: `APP-${serial}`,
      subcontractorId: `sub-new-${serial}`,
      companyName: companyName.trim(),
      initials: initials || "NA",
      trade,
      location,
      contactPerson: contactPerson.trim(),
      email: `ops@app-${serial}.example.invalid`,
      workforceSize,
      applicationDate: "2026-12-31",
      daysInStage: 0,
      stage: "New Application",
      reviewer,
      priority: "Medium",
      documents: [
        { id: `d-${serial}-1`, name: "company-registration.pdf", type: "Company registration", uploadedDate: "2026-12-31", expiryDate: "2027-12-31", status: "Pending" },
        { id: `d-${serial}-2`, name: "liability-policy.pdf", type: "Liability insurance", uploadedDate: "2026-12-31", expiryDate: "2027-12-31", status: "Missing" },
        { id: `d-${serial}-3`, name: "trade-certificate.pdf", type: "Trade certification", uploadedDate: "2026-12-31", expiryDate: "2027-12-31", status: "Missing" },
      ],
      checks: {
        companyInfo: false,
        identityReg: false,
        documentsReviewed: false,
        certificationsValid: false,
        insuranceSatisfied: false,
        operationalComplete: false,
      },
      notes: "",
      timeline: [
        { id: `t-${serial}`, text: "Application created manually", actor: reviewer, timestamp: "Just now" },
      ],
    });

    setCompanyName("");
    setContactPerson("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-app-title"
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
          <h2 id="new-app-title" className="text-sm font-semibold text-site-ink">
            New application
          </h2>
          <button type="button" onClick={onClose} aria-label="Close" className="p-1 text-site-ink-muted hover:text-site-ink cursor-pointer">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div>
          <label htmlFor="na-company" className="block text-xs font-medium text-site-ink mb-1">
            Company name
          </label>
          <input
            id="na-company"
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
          />
        </div>

        <div>
          <label htmlFor="na-contact" className="block text-xs font-medium text-site-ink mb-1">
            Contact person
          </label>
          <input
            id="na-contact"
            required
            value={contactPerson}
            onChange={(e) => setContactPerson(e.target.value)}
            className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <FilterSelect
            label="Trade"
            value={trade}
            minWidthClass="min-w-36"
            options={TRADE_TYPES.map((t) => ({ value: t, label: t }))}
            onChange={(v) => setTrade(v as TradeType)}
          />
          <FilterSelect
            label="City"
            value={location}
            minWidthClass="min-w-32"
            options={GERMAN_LOCATIONS.map((c) => ({ value: c, label: c }))}
            onChange={(v) => setLocation(v as GermanLocation)}
          />
        </div>

        <div className="flex items-end gap-3">
          <div>
            <label htmlFor="na-workers" className="block text-xs font-medium text-site-ink mb-1">
              Workforce
            </label>
            <input
              id="na-workers"
              type="number"
              min={1}
              value={workforceSize}
              onChange={(e) => setWorkforceSize(Number(e.target.value) || 1)}
              className="h-9 w-24 border border-site-rule bg-site-ivory px-2.5 text-xs"
            />
          </div>
          <FilterSelect
            label="Reviewer"
            value={reviewer}
            minWidthClass="min-w-40"
            options={REVIEWERS.map((r) => ({ value: r, label: r }))}
            onChange={setReviewer}
          />
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-site-rule">
          <button type="button" onClick={onClose} className="border border-site-rule px-4 py-2 text-xs cursor-pointer">
            Cancel
          </button>
          <button type="submit" className="bg-site-forest px-4 py-2 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer">
            Create application
          </button>
        </div>
      </form>
    </div>
  );
}
