export type AnalyticsRange = "7d" | "30d" | "90d";
export type Granularity = "daily" | "weekly" | "monthly";
export type TradeCategory =
  | "Electrical"
  | "Plumbing"
  | "HVAC"
  | "Concrete"
  | "Carpentry"
  | "Roofing"
  | "Painting";
export type GermanCity =
  | "Munich"
  | "Berlin"
  | "Hamburg"
  | "Frankfurt"
  | "Stuttgart"
  | "Cologne";

export const TRADE_CATEGORIES: TradeCategory[] = [
  "Electrical",
  "Plumbing",
  "HVAC",
  "Concrete",
  "Carpentry",
  "Roofing",
  "Painting",
];

export const GERMAN_CITIES: GermanCity[] = [
  "Munich",
  "Berlin",
  "Hamburg",
  "Frankfurt",
  "Stuttgart",
  "Cologne",
];

export interface AnalyticsProject {
  id: string;
  code: string;
  name: string;
  location: GermanCity;
  primaryTrade: TradeCategory;
  trades: TradeCategory[];
  requiredWorkers: number;
  assignedWorkers: number;
  subcontractors: number;
  progress: number;
  complianceStatus: "Compliant" | "Expiring" | "Action needed";
  complianceRate: number;
  applications: number;
  eligible: number;
  shortlisted: number;
  matches: number;
  onboardingDays: number;
  rangeBucket: AnalyticsRange[];
}

export interface TradeSupplyRecord {
  trade: TradeCategory;
  city: GermanCity;
  available: number;
  required: number;
  complianceRate: number;
}

export interface TimeSeriesPoint {
  label: string;
  requirements: number;
  applications: number;
  matches: number;
  assignments: number;
}

export interface OnboardingStageRecord {
  id: string;
  stage: string;
  avgDays: number;
  pending: number;
  completionRate: number;
  bottleneck?: boolean;
}

export interface ComplianceBucket {
  window: string;
  count: number;
  status: "expired" | "urgent" | "upcoming" | "valid";
}

