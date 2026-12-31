import type {
  ProjectCompliance,
  ProjectPriority,
  ProjectStatus,
} from "@/data/projects";

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  const cls = {
    Active: "bg-site-sage-soft text-site-forest",
    Upcoming: "bg-site-ivory-warm text-site-ink border border-site-rule",
    "At risk": "bg-site-danger-soft text-site-danger",
    Completed: "bg-site-forest text-site-ivory",
    "Needs subcontractors": "bg-site-ivory-warm text-site-forest border border-site-forest/30",
  }[status];

  return (
    <span className={`inline-block px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${cls}`}>
      {status}
    </span>
  );
}

export function ProjectPriorityBadge({ priority }: { priority: ProjectPriority }) {
  const cls = {
    High: "text-site-danger font-medium",
    Medium: "text-site-ink font-medium",
    Standard: "text-site-ink-muted",
  }[priority];
  return <span className={`text-[11px] ${cls}`}>{priority}</span>;
}

export function ProjectComplianceBadge({ state }: { state: ProjectCompliance }) {
  const cls = {
    Compliant: "text-site-forest",
    "Expiring soon": "text-site-ink",
    "Action needed": "text-site-danger font-medium",
  }[state];
  return <span className={`text-[11px] whitespace-nowrap ${cls}`}>{state}</span>;
}
