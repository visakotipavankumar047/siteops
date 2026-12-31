"use client";

import { useEffect, useRef } from "react";
import { X, Mail, Phone, MapPin, ShieldCheck, Building2 } from "lucide-react";
import gsap from "gsap";
import type { SubcontractorRecord } from "@/data/subcontractors";
import {
  AvailabilityStatus,
  ComplianceStatus,
  VerificationStatus,
} from "./StatusBadges";

interface SubcontractorDetailDrawerProps {
  record: SubcontractorRecord | null;
  onClose: () => void;
  onAction: (action: string, record: SubcontractorRecord) => void;
}

export function SubcontractorDetailDrawer({
  record,
  onClose,
  onAction,
}: SubcontractorDetailDrawerProps) {
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!record) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);

    if (
      panelRef.current &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.fromTo(
        panelRef.current,
        { x: 28, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.28, ease: "power3.out" }
      );
    }

    return () => document.removeEventListener("keydown", handleKey);
  }, [record, onClose]);

  if (!record) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Details for ${record.companyName}`}
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-site-ink/30 backdrop-blur-[1px]"
      />
      <aside
        ref={panelRef}
        className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-site-rule bg-site-white"
      >
        <div className="flex items-start justify-between gap-4 border-b border-site-rule px-6 py-5">
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-site-sage-soft text-site-forest text-sm font-semibold border border-site-forest/15">
              {record.initials}
            </span>
            <div className="min-w-0">
              <h2 className="text-base font-semibold text-site-ink truncate">
                {record.companyName}
              </h2>
              <p className="font-mono text-[11px] text-site-ink-muted">
                {record.registrationNumber} · {record.id}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close subcontractor details"
            className="p-1.5 text-site-ink-muted hover:text-site-ink cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          <div className="flex flex-wrap gap-2">
            <VerificationStatus state={record.verificationStatus} />
            <AvailabilityStatus state={record.availabilityStatus} />
            <ComplianceStatus state={record.complianceStatus} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Primary trade", value: record.trade },
              { label: "Company size", value: record.companySize },
              { label: "Available workers", value: `${record.availableWorkers} / ${record.workforceSize}` },
              { label: "Experience", value: `${record.yearsExperience} years` },
            ].map((item) => (
              <div key={item.label} className="border border-site-rule bg-site-ivory p-3">
                <p className="text-[11px] text-site-ink-muted">{item.label}</p>
                <p className="mt-1 text-sm font-medium text-site-ink">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Contact details */}
          <div className="border-t border-site-rule pt-5 space-y-2.5 text-xs">
            <h3 className="text-xs font-semibold text-site-ink">Contact</h3>
            <p className="font-medium text-site-ink">{record.contactPerson}</p>
            <p className="flex items-center gap-2 text-site-ink-muted">
              <Mail className="h-3.5 w-3.5" />
              <span>{record.email}</span>
            </p>
            <p className="flex items-center gap-2 text-site-ink-muted">
              <Phone className="h-3.5 w-3.5" />
              <span>{record.phone}</span>
            </p>
            <p className="flex items-center gap-2 text-site-ink-muted">
              <MapPin className="h-3.5 w-3.5" />
              <span>
                {record.location}, {record.region}
              </span>
            </p>
          </div>

          {/* Active projects */}
          <div className="border-t border-site-rule pt-5">
            <h3 className="text-xs font-semibold text-site-ink mb-2.5">
              Active project assignments ({record.activeProjects})
            </h3>
            {record.projectNames.length === 0 ? (
              <p className="text-xs text-site-ink-muted">No active assignments.</p>
            ) : (
              <ul className="space-y-2">
                {record.projectNames.map((name) => (
                  <li
                    key={name}
                    className="flex items-center gap-2 border border-site-rule bg-site-ivory px-3 py-2 text-xs text-site-ink"
                  >
                    <Building2 className="h-3.5 w-3.5 text-site-forest" />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Certifications */}
          <div className="border-t border-site-rule pt-5">
            <h3 className="text-xs font-semibold text-site-ink mb-2.5">
              Certifications
            </h3>
            <ul className="space-y-2">
              {record.certifications.map((cert) => (
                <li
                  key={cert}
                  className="flex items-center gap-2 text-xs text-site-ink-muted"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-site-forest" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quick actions footer */}
        <div className="border-t border-site-rule bg-site-ivory p-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onAction("Assign to Project", record)}
            className="bg-site-forest px-3 py-2.5 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
          >
            Assign to Project
          </button>
          <button
            type="button"
            onClick={() => onAction("Request Documents", record)}
            className="border border-site-rule bg-site-white px-3 py-2.5 text-xs font-medium text-site-ink hover:border-site-forest cursor-pointer"
          >
            Request Documents
          </button>
          <button
            type="button"
            onClick={() => onAction("Contact Subcontractor", record)}
            className="border border-site-rule bg-site-white px-3 py-2 text-xs font-medium text-site-ink hover:border-site-forest cursor-pointer"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => onAction("View Full Profile", record)}
            className="border border-site-rule bg-site-white px-3 py-2 text-xs font-medium text-site-ink hover:border-site-forest cursor-pointer"
          >
            Full Profile
          </button>
        </div>
      </aside>
    </div>
  );
}