export const ANALYTICS_PROJECTS: AnalyticsProject[] = [
  {
    id: "p-ber-01",
    code: "DE-BER-401",
    name: "Spree Timber Forum",
    location: "Berlin",
    primaryTrade: "Carpentry",
    trades: ["Carpentry", "Electrical", "HVAC"],
    requiredWorkers: 42,
    assignedWorkers: 38,
    subcontractors: 8,
    progress: 74,
    complianceStatus: "Compliant",
    complianceRate: 96,
    applications: 29,
    eligible: 22,
    shortlisted: 14,
    matches: 9,
    onboardingDays: 4.2,
    rangeBucket: ["7d", "30d", "90d"],
  },
  {
    id: "p-muc-02",
    code: "DE-MUC-404",
    name: "IsarWerk Laboratory Wing",
    location: "Munich",
    primaryTrade: "Electrical",
    trades: ["Electrical", "Plumbing", "Concrete"],
    requiredWorkers: 56,
    assignedWorkers: 52,
    subcontractors: 11,
    progress: 88,
    complianceStatus: "Compliant",
    complianceRate: 98,
    applications: 34,
    eligible: 27,
    shortlisted: 18,
    matches: 12,
    onboardingDays: 3.6,
    rangeBucket: ["7d", "30d", "90d"],
  },
  {
    id: "p-ham-03",
    code: "DE-HAM-407",
    name: "Elbpark Office Campus",
    location: "Hamburg",
    primaryTrade: "HVAC",
    trades: ["HVAC", "Electrical", "Roofing"],
    requiredWorkers: 48,
    assignedWorkers: 34,
    subcontractors: 6,
    progress: 51,
    complianceStatus: "Expiring",
    complianceRate: 84,
    applications: 24,
    eligible: 16,
    shortlisted: 10,
    matches: 6,
    onboardingDays: 6.1,
    rangeBucket: ["30d", "90d"],
  },
  {
    id: "p-fra-04",
    code: "DE-FRA-412",
    name: "MainTor Logistics Hub",
    location: "Frankfurt",
    primaryTrade: "Concrete",
    trades: ["Concrete", "Electrical", "Roofing"],
    requiredWorkers: 64,
    assignedWorkers: 49,
    subcontractors: 9,
    progress: 63,
    complianceStatus: "Action needed",
    complianceRate: 79,
    applications: 31,
    eligible: 20,
    shortlisted: 11,
    matches: 7,
    onboardingDays: 6.8,
    rangeBucket: ["7d", "30d", "90d"],
  },
  {
    id: "p-str-05",
    code: "DE-STR-418",
    name: "Neckar Civic Library",
    location: "Stuttgart",
    primaryTrade: "Carpentry",
    trades: ["Carpentry", "Painting", "Plumbing"],
    requiredWorkers: 32,
    assignedWorkers: 31,
    subcontractors: 7,
    progress: 81,
    complianceStatus: "Compliant",
    complianceRate: 97,
    applications: 21,
    eligible: 18,
    shortlisted: 11,
    matches: 8,
    onboardingDays: 3.9,
    rangeBucket: ["30d", "90d"],
  },
  {
    id: "p-cgn-06",
    code: "DE-CGN-421",
    name: "RheinHafen Residential Block",
    location: "Cologne",
    primaryTrade: "Plumbing",
    trades: ["Plumbing", "Painting", "Concrete"],
    requiredWorkers: 38,
    assignedWorkers: 28,
    subcontractors: 5,
    progress: 39,
    complianceStatus: "Expiring",
    complianceRate: 86,
    applications: 19,
    eligible: 14,
    shortlisted: 9,
    matches: 5,
    onboardingDays: 5.4,
    rangeBucket: ["7d", "30d", "90d"],
  },
  {
    id: "p-ber-07",
    code: "DE-BER-429",
    name: "Kessel Innovation Annex",
    location: "Berlin",
    primaryTrade: "Electrical",
    trades: ["Electrical", "HVAC", "Painting"],
    requiredWorkers: 36,
    assignedWorkers: 27,
    subcontractors: 6,
    progress: 46,
    complianceStatus: "Expiring",
    complianceRate: 88,
    applications: 22,
    eligible: 16,
    shortlisted: 10,
    matches: 6,
    onboardingDays: 5.2,
    rangeBucket: ["90d"],
  },
  {
    id: "p-muc-08",
    code: "DE-MUC-433",
    name: "Westend Medical Center",
    location: "Munich",
    primaryTrade: "HVAC",
    trades: ["HVAC", "Plumbing", "Electrical"],
    requiredWorkers: 44,
    assignedWorkers: 41,
    subcontractors: 8,
    progress: 69,
    complianceStatus: "Compliant",
    complianceRate: 95,
    applications: 26,
    eligible: 21,
    shortlisted: 13,
    matches: 9,
    onboardingDays: 4.1,
    rangeBucket: ["30d", "90d"],
  },
  {
    id: "p-ham-09",
    code: "DE-HAM-438",
    name: "Altona Harbor Depot",
    location: "Hamburg",
    primaryTrade: "Roofing",
    trades: ["Roofing", "Concrete", "Carpentry"],
    requiredWorkers: 30,
    assignedWorkers: 24,
    subcontractors: 5,
    progress: 58,
    complianceStatus: "Compliant",
    complianceRate: 92,
    applications: 17,
    eligible: 12,
    shortlisted: 8,
    matches: 5,
    onboardingDays: 4.9,
    rangeBucket: ["90d"],
  },
  {
    id: "p-fra-10",
    code: "DE-FRA-442",
    name: "Ostend Data Facility",
    location: "Frankfurt",
    primaryTrade: "Electrical",
    trades: ["Electrical", "HVAC", "Concrete"],
    requiredWorkers: 52,
    assignedWorkers: 36,
    subcontractors: 7,
    progress: 44,
    complianceStatus: "Action needed",
    complianceRate: 81,
    applications: 28,
    eligible: 19,
    shortlisted: 12,
    matches: 7,
    onboardingDays: 6.4,
    rangeBucket: ["7d", "30d", "90d"],
  },
  {
    id: "p-str-11",
    code: "DE-STR-447",
    name: "Bad Cannstatt Pavilion",
    location: "Stuttgart",
    primaryTrade: "Painting",
    trades: ["Painting", "Carpentry", "Roofing"],
    requiredWorkers: 22,
    assignedWorkers: 22,
    subcontractors: 4,
    progress: 93,
    complianceStatus: "Compliant",
    complianceRate: 100,
    applications: 15,
    eligible: 13,
    shortlisted: 8,
    matches: 6,
    onboardingDays: 3.1,
    rangeBucket: ["7d", "30d", "90d"],
  },
  {
    id: "p-cgn-12",
    code: "DE-CGN-451",
    name: "Deutz Transit Interchange",
    location: "Cologne",
    primaryTrade: "Concrete",
    trades: ["Concrete", "Electrical", "Plumbing"],
    requiredWorkers: 46,
    assignedWorkers: 39,
    subcontractors: 8,
    progress: 71,
    complianceStatus: "Compliant",
    complianceRate: 93,
    applications: 25,
    eligible: 19,
    shortlisted: 12,
    matches: 8,
    onboardingDays: 4.5,
    rangeBucket: ["30d", "90d"],
  },
];

