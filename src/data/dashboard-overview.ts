export type DateRangeKey = "7d" | "30d" | "90d";

export interface KpiMetric {
  id: string;
  label: string;
  value: number;
  comparison: string;
  context: string;
  href: string;
  actionLabel: string;
}

export interface ActivitySeriesPoint {
  period: string;
  applications: number;
  verifications: number;
  matches: number;
}

export interface PriorityItem {
  id: string;
  title: string;
  context: string;
  category:
    | "Expiring certification"
    | "Pending approval"
    | "Unfilled requirement"
    | "Document review"
    | "Upcoming deadline";
  urgency: "high" | "medium" | "standard";
  actionLabel: string;
  href: string;
}

export interface ProjectRow {
  id: string;
  code: string;
  name: string;
  location: string;
  subcontractors: number;
  workforceReq: string;
  progress: number;
  deadline: string;
  status: "On track" | "At risk" | "Matching" | "Verified";
}

export interface MatchingStage {
  label: string;
  count: number;
  note: string;
}

export interface TradeAvailabilityRow {
  trade: string;
  available: number;
  total: number;
  capacityNote: "Constrained" | "Tight" | "Balanced" | "Available";
}

export interface OnboardingStage {
  id: string;
  label: string;
  count: number;
  href: string;
}

export interface FeedItem {
  id: string;
  type: "registration" | "document" | "assignment" | "match" | "compliance";
  title: string;
  detail: string;
  timestamp: string;
  href: string;
}

export const KPI_METRICS_BY_RANGE: Record<DateRangeKey, KpiMetric[]> = {
  "7d": [
    {
      id: "projects",
      label: "Active projects",
      value: 24,
      comparison: "+2 vs previous week",
      context: "Across Berlin, Munich, Hamburg & Zurich",
      href: "/dashboard/projects",
      actionLabel: "View projects",
    },
    {
      id: "subcontractors",
      label: "Verified subcontractors",
      value: 186,
      comparison: "+6 newly cleared",
      context: "All primary insurance records valid",
      href: "/dashboard/subcontractors",
      actionLabel: "View directory",
    },
    {
      id: "requirements",
      label: "Open workforce requirements",
      value: 38,
      comparison: "11 awaiting trade match",
      context: "Spanning electrical, HVAC & facade",
      href: "/dashboard/matching",
      actionLabel: "Open matching",
    },
    {
      id: "verifications",
      label: "Pending verifications",
      value: 12,
      comparison: "4 expiring within 14 days",
      context: "Safety audits & liability policies",
      href: "/dashboard/compliance",
      actionLabel: "Review queue",
    },
  ],
  "30d": [
    {
      id: "projects",
      label: "Active projects",
      value: 24,
      comparison: "+4 vs previous 30 days",
      context: "Across Berlin, Munich, Hamburg & Zurich",
      href: "/dashboard/projects",
      actionLabel: "View projects",
    },
    {
      id: "subcontractors",
      label: "Verified subcontractors",
      value: 186,
      comparison: "+19 newly cleared",
      context: "All primary insurance records valid",
      href: "/dashboard/subcontractors",
      actionLabel: "View directory",
    },
    {
      id: "requirements",
      label: "Open workforce requirements",
      value: 38,
      comparison: "14 matched this month",
      context: "Spanning electrical, HVAC & facade",
      href: "/dashboard/matching",
      actionLabel: "Open matching",
    },
    {
      id: "verifications",
      label: "Pending verifications",
      value: 12,
      comparison: "Down from 18 last month",
      context: "Safety audits & liability policies",
      href: "/dashboard/compliance",
      actionLabel: "Review queue",
    },
  ],
  "90d": [
    {
      id: "projects",
      label: "Active projects",
      value: 24,
      comparison: "+7 this quarter",
      context: "Across Berlin, Munich, Hamburg & Zurich",
      href: "/dashboard/projects",
      actionLabel: "View projects",
    },
    {
      id: "subcontractors",
      label: "Verified subcontractors",
      value: 186,
      comparison: "+41 this quarter",
      context: "All primary insurance records valid",
      href: "/dashboard/subcontractors",
      actionLabel: "View directory",
    },
    {
      id: "requirements",
      label: "Open workforce requirements",
      value: 38,
      comparison: "62 filled this quarter",
      context: "Spanning electrical, HVAC & facade",
      href: "/dashboard/matching",
      actionLabel: "Open matching",
    },
    {
      id: "verifications",
      label: "Pending verifications",
      value: 12,
      comparison: "Avg queue age: 2.4 days",
      context: "Safety audits & liability policies",
      href: "/dashboard/compliance",
      actionLabel: "Review queue",
    },
  ],
};

