"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { X, ShieldCheck, AlertTriangle } from "lucide-react";
import gsap from "gsap";
import type { ComplianceRecord } from "@/data/compliance";

interface ComplianceDetailDrawerProps {
  record: ComplianceRecord | null;
  onClose: () => void;
  onRequestDoc: (record: ComplianceRecord) => void;
  onMarkVerified: (record: ComplianceRecord) => void;
}

export function ComplianceDetailDrawer({
  record,
  onClose,
  onRequestDoc,
  onMarkVerified,
}: ComplianceDetailDrawerProps) {
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!record) return;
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
  }, [record, onClose]);

  if (!record) return null;

  const isRisk =
    record.complianceStatus === "Non-compliant" ||
    record.complianceStatus === "Missing documentation";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Compliance record ${record.id}`}
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-site-ink/35 backdrop-blur-[1px]"
      />
      <aside
        ref={panelRef}
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-site-rule bg-site-white"
      >
        <div className="flex items-start justify-between gap-4 border-b border-site-rule px-6 py-4">
          <div>
            <p className="font-mono text-[11px] text-site-ink-muted">
              {record.id} · {record.docRef}
            </p>
            <h2 className="mt-1 text-base font-semibold text-site-ink">
              {record.companyName}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close compliance drawer"
            className="p-1.5 text-site-ink-muted hover:text-site-ink cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5 text-xs">
          <div
            className={`border p-3.5 flex items-center gap-2.5 ${
              isRisk
                ? "border-site-danger/30 bg-site-danger-soft text-site-danger"
                : "border-site-forest/25 bg-site-sage-soft/70 text-site-forest"
            }`}
          >
            {isRisk ? (
              <AlertTriangle className="h-4 w-4 shrink-0" />
            ) : (
              <ShieldCheck className="h-4 w-4 shrink-0" />
            )}
            <span className="font-medium">{record.complianceStatus}</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="border border-site-rule bg-site-ivory p-3">
              <p className="text-site-ink-muted">Certification</p>
              <p className="mt-1 font-medium text-site-ink">{record.certType}</p>
            </div>
            <div className="border border-site-rule bg-site-ivory p-3">
              <p className="text-site-ink-muted">Project</p>
              <p className="mt-1 font-medium text-site-ink">{record.projectName}</p>
            </div>
            <div className="border border-site-rule bg-site-ivory p-3">
              <p className="text-site-ink-muted">Issued</p>
              <p className="mt-1 font-mono text-site-ink">{record.issuedDate}</p>
            </div>
            <div className="border border-site-rule bg-site-ivory p-3">
              <p className="text-site-ink-muted">Expiration</p>
              <p className="mt-1 font-mono text-site-ink">{record.expirationDate}</p>
            </div>
          </div>

          <div className="border-t border-site-rule pt-4 space-y-1.5">
            <p className="font-semibold text-site-ink">Reviewer notes</p>
            <p className="text-site-ink-muted leading-relaxed">
              Assigned to {record.reviewer}. Last updated {record.lastUpdated}. {record.notes}
            </p>
          </div>

          <div className="border-t border-site-rule pt-4">
            <Link
              href="/dashboard/subcontractors"
              className="font-medium text-site-forest hover:text-site-forest-deep"
            >
              Inspect full subcontractor profile →
            </Link>
          </div>
        </div>

        <div className="border-t border-site-rule bg-site-ivory p-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onMarkVerified(record)}
            className="bg-site-forest px-3 py-2.5 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
          >
            Mark verified
          </button>
          <button
            type="button"
            onClick={() => onRequestDoc(record)}
            className="border border-site-rule bg-site-white px-3 py-2.5 text-xs font-medium text-site-ink hover:border-site-forest cursor-pointer"
          >
            Request document
          </button>
        </div>
      </aside>
    </div>
  );
}