export const TRADE_SUPPLY_RECORDS: TradeSupplyRecord[] = [
  { trade: "Electrical", city: "Berlin", available: 14, required: 24, complianceRate: 90 },
  { trade: "Electrical", city: "Munich", available: 18, required: 21, complianceRate: 96 },
  { trade: "Electrical", city: "Hamburg", available: 10, required: 16, complianceRate: 85 },
  { trade: "Electrical", city: "Frankfurt", available: 11, required: 22, complianceRate: 81 },
  { trade: "Electrical", city: "Stuttgart", available: 9, required: 11, complianceRate: 95 },
  { trade: "Electrical", city: "Cologne", available: 10, required: 14, complianceRate: 89 },

  { trade: "Plumbing", city: "Berlin", available: 16, required: 15, complianceRate: 94 },
  { trade: "Plumbing", city: "Munich", available: 19, required: 17, complianceRate: 97 },
  { trade: "Plumbing", city: "Hamburg", available: 12, required: 13, complianceRate: 91 },
  { trade: "Plumbing", city: "Frankfurt", available: 11, required: 14, complianceRate: 86 },
  { trade: "Plumbing", city: "Stuttgart", available: 12, required: 10, complianceRate: 96 },
  { trade: "Plumbing", city: "Cologne", available: 11, required: 15, complianceRate: 87 },

  { trade: "HVAC", city: "Berlin", available: 11, required: 17, complianceRate: 89 },
  { trade: "HVAC", city: "Munich", available: 15, required: 18, complianceRate: 95 },
  { trade: "HVAC", city: "Hamburg", available: 9, required: 17, complianceRate: 83 },
  { trade: "HVAC", city: "Frankfurt", available: 10, required: 15, complianceRate: 84 },
  { trade: "HVAC", city: "Stuttgart", available: 8, required: 9, complianceRate: 94 },
  { trade: "HVAC", city: "Cologne", available: 9, required: 12, complianceRate: 88 },

  { trade: "Concrete", city: "Berlin", available: 19, required: 18, complianceRate: 92 },
  { trade: "Concrete", city: "Munich", available: 21, required: 19, complianceRate: 97 },
  { trade: "Concrete", city: "Hamburg", available: 15, required: 14, complianceRate: 90 },
  { trade: "Concrete", city: "Frankfurt", available: 16, required: 23, complianceRate: 80 },
  { trade: "Concrete", city: "Stuttgart", available: 13, required: 11, complianceRate: 95 },
  { trade: "Concrete", city: "Cologne", available: 14, required: 16, complianceRate: 91 },

  { trade: "Carpentry", city: "Berlin", available: 22, required: 19, complianceRate: 96 },
  { trade: "Carpentry", city: "Munich", available: 16, required: 14, complianceRate: 98 },
  { trade: "Carpentry", city: "Hamburg", available: 14, required: 12, complianceRate: 93 },
  { trade: "Carpentry", city: "Frankfurt", available: 11, required: 12, complianceRate: 90 },
  { trade: "Carpentry", city: "Stuttgart", available: 17, required: 13, complianceRate: 97 },
  { trade: "Carpentry", city: "Cologne", available: 12, required: 11, complianceRate: 94 },

  { trade: "Roofing", city: "Berlin", available: 9, required: 11, complianceRate: 91 },
  { trade: "Roofing", city: "Munich", available: 11, required: 10, complianceRate: 94 },
  { trade: "Roofing", city: "Hamburg", available: 8, required: 12, complianceRate: 88 },
  { trade: "Roofing", city: "Frankfurt", available: 7, required: 11, complianceRate: 83 },
  { trade: "Roofing", city: "Stuttgart", available: 8, required: 7, complianceRate: 95 },
  { trade: "Roofing", city: "Cologne", available: 9, required: 9, complianceRate: 92 },

  { trade: "Painting", city: "Berlin", available: 18, required: 12, complianceRate: 96 },
  { trade: "Painting", city: "Munich", available: 16, required: 11, complianceRate: 98 },
  { trade: "Painting", city: "Hamburg", available: 13, required: 9, complianceRate: 94 },
  { trade: "Painting", city: "Frankfurt", available: 12, required: 9, complianceRate: 93 },
  { trade: "Painting", city: "Stuttgart", available: 15, required: 10, complianceRate: 99 },
  { trade: "Painting", city: "Cologne", available: 14, required: 10, complianceRate: 95 },
];