export const ACTIVITY_BY_RANGE: Record<DateRangeKey, ActivitySeriesPoint[]> = {
  "7d": [
    { period: "Mon", applications: 7, verifications: 5, matches: 4 },
    { period: "Tue", applications: 9, verifications: 6, matches: 5 },
    { period: "Wed", applications: 6, verifications: 8, matches: 6 },
    { period: "Thu", applications: 11, verifications: 7, matches: 7 },
    { period: "Fri", applications: 8, verifications: 9, matches: 6 },
    { period: "Sat", applications: 3, verifications: 2, matches: 1 },
    { period: "Sun", applications: 4, verifications: 3, matches: 2 },
  ],
  "30d": [
    { period: "W1", applications: 28, verifications: 21, matches: 17 },
    { period: "W2", applications: 34, verifications: 26, matches: 22 },
    { period: "W3", applications: 31, verifications: 29, matches: 25 },
    { period: "W4", applications: 39, verifications: 33, matches: 28 },
  ],
  "90d": [
    { period: "Oct", applications: 94, verifications: 78, matches: 63 },
    { period: "Nov", applications: 118, verifications: 96, matches: 81 },
    { period: "Dec", applications: 132, verifications: 109, matches: 92 },
  ],
};

export const PRIORITY_ITEMS: PriorityItem[] = [
  {
    id: "p1",
    title: "Crane operator license expires in 6 days",
    context: "Alpen Steel Works · HafenQuartier West",
    category: "Expiring certification",
    urgency: "high",
    actionLabel: "Review cert",
    href: "/dashboard/compliance",
  },
  {
    id: "p2",
    title: "HVAC crew requirement unfilled for Phase 2",
    context: "Elbpark Office Campus · Hamburg",
    category: "Unfilled requirement",
    urgency: "high",
    actionLabel: "Match trade",
    href: "/dashboard/matching",
  },
  {
    id: "p3",
    title: "3 subcontractor onboarding dossiers awaiting sign-off",
    context: "Rheinland Glazing, NordVolt & Kessel Bau",
    category: "Pending approval",
    urgency: "medium",
    actionLabel: "Open queue",
    href: "/dashboard/onboarding",
  },
  {
    id: "p4",
    title: "Updated ISO 45001 audit PDF needs verification",
    context: "Bauer Electrical GmbH · Munich",
    category: "Document review",
    urgency: "medium",
    actionLabel: "Verify file",
    href: "/dashboard/documents",
  },
  {
    id: "p5",
    title: "Envelope mobilization deadline in 9 days",
    context: "Spree Timber Forum · Berlin",
    category: "Upcoming deadline",
    urgency: "standard",
    actionLabel: "View project",
    href: "/dashboard/projects",
  },
];

