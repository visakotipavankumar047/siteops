"use client";

import { useEffect, useState } from "react";
import { X, ArrowLeft, ArrowRight, Check } from "lucide-react";
import { FilterSelect } from "@/components/ui/FilterSelect";
import { GERMAN_LOCATIONS, TRADE_TYPES, type GermanLocation, type TradeType } from "@/data/subcontractors";
import {
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectRecord,
} from "@/data/projects";

interface CreateProjectModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (project: ProjectRecord) => void;
}

const STEPS = [
  "Project Details",
  "Location & Schedule",
  "Workforce",
  "Review",
];

export function CreateProjectModal({
  open,
  onClose,
  onCreate,
}: CreateProjectModalProps) {
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [category, setCategory] = useState<ProjectCategory>("Commercial");
  const [client, setClient] = useState("");
  const [manager, setManager] = useState("Elena Hartman");
  const [description, setDescription] = useState("");

  const [address, setAddress] = useState("");
  const [location, setLocation] = useState<GermanLocation>("Munich");
  const [startDate, setStartDate] = useState("2027-02-01");
  const [completionDate, setCompletionDate] = useState("2027-09-15");

  const [trade, setTrade] = useState<TradeType>("Electrical");
  const [workers, setWorkers] = useState(14);
  const [minExp, setMinExp] = useState(4);
  const [certification, setCertification] = useState("ISO 45001 Safety");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const next = () => {
    setError(null);
    if (step === 0 && (!name.trim() || !client.trim())) {
      setError("Project name and client company are required.");
      return;
    }
    if (step === 1 && (!address.trim() || completionDate < startDate)) {
      setError("Enter a valid site address and completion date.");
      return;
    }
    setStep((s) => Math.min(3, s + 1));
  };

  const handleConfirm = () => {
    const id = `prj-${Date.now().toString().slice(-4)}`;
    const project: ProjectRecord = {
      id,
      code: `DE-NEW-${id.slice(-3)}`,
      name: name.trim(),
      client: client.trim(),
      manager: manager.trim() || "Elena Hartman",
      category,
      location,
      address: address.trim(),
      status: "Upcoming",
      priority: "Medium",
      complianceStatus: "Compliant",
      startDate,
      completionDate,
      progress: 0,
      subcontractors: 0,
      assignedSubNames: [],
      requiredWorkers: workers,
      assignedWorkers: 0,
      image: "/images/hero-architecture.jpg",
      description:
        description.trim() ||
        `${category} construction project located in ${location}.`,
      requirements: [
        {
          id: `${id}-req-1`,
          trade,
          required: workers,
          assigned: 0,
          requiredDate: startDate,
          minExperience: minExp,
          certification,
        },
      ],
      milestones: [
        { id: `${id}-m1`, title: "Site mobilization", date: startDate, status: "Upcoming" },
        { id: `${id}-m2`, title: "Commissioning & handover", date: completionDate, status: "Upcoming" },
      ],
      documents: [
        { name: "Initial Scope Brief", status: "Verified", date: startDate },
      ],
      activity: [{ text: "Project created in operations workspace", time: "Just now" }],
    };

    onCreate(project);
    setStep(0);
    setName("");
    setClient("");
    setAddress("");
    setDescription("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-site-ink/40 backdrop-blur-[1px]"
      />
      <div className="relative z-10 w-full max-w-xl border border-site-rule bg-site-white">
        <div className="flex items-center justify-between border-b border-site-rule px-6 py-4">
          <div>
            <h2 id="create-project-title" className="text-base font-semibold text-site-ink">
              Create project
            </h2>
            <p className="text-xs text-site-ink-muted mt-0.5 font-mono">
              Step {step + 1} of 4 · {STEPS[step]}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1.5 text-site-ink-muted hover:text-site-ink cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Step bar */}
        <div className="grid grid-cols-4 border-b border-site-rule bg-site-ivory">
          {STEPS.map((label, idx) => (
            <div
              key={label}
              className={`px-3 py-2 text-[11px] font-medium border-b-2 transition-colors ${
                idx <= step
                  ? "border-site-forest text-site-forest"
                  : "border-transparent text-site-ink-muted"
              }`}
            >
              0{idx + 1}
            </div>
          ))}
        </div>

        <div className="p-6 space-y-4 min-h-72">
          {error && (
            <div className="border border-site-danger/30 bg-site-danger-soft px-3 py-2 text-xs text-site-danger">
              {error}
            </div>
          )}

          {step === 0 && (
            <div className="space-y-4">
              <div>
                <label htmlFor="cp-name" className="block text-xs font-medium text-site-ink mb-1">
                  Project name
                </label>
                <input
                  id="cp-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. HafenQuartier Block D"
                  className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
                />
              </div>
              <div className="flex flex-wrap gap-4 items-end">
                <FilterSelect
                  label="Type"
                  value={category}
                  minWidthClass="min-w-40"
                  options={PROJECT_CATEGORIES.map((c) => ({ value: c, label: c }))}
                  onChange={(v) => setCategory(v as ProjectCategory)}
                />
                <div className="flex-1 min-w-40">
                  <label htmlFor="cp-client" className="block text-xs font-medium text-site-ink mb-1">
                    Client company
                  </label>
                  <input
                    id="cp-client"
                    value={client}
                    onChange={(e) => setClient(e.target.value)}
                    placeholder="e.g. NordWerk GmbH"
                    className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="cp-manager" className="block text-xs font-medium text-site-ink mb-1">
                  Project manager
                </label>
                <input
                  id="cp-manager"
                  value={manager}
                  onChange={(e) => setManager(e.target.value)}
                  className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
                />
              </div>
              <div>
                <label htmlFor="cp-desc" className="block text-xs font-medium text-site-ink mb-1">
                  Description
                </label>
                <textarea
                  id="cp-desc"
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full border border-site-rule bg-site-ivory p-3 text-xs text-site-ink"
                />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label htmlFor="cp-address" className="block text-xs font-medium text-site-ink mb-1">
                  Site address
                </label>
                <input
                  id="cp-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. 24 Industriestraße"
                  className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
                />
              </div>
              <FilterSelect
                label="City"
                value={location}
                minWidthClass="min-w-44"
                options={GERMAN_LOCATIONS.map((c) => ({ value: c, label: c }))}
                onChange={(v) => setLocation(v as GermanLocation)}
              />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cp-start" className="block text-xs font-medium text-site-ink mb-1">
                    Start date
                  </label>
                  <input
                    id="cp-start"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
                  />
                </div>
                <div>
                  <label htmlFor="cp-end" className="block text-xs font-medium text-site-ink mb-1">
                    Expected completion
                  </label>
                  <input
                    id="cp-end"
                    type="date"
                    value={completionDate}
                    onChange={(e) => setCompletionDate(e.target.value)}
                    className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <FilterSelect
                label="Primary trade"
                value={trade}
                minWidthClass="min-w-44"
                options={TRADE_TYPES.map((t) => ({ value: t, label: t }))}
                onChange={(v) => setTrade(v as TradeType)}
              />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cp-workers" className="block text-xs font-medium text-site-ink mb-1">
                    Required workers
                  </label>
                  <input
                    id="cp-workers"
                    type="number"
                    min={1}
                    value={workers}
                    onChange={(e) => setWorkers(Number(e.target.value) || 1)}
                    className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
                  />
                </div>
                <div>
                  <label htmlFor="cp-exp" className="block text-xs font-medium text-site-ink mb-1">
                    Min experience (yrs)
                  </label>
                  <input
                    id="cp-exp"
                    type="number"
                    min={0}
                    value={minExp}
                    onChange={(e) => setMinExp(Number(e.target.value) || 0)}
                    className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="cp-cert" className="block text-xs font-medium text-site-ink mb-1">
                  Required certification
                </label>
                <input
                  id="cp-cert"
                  value={certification}
                  onChange={(e) => setCertification(e.target.value)}
                  className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="border border-site-rule bg-site-ivory p-4 space-y-2.5 text-xs">
              <p className="text-sm font-semibold text-site-ink">{name}</p>
              <p className="text-site-ink-muted">
                {category} · {client} · Managed by {manager}
              </p>
              <p className="text-site-ink-muted">
                {address}, {location}
              </p>
              <p className="font-mono text-[11px] text-site-forest">
                {startDate} → {completionDate}
              </p>
              <div className="border-t border-site-rule pt-2.5">
                <p className="font-medium text-site-ink">
                  Requirement: {workers} × {trade} ({minExp}+ yrs exp)
                </p>
                <p className="text-site-ink-muted">Certification: {certification}</p>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-site-rule bg-site-ivory px-6 py-3.5">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-site-ink-muted hover:text-site-ink disabled:opacity-35 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>

          {step < 3 ? (
            <button
              type="button"
              onClick={next}
              className="inline-flex items-center gap-1.5 bg-site-forest px-4 py-2 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
            >
              <span>Continue</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleConfirm}
              className="inline-flex items-center gap-1.5 bg-site-forest px-4 py-2 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
            >
              <Check className="h-3.5 w-3.5" />
              <span>Create project</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
