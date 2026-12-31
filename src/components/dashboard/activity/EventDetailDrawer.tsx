"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { X, ArrowRight } from "lucide-react";
import gsap from "gsap";
import type { ActivityEvent } from "@/data/activity";

interface EventDetailDrawerProps {
  event: ActivityEvent | null;
  onClose: () => void;
}

export function EventDetailDrawer({ event, onClose }: EventDetailDrawerProps) {
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!event) return;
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
  }, [event, onClose]);

  if (!event) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Event ${event.id}`}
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
        <div className="flex items-start justify-between border-b border-site-rule px-6 py-4">
          <div>
            <p className="font-mono text-[11px] text-site-ink-muted">
              {event.id} · {event.timestamp}
            </p>
            <h2 className="mt-1 text-base font-semibold text-site-ink">
              {event.action}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close event details"
            className="p-1.5 text-site-ink-muted hover:text-site-ink cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div className="border border-site-rule bg-site-ivory p-3">
              <p className="text-site-ink-muted">User</p>
              <p className="mt-1 font-medium text-site-ink">{event.user}</p>
            </div>
            <div className="border border-site-rule bg-site-ivory p-3">
              <p className="text-site-ink-muted">Module</p>
              <p className="mt-1 font-medium text-site-ink">{event.module}</p>
            </div>
            <div className="border border-site-rule bg-site-ivory p-3">
              <p className="text-site-ink-muted">Entity</p>
              <p className="mt-1 font-medium text-site-ink">{event.entityName}</p>
            </div>
            <div className="border border-site-rule bg-site-ivory p-3">
              <p className="text-site-ink-muted">Project</p>
              <p className="mt-1 font-medium text-site-ink">{event.projectName}</p>
            </div>
          </div>

          <p className="text-site-ink-muted leading-relaxed">{event.details}</p>

          {event.diff && (
            <div className="border border-site-rule bg-site-ivory p-4 space-y-2">
              <p className="font-semibold text-site-ink">
                Change comparison ({event.diff.field})
              </p>
              <div className="flex items-center gap-2 font-mono text-[11px]">
                <span className="bg-site-danger-soft text-site-danger px-2 py-1">
                  {event.diff.before}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-site-ink-muted" />
                <span className="bg-site-sage-soft text-site-forest px-2 py-1">
                  {event.diff.after}
                </span>
              </div>
            </div>
          )}

          <div className="border-t border-site-rule pt-4 flex flex-col gap-2">
            <Link href="/dashboard/subcontractors" className="font-medium text-site-forest hover:text-site-forest-deep">
              Open Subcontractors →
            </Link>
            <Link href="/dashboard/projects" className="font-medium text-site-forest hover:text-site-forest-deep">
              Open Projects →
            </Link>
            <Link href="/dashboard/documents" className="font-medium text-site-forest hover:text-site-forest-deep">
              Open Documents →
            </Link>
          </div>

          <p className="border-t border-site-rule pt-3 text-[11px] text-site-ink-muted">
            Demo event log stored in browser memory only. Not immutable or suitable for regulatory auditing.
          </p>
        </div>
      </aside>
    </div>
  );
}