export const ACTIVE_PROJECTS: ProjectRow[] = [
  {
    id: "prj-401",
    code: "DE-BER-401",
    name: "Spree Timber Forum",
    location: "Berlin",
    subcontractors: 8,
    workforceReq: "6 / 7 trades",
    progress: 74,
    deadline: "2027-02-18",
    status: "On track",
  },
  {
    id: "prj-404",
    code: "DE-MUC-404",
    name: "IsarWerk Laboratory Wing",
    location: "Munich",
    subcontractors: 11,
    workforceReq: "9 / 9 trades",
    progress: 88,
    deadline: "2027-01-29",
    status: "Verified",
  },
  {
    id: "prj-407",
    code: "DE-HAM-407",
    name: "Elbpark Office Campus",
    location: "Hamburg",
    subcontractors: 6,
    workforceReq: "4 / 6 trades",
    progress: 51,
    deadline: "2027-03-14",
    status: "Matching",
  },
  {
    id: "prj-412",
    code: "DE-FRA-412",
    name: "MainTor Logistics Hub",
    location: "Frankfurt",
    subcontractors: 9,
    workforceReq: "7 / 8 trades",
    progress: 63,
    deadline: "2027-02-05",
    status: "At risk",
  },
  {
    id: "prj-418",
    code: "DE-STR-418",
    name: "Neckar Civic Library",
    location: "Stuttgart",
    subcontractors: 7,
    workforceReq: "5 / 5 trades",
    progress: 81,
    deadline: "2027-04-02",
    status: "On track",
  },
  {
    id: "prj-421",
    code: "DE-CGN-421",
    name: "RheinHafen Residential Block",
    location: "Cologne",
    subcontractors: 5,
    workforceReq: "4 / 6 trades",
    progress: 39,
    deadline: "2027-05-19",
    status: "Matching",
  },
];

export const MATCHING_PIPELINE: MatchingStage[] = [
  { label: "Open project requirements", count: 38, note: "Active unfilled slots" },
  { label: "Available subcontractors", count: 94, note: "Cleared for Q1–Q2" },
  { label: "Potential matches", count: 52, note: "Trade & region aligned" },
  { label: "Confirmed assignments", count: 27, note: "Mobilization scheduled" },
];

export const TRADE_AVAILABILITY: TradeAvailabilityRow[] = [
  { trade: "Electrical", available: 9, total: 34, capacityNote: "Constrained" },
  { trade: "HVAC", available: 11, total: 29, capacityNote: "Tight" },
  { trade: "Plumbing", available: 14, total: 26, capacityNote: "Balanced" },
  { trade: "Concrete", available: 18, total: 31, capacityNote: "Balanced" },
  { trade: "Carpentry", available: 16, total: 24, capacityNote: "Available" },
  { trade: "Roofing", available: 7, total: 19, capacityNote: "Tight" },
  { trade: "Painting", available: 19, total: 23, capacityNote: "Available" },
];

export const ONBOARDING_STAGES: OnboardingStage[] = [
  { id: "applied", label: "Applied", count: 14, href: "/dashboard/onboarding?stage=applied" },
  { id: "review", label: "Document Review", count: 9, href: "/dashboard/onboarding?stage=review" },
  { id: "verification", label: "Verification", count: 6, href: "/dashboard/onboarding?stage=verification" },
  { id: "approved", label: "Approved", count: 186, href: "/dashboard/onboarding?stage=approved" },
];

export const RECENT_ACTIVITY: FeedItem[] = [
  {
    id: "a1",
    type: "registration",
    title: "NordVolt Installationen submitted registration",
    detail: "High-voltage electrical trade · Hamburg",
    timestamp: "14 min ago",
    href: "/dashboard/onboarding",
  },
  {
    id: "a2",
    type: "document",
    title: "General liability policy approved",
    detail: "Keller Facade Engineering · Valid through Nov 2027",
    timestamp: "48 min ago",
    href: "/dashboard/compliance",
  },
  {
    id: "a3",
    type: "match",
    title: "Trade match confirmed for Spree Timber Forum",
    detail: "Holzbau Lindner assigned to Phase 3 envelope",
    timestamp: "2 hrs ago",
    href: "/dashboard/matching",
  },
  {
    id: "a4",
    type: "assignment",
    title: "Project assignment window updated",
    detail: "IsarWerk Laboratory Wing shifted start by 3 days",
    timestamp: "4 hrs ago",
    href: "/dashboard/projects",
  },
  {
    id: "a5",
    type: "compliance",
    title: "Renewal reminder issued",
    detail: "Alpen Steel Works crane operator certification",
    timestamp: "Yesterday",
    href: "/dashboard/compliance",
  },
];
