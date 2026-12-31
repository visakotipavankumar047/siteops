import {
  CheckCircle2,
  Clock,
  FileWarning,
  XCircle,
  CircleDot,
  AlertTriangle,
  ShieldCheck,
  ShieldAlert,
} from "lucide-react";
import type {
  AvailabilityState,
  ComplianceState,
  VerificationState,
} from "@/data/subcontractors";

export function VerificationStatus({ state }: { state: VerificationState }) {
  const cfg = {
    Verified: {
      Icon: CheckCircle2,
      cls: "bg-site-sage-soft text-site-forest",
    },
    "Pending review": {
      Icon: Clock,
      cls: "bg-site-ivory-warm text-site-ink border border-site-rule",
    },
    "Documents required": {
      Icon: FileWarning,
      cls: "bg-site-danger-soft/70 text-site-danger",
    },
    Rejected: {
      Icon: XCircle,
      cls: "bg-site-danger-soft text-site-danger",
    },
  }[state];

  const Icon = cfg.Icon;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${cfg.cls}`}>
      <Icon className="h-3 w-3 shrink-0" strokeWidth={1.9} />
      <span>{state}</span>
    </span>
  );
}

export function AvailabilityStatus({ state }: { state: AvailabilityState }) {
  const cfg = {
    Available: {
      Icon: CircleDot,
      cls: "text-site-forest",
    },
    "Partially available": {
      Icon: Clock,
      cls: "text-site-ink",
    },
    "Fully assigned": {
      Icon: CircleDot,
      cls: "text-site-ink-muted",
    },
    Unavailable: {
      Icon: XCircle,
      cls: "text-site-danger",
    },
  }[state];

  const Icon = cfg.Icon;
  return (
    <span className={`inline-flex items-center gap-1 text-[11px] font-medium whitespace-nowrap ${cfg.cls}`}>
      <Icon className="h-3 w-3 shrink-0" strokeWidth={1.9} />
      <span>{state}</span>
    </span>
  );
}

export function ComplianceStatus({ state }: { state: ComplianceState }) {
  const cfg = {
    Compliant: {
      Icon: ShieldCheck,
      cls: "bg-site-sage-soft/75 text-site-forest",
    },
    "Expiring soon": {
      Icon: AlertTriangle,
      cls: "bg-site-ivory-warm text-site-ink border border-site-rule",
    },
    "Missing documents": {
      Icon: FileWarning,
      cls: "bg-site-danger-soft/70 text-site-danger",
    },
    Expired: {
      Icon: ShieldAlert,
      cls: "bg-site-danger-soft text-site-danger",
    },
  }[state];

  const Icon = cfg.Icon;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${cfg.cls}`}>
      <Icon className="h-3 w-3 shrink-0" strokeWidth={1.9} />
      <span>{state}</span>
    </span>
  );
}
