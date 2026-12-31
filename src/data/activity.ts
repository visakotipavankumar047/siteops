export type ActivityModule =
  | "Subcontractors"
  | "Projects"
  | "Matching"
  | "Onboarding"
  | "Compliance"
  | "Documents"
  | "Messages"
  | "Settings";

export type ActivityStatus = "Success" | "Warning" | "Info";

export interface ActivityDiff {
  field: string;
  before: string;
  after: string;
}

export interface ActivityEvent {
  id: string;
  timestamp: string;
  dateGroup: string;
  user: string;
  department: string;
  module: ActivityModule;
  action: string;
  entityType: string;
  entityName: string;
  projectName: string;
  status: ActivityStatus;
  details: string;
  diff?: ActivityDiff;
}

export const ACTIVITY_MODULES: ActivityModule[] = [
  "Subcontractors",
  "Projects",
  "Matching",
  "Onboarding",
  "Compliance",
  "Documents",
  "Messages",
  "Settings",
];

export const ACTIVITY_USERS = [
  "Elena Hartman",
  "Lukas Weber",
  "Miriam Schulz",
  "Felix Hoffmann",
  "Katrin Becker",
];

const FIRMS = [
  "Nordic Timber Systems",
  "Alpen Steel Works",
  "Bauer Electrical GmbH",
  "Keller Facade Engineering",
  "Donau Power Systems",
  "Rheinland Glazing Co.",
];

const PROJECTS = [
  "Spree Timber Forum",
  "IsarWerk Laboratory Wing",
  "Elbpark Office Campus",
  "MainTor Logistics Hub",
  "Neckar Civic Library",
];

const MODULE_ACTIONS: Record<ActivityModule, string[]> = {
  Subcontractors: ["Updated availability", "Added subcontractor profile", "Updated contact details"],
  Projects: ["Created project draft", "Updated schedule window", "Added trade requirement"],
  Matching: ["Confirmed assignment", "Shortlisted candidate", "Moved match to Contacted"],
  Onboarding: ["Approved application", "Moved stage to Verification", "Assigned reviewer"],
  Compliance: ["Marked certification verified", "Flagged expiring policy", "Updated compliance rule"],
  Documents: ["Approved document", "Rejected document", "Uploaded new version"],
  Messages: ["Sent document request", "Replied in thread", "Applied message template"],
  Settings: ["Updated workspace preference", "Changed alert window", "Updated role label"],
};

const DEPARTMENTS = ["Marketplace Ops", "Compliance", "Project Delivery", "Onboarding"];

let cachedEvents: ActivityEvent[] | null = null;

export function generateActivityEvents(count = 5000): ActivityEvent[] {
  if (count === 5000 && cachedEvents) return cachedEvents;

  const events: ActivityEvent[] = new Array(count);
  for (let i = 0; i < count; i++) {
    const mod = ACTIVITY_MODULES[i % ACTIVITY_MODULES.length];
    const actions = MODULE_ACTIONS[mod];
    const action = actions[i % actions.length];
    const user = ACTIVITY_USERS[i % ACTIVITY_USERS.length];
    const firm = FIRMS[i % FIRMS.length];
    const project = PROJECTS[i % PROJECTS.length];
    const daysAgo = Math.floor(i / 85);
    const d = new Date(Date.UTC(2026, 11, 31 - daysAgo));
    const dateGroup = d.toISOString().slice(0, 10);
    const hh = String((23 - (i % 18))).padStart(2, "0");
    const mm = String((59 - (i % 55))).padStart(2, "0");

    const status: ActivityStatus =
      action.includes("Rejected") || action.includes("Flagged")
        ? "Warning"
        : action.includes("Approved") || action.includes("Confirmed") || action.includes("verified")
          ? "Success"
          : "Info";

    const hasDiff = i % 3 === 0;
    const diff: ActivityDiff | undefined = hasDiff
      ? mod === "Subcontractors"
        ? { field: "Available workers", before: `${20 + (i % 12)} workers`, after: `${10 + (i % 10)} workers` }
        : mod === "Onboarding"
          ? { field: "Stage", before: "Document Review", after: "Verification" }
          : { field: "Status", before: "Pending review", after: "Verified" }
      : undefined;

    events[i] = {
      id: `EVT-${String(50000 - i)}`,
      timestamp: `${dateGroup} ${hh}:${mm}`,
      dateGroup,
      user,
      department: DEPARTMENTS[i % DEPARTMENTS.length],
      module: mod,
      action,
      entityType: mod === "Projects" ? "Project" : mod === "Documents" ? "Document" : "Subcontractor",
      entityName: mod === "Projects" ? project : firm,
      projectName: project,
      status,
      details: `${action} for ${mod === "Projects" ? project : firm}. Demonstration event record.`,
      diff,
    };
  }

  if (count === 5000) cachedEvents = events;
  return events;
}

// Escape formula injection (=, +, -, @, tab, CR) before CSV quoting
function safeCsvCell(value: string): string {
  const str = String(value ?? "");
  const neutralized = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${neutralized.replaceAll('"', '""')}"`;
}

export function exportActivityCsv(events: ActivityEvent[]) {
  const headers = [
    "Event ID",
    "Timestamp",
    "User",
    "Department",
    "Module",
    "Action",
    "Entity",
    "Project",
    "Status",
  ];
  const rows = events.map((e) =>
    [
      safeCsvCell(e.id),
      safeCsvCell(e.timestamp),
      safeCsvCell(e.user),
      safeCsvCell(e.department),
      safeCsvCell(e.module),
      safeCsvCell(e.action),
      safeCsvCell(e.entityName),
      safeCsvCell(e.projectName),
      safeCsvCell(e.status),
    ].join(",")
  );
  const blob = new Blob([[headers.join(","), ...rows].join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "siteops-activity-logs.csv";
  a.click();
  URL.revokeObjectURL(url);
}
