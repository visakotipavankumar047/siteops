import type { GermanLocation, TradeType } from "./subcontractors";

export type OnboardingStage =
  | "New Application"
  | "Documents Required"
  | "Document Review"
  | "Verification"
  | "Approved"
  | "Rejected";

export const ONBOARDING_STAGES: OnboardingStage[] = [
  "New Application",
  "Documents Required",
  "Document Review",
  "Verification",
  "Approved",
  "Rejected",
];

export type OnboardingPriority = "High" | "Medium" | "Standard";
export type DocReviewStatus = "Pending" | "Approved" | "Rejected" | "Missing";

export interface OnboardingDocument {
  id: string;
  name: string;
  type: string;
  uploadedDate: string;
  expiryDate: string;
  status: DocReviewStatus;
  note?: string;
}

export interface VerificationChecks {
  companyInfo: boolean;
  identityReg: boolean;
  documentsReviewed: boolean;
  certificationsValid: boolean;
  insuranceSatisfied: boolean;
  operationalComplete: boolean;
}

export interface OnboardingEvent {
  id: string;
  text: string;
  actor: string;
  timestamp: string;
}

export interface OnboardingApplication {
  id: string;
  subcontractorId: string;
  companyName: string;
  initials: string;
  trade: TradeType;
  location: GermanLocation;
  contactPerson: string;
  email: string;
  workforceSize: number;
  applicationDate: string;
  daysInStage: number;
  stage: OnboardingStage;
  reviewer: string;
  priority: OnboardingPriority;
  complianceWarning?: string;
  rejectionReason?: string;
  documents: OnboardingDocument[];
  checks: VerificationChecks;
  notes: string;
  timeline: OnboardingEvent[];
}

export const REVIEWERS = [
  "Elena Hartman",
  "Lukas Weber",
  "Miriam Schulz",
  "Felix Hoffmann",
];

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

const PREFIXES = [
  "Alpen",
  "Nord",
  "Rhein",
  "Isar",
  "Spree",
  "Elbe",
  "Neckar",
  "Donau",
  "Kessel",
  "West",
  "Süd",
  "Main",
  "Bauer",
  "Lindner",
  "Keller",
  "Vogel",
];

const SUFFIXES = [
  "Elektrotechnik",
  "Timber Systems",
  "Bau GmbH",
  "Installations",
  "Facade Group",
  "Thermal Tech",
  "Pipeworks",
  "Steel Works",
];

const DOC_TYPES = [
  { type: "Company registration", file: "handelsregister-auszug.pdf" },
  { type: "Liability insurance", file: "liability-policy-2027.pdf" },
  { type: "Trade certification", file: "trade-chamber-cert.pdf" },
  { type: "Tax registration", file: "tax-clearance.pdf" },
  { type: "Safety compliance", file: "iso-45001-safety.pdf" },
];

function seededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let cachedApps: OnboardingApplication[] | null = null;

