import type { GermanLocation, TradeType } from "./subcontractors";

export type ComplianceRecordStatus =
  | "Compliant"
  | "Expiring soon"
  | "Pending verification"
  | "Missing documentation"
  | "Non-compliant";

export interface ComplianceRecord {
  id: string;
  subcontractorId: string;
  companyName: string;
  trade: TradeType;
  location: GermanLocation;
  projectName: string;
  certType: string;
  docRef: string;
  issuedDate: string;
  expirationDate: string;
  daysUntilExpiry: number;
  verificationStatus: "Verified" | "Pending review" | "Required";
  complianceStatus: ComplianceRecordStatus;
  reviewer: string;
  lastUpdated: string;
  notes: string;
}

export interface ComplianceRule {
  id: string;
  trade: TradeType | "All trades";
  docType: string;
  mandatory: boolean;
  expiryWindowDays: number;
}

const CITIES: GermanLocation[] = [
  "Munich",
  "Berlin",
  "Hamburg",
  "Frankfurt",
  "Stuttgart",
  "Cologne",
];

const TRADES: TradeType[] = [
  "Electrical",
  "Plumbing",
  "HVAC",
  "Concrete",
  "Carpentry",
  "Roofing",
  "Painting",
];

const CERTS = [
  "General Liability Policy",
  "ISO 45001 Safety Audit",
  "Trade Chamber License",
  "Height Safety Certificate",
  "Crane Operator License",
  "Business Registration",
];

const PROJECTS = [
  "Spree Timber Forum",
  "IsarWerk Laboratory Wing",
  "Elbpark Office Campus",
  "MainTor Logistics Hub",
  "Neckar Civic Library",
  "RheinHafen Block B",
];

const FIRMS = [
  "Nordic Timber Systems",
  "Alpen Steel Works",
  "Bauer Electrical GmbH",
  "Keller Facade Engineering",
  "Donau Power Systems",
  "Rheinland Glazing Co.",
  "Holzbau Lindner",
  "SüdTech Installations",
  "WestBau Group",
  "Elbe Thermal Tech",
];

const REVIEWERS = ["Elena Hartman", "Lukas Weber", "Miriam Schulz", "Felix Hoffmann"];

export const DEFAULT_COMPLIANCE_RULES: ComplianceRule[] = [
  { id: "r1", trade: "All trades", docType: "Business Registration", mandatory: true, expiryWindowDays: 365 },
  { id: "r2", trade: "All trades", docType: "General Liability Policy", mandatory: true, expiryWindowDays: 30 },
  { id: "r3", trade: "Electrical", docType: "Trade Chamber License", mandatory: true, expiryWindowDays: 30 },
  { id: "r4", trade: "Roofing", docType: "Height Safety Certificate", mandatory: true, expiryWindowDays: 14 },
  { id: "r5", trade: "Concrete", docType: "ISO 45001 Safety Audit", mandatory: false, expiryWindowDays: 60 },
];

let cachedRecords: ComplianceRecord[] | null = null;

export function generateComplianceRecords(count = 160): ComplianceRecord[] {
  if (count === 160 && cachedRecords) return cachedRecords;

  const list: ComplianceRecord[] = new Array(count);
  for (let i = 0; i < count; i++) {
    const firm = FIRMS[i % FIRMS.length];
    const trade = TRADES[i % TRADES.length];
    const location = CITIES[i % CITIES.length];
    const certType = CERTS[i % CERTS.length];
    const mod = i % 10;

    let daysUntilExpiry = 45 + (i % 180);
    let complianceStatus: ComplianceRecordStatus = "Compliant";
    let verificationStatus: ComplianceRecord["verificationStatus"] = "Verified";

    if (mod === 0) {
      daysUntilExpiry = -12 + (i % 10);
      complianceStatus = "Non-compliant";
      verificationStatus = "Required";
    } else if (mod === 1) {
      daysUntilExpiry = 4 + (i % 24);
      complianceStatus = "Expiring soon";
      verificationStatus = "Verified";
    } else if (mod === 2) {
      daysUntilExpiry = 90;
      complianceStatus = "Pending verification";
      verificationStatus = "Pending review";
    } else if (mod === 3) {
      daysUntilExpiry = 0;
      complianceStatus = "Missing documentation";
      verificationStatus = "Required";
    }

    const expDate = new Date(Date.UTC(2026, 11, 31 + daysUntilExpiry))
      .toISOString()
      .slice(0, 10);

    list[i] = {
      id: `CMP-${String(1001 + i)}`,
      subcontractorId: `sub-${String((i % 100) + 1).padStart(5, "0")}`,
      companyName: `${firm}${i >= 10 ? ` ${Math.floor(i / 10) + 1}` : ""}`,
      trade,
      location,
      projectName: PROJECTS[i % PROJECTS.length],
      certType,
      docRef: `DOC-${2026}-${String(400 + i)}`,
      issuedDate: `2026-${String(1 + (i % 11)).padStart(2, "0")}-12`,
      expirationDate: complianceStatus === "Missing documentation" ? "—" : expDate,
      daysUntilExpiry,
      verificationStatus,
      complianceStatus,
      reviewer: REVIEWERS[i % REVIEWERS.length],
      lastUpdated: `2026-12-${String(1 + (i % 28)).padStart(2, "0")}`,
      notes: "Synthetic compliance demonstration record.",
    };
  }

  if (count === 160) cachedRecords = list;
  return list;
}

export function exportComplianceCsv(records: ComplianceRecord[]) {
  const headers = [
    "ID",
    "Company",
    "Trade",
    "Location",
    "Project",
    "Certification",
    "Reference",
    "Expiration",
    "Verification",
    "Compliance",
    "Reviewer",
  ];
  const rows = records.map((r) =>
    [
      r.id,
      `"${r.companyName}"`,
      r.trade,
      r.location,
      `"${r.projectName}"`,
      `"${r.certType}"`,
      r.docRef,
      r.expirationDate,
      r.verificationStatus,
      r.complianceStatus,
      `"${r.reviewer}"`,
    ].join(",")
  );
  const blob = new Blob([[headers.join(","), ...rows].join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "siteops-compliance-report.csv";
  a.click();
  URL.revokeObjectURL(url);
}