export const TREND_DATA: Record<Granularity, TimeSeriesPoint[]> = {
  daily: [
    { label: "Mon", requirements: 9, applications: 18, matches: 11, assignments: 7 },
    { label: "Tue", requirements: 11, applications: 21, matches: 13, assignments: 9 },
    { label: "Wed", requirements: 8, applications: 16, matches: 10, assignments: 8 },
    { label: "Thu", requirements: 14, applications: 24, matches: 16, assignments: 11 },
    { label: "Fri", requirements: 12, applications: 22, matches: 15, assignments: 10 },
    { label: "Sat", requirements: 5, applications: 9, matches: 6, assignments: 4 },
    { label: "Sun", requirements: 6, applications: 11, matches: 7, assignments: 5 },
  ],
  weekly: [
    { label: "W48", requirements: 42, applications: 86, matches: 54, assignments: 38 },
    { label: "W49", requirements: 49, applications: 98, matches: 61, assignments: 43 },
    { label: "W50", requirements: 46, applications: 91, matches: 63, assignments: 47 },
    { label: "W51", requirements: 55, applications: 112, matches: 74, assignments: 53 },
    { label: "W52", requirements: 52, applications: 104, matches: 71, assignments: 51 },
  ],
  monthly: [
    { label: "Jul", requirements: 138, applications: 284, matches: 168, assignments: 121 },
    { label: "Aug", requirements: 149, applications: 308, matches: 184, assignments: 136 },
    { label: "Sep", requirements: 164, applications: 332, matches: 205, assignments: 149 },
    { label: "Oct", requirements: 171, applications: 356, matches: 221, assignments: 162 },
    { label: "Nov", requirements: 188, applications: 389, matches: 246, assignments: 178 },
    { label: "Dec", requirements: 204, applications: 418, matches: 272, assignments: 196 },
  ],
};

export const ONBOARDING_STAGE_DATA: OnboardingStageRecord[] = [
  { id: "application", stage: "Application", avgDays: 0.6, pending: 14, completionRate: 96 },
  { id: "documents", stage: "Document Submission", avgDays: 1.8, pending: 11, completionRate: 84 },
  { id: "review", stage: "Review", avgDays: 1.4, pending: 9, completionRate: 88 },
  { id: "verification", stage: "Verification", avgDays: 2.9, pending: 6, completionRate: 79, bottleneck: true },
  { id: "approval", stage: "Approval", avgDays: 0.5, pending: 3, completionRate: 95 },
];

export const ONBOARDING_TREND = [
  { month: "Jul", avgDays: 8.6 },
  { month: "Aug", avgDays: 8.1 },
  { month: "Sep", avgDays: 7.4 },
  { month: "Oct", avgDays: 7.0 },
  { month: "Nov", avgDays: 6.5 },
  { month: "Dec", avgDays: 5.9 },
];

export const COMPLIANCE_EXPIRATION_TIMELINE: ComplianceBucket[] = [
  { window: "Expired", count: 4, status: "expired" },
  { window: "0–14 days", count: 7, status: "urgent" },
  { window: "15–30 days", count: 9, status: "upcoming" },
  { window: "31–60 days", count: 16, status: "upcoming" },
  { window: "Valid 60d+", count: 168, status: "valid" },
];

export function exportProjectsToCsv(projects: AnalyticsProject[]) {
  const headers = [
    "Code",
    "Project",
    "Location",
    "Required Workforce",
    "Assigned Workforce",
    "Fulfillment %",
    "Subcontractors",
    "Progress %",
    "Compliance Status",
    "Compliance Rate %",
  ];
  const rows = projects.map((p) => {
    const fulfillment = Math.round((p.assignedWorkers / p.requiredWorkers) * 100);
    return [
      p.code,
      `"${p.name}"`,
      p.location,
      p.requiredWorkers,
      p.assignedWorkers,
      fulfillment,
      p.subcontractors,
      p.progress,
      `"${p.complianceStatus}"`,
      p.complianceRate,
    ].join(",");
  });
  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "siteops-analytics-projects.csv";
  a.click();
  URL.revokeObjectURL(url);
}