export function generateOnboardingApplications(
  count = 500
): OnboardingApplication[] {
  if (count === 500 && cachedApps) return cachedApps;

  const rand = seededRandom(55112299);
  const apps: OnboardingApplication[] = new Array(count);

  for (let i = 0; i < count; i++) {
    const serial = i + 1;
    const prefix = PREFIXES[i % PREFIXES.length];
    const suffix = SUFFIXES[Math.floor(rand() * SUFFIXES.length)];
    const companyName = `${prefix} ${suffix} ${serial}`;
    const initials = `${prefix[0]}${suffix[0]}`.toUpperCase();
    const trade = TRADES[i % TRADES.length];
    const location = CITIES[i % CITIES.length];
    const reviewer = REVIEWERS[i % REVIEWERS.length];

    const roll = rand();
    const stage: OnboardingStage =
      roll < 0.16
        ? "New Application"
        : roll < 0.34
          ? "Documents Required"
          : roll < 0.54
            ? "Document Review"
            : roll < 0.72
              ? "Verification"
              : roll < 0.91
                ? "Approved"
                : "Rejected";

    const docsUploaded = stage !== "New Application" && stage !== "Documents Required";
    const docsApproved = stage === "Verification" || stage === "Approved";

    const documents: OnboardingDocument[] = DOC_TYPES.map((d, idx) => ({
      id: `app-${serial}-doc-${idx}`,
      name: `${prefix.toLowerCase()}-${d.file}`,
      type: d.type,
      uploadedDate: `2026-12-${String(1 + ((i + idx) % 27)).padStart(2, "0")}`,
      expiryDate: `2027-11-${String(1 + ((i + idx) % 27)).padStart(2, "0")}`,
      status: docsApproved
        ? "Approved"
        : docsUploaded
          ? idx < 4
            ? "Pending"
            : "Approved"
          : idx < 2
            ? "Pending"
            : "Missing",
    }));

    const verified = stage === "Approved";
    const checks: VerificationChecks = {
      companyInfo: stage !== "New Application",
      identityReg: stage !== "New Application" && stage !== "Documents Required",
      documentsReviewed: docsApproved,
      certificationsValid: verified || (stage === "Verification" && i % 2 === 0),
      insuranceSatisfied: verified || (stage === "Verification" && i % 3 !== 0),
      operationalComplete: verified || stage === "Verification",
    };

    const priority: OnboardingPriority =
      i % 6 === 0 ? "High" : i % 3 === 0 ? "Medium" : "Standard";

    const complianceWarning =
      stage === "Documents Required" || (stage === "Document Review" && i % 4 === 0)
        ? "Missing safety compliance file"
        : stage === "Verification" && !checks.insuranceSatisfied
          ? "Insurance check pending"
          : undefined;

    apps[i] = {
      id: `APP-${String(serial).padStart(4, "0")}`,
      subcontractorId: `sub-${String(serial).padStart(5, "0")}`,
      companyName,
      initials,
      trade,
      location,
      contactPerson: `Ops Contact ${serial}`,
      email: `onboarding@${prefix.toLowerCase()}-${serial}.example.invalid`,
      workforceSize: 8 + (i % 52),
      applicationDate: `2026-12-${String(1 + (i % 28)).padStart(2, "0")}`,
      daysInStage: 1 + (i % 9),
      stage,
      reviewer,
      priority,
      complianceWarning,
      rejectionReason: stage === "Rejected" ? "Expired liability coverage" : undefined,
      documents,
      checks,
      notes: "",
      timeline: [
        {
          id: `ev-${serial}-1`,
          text: "Application submitted",
          actor: companyName,
          timestamp: `2026-12-${String(1 + (i % 20)).padStart(2, "0")}`,
        },
        {
          id: `ev-${serial}-2`,
          text: `Assigned to ${reviewer}`,
          actor: "Marketplace Ops",
          timestamp: `2026-12-${String(2 + (i % 20)).padStart(2, "0")}`,
        },
      ],
    };
  }

  if (count === 500) cachedApps = apps;
  return apps;
}

export function getDocumentCompletion(app: OnboardingApplication): number {
  const done = app.documents.filter((d) => d.status === "Approved").length;
  return Math.round((done / Math.max(app.documents.length, 1)) * 100);
}

export function getChecklistProgress(checks: VerificationChecks): {
  done: number;
  total: number;
  allComplete: boolean;
} {
  const values = Object.values(checks);
  const done = values.filter(Boolean).length;
  return { done, total: values.length, allComplete: done === values.length };
}

export function validateStageTransition(
  app: OnboardingApplication,
  target: OnboardingStage
): { allowed: boolean; reason?: string } {
  if (app.stage === target) return { allowed: true };

  if (target === "Verification") {
    const missing = app.documents.filter((d) => d.status === "Missing").length;
    if (missing > 0) {
      return {
        allowed: false,
        reason: `Cannot move ${app.companyName} to Verification: ${missing} required documents are still missing.`,
      };
    }
  }

  if (target === "Approved") {
    const { allComplete, done, total } = getChecklistProgress(app.checks);
    if (!allComplete) {
      return {
        allowed: false,
        reason: `Cannot approve ${app.companyName}: verification checklist is incomplete (${done}/${total}).`,
      };
    }
  }

  if (target === "Rejected" && !app.rejectionReason?.trim()) {
    return {
      allowed: false,
      reason: "Rejection requires a documented reason. Open the application drawer to reject with a reason.",
    };
  }

  return { allowed: true };
}
