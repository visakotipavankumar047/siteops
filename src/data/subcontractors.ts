export type TradeType =
  | "Electrical"
  | "Plumbing"
  | "HVAC"
  | "Concrete"
  | "Masonry"
  | "Carpentry"
  | "Roofing"
  | "Painting"
  | "Flooring"
  | "Civil engineering";

export type GermanLocation =
  | "Munich"
  | "Berlin"
  | "Hamburg"
  | "Frankfurt"
  | "Stuttgart"
  | "Cologne";

export type VerificationState =
  | "Verified"
  | "Pending review"
  | "Documents required"
  | "Rejected";

export type AvailabilityState =
  | "Available"
  | "Partially available"
  | "Fully assigned"
  | "Unavailable";

export type ComplianceState =
  | "Compliant"
  | "Expiring soon"
  | "Missing documents"
  | "Expired";

export type CompanySizeBand = "Small (1–15)" | "Mid (16–50)" | "Large (50+)";

export interface SubcontractorRecord {
  id: string;
  registrationNumber: string;
  companyName: string;
  initials: string;
  trade: TradeType;
  location: GermanLocation;
  region: string;
  contactPerson: string;
  email: string;
  phone: string;
  workforceSize: number;
  availableWorkers: number;
  companySize: CompanySizeBand;
  yearsExperience: number;
  verificationStatus: VerificationState;
  availabilityStatus: AvailabilityState;
  complianceStatus: ComplianceState;
  activeProjects: number;
  projectNames: string[];
  rating: number;
  lastActivityDays: number;
  lastActivityLabel: string;
  availabilityDate: string;
  registrationDate: string;
  certifications: string[];
  tags: string[];
}

export interface DirectoryFilters {
  search: string;
  companyQuery: string;
  trade: "All" | TradeType;
  location: "All" | GermanLocation;
  verification: "All" | VerificationState;
  availability: "All" | AvailabilityState;
  compliance: "All" | ComplianceState;
  companySize: "All" | CompanySizeBand;
  minAvailableWorkers: number;
  minExperience: number;
  minRating: number;
  availableBefore: string;
  registeredAfter: string;
}

export type SortKey =
  | "companyName"
  | "trade"
  | "location"
  | "workforceSize"
  | "availableWorkers"
  | "activeProjects"
  | "rating"
  | "lastActivityDays";

export interface SavedView {
  id: string;
  name: string;
  filters: DirectoryFilters;
}

export const DEFAULT_FILTERS: DirectoryFilters = {
  search: "",
  companyQuery: "",
  trade: "All",
  location: "All",
  verification: "All",
  availability: "All",
  compliance: "All",
  companySize: "All",
  minAvailableWorkers: 0,
  minExperience: 0,
  minRating: 0,
  availableBefore: "",
  registeredAfter: "",
};

export const TRADE_TYPES: TradeType[] = [
  "Electrical",
  "Plumbing",
  "HVAC",
  "Concrete",
  "Masonry",
  "Carpentry",
  "Roofing",
  "Painting",
  "Flooring",
  "Civil engineering",
];

export const GERMAN_LOCATIONS: GermanLocation[] = [
  "Munich",
  "Berlin",
  "Hamburg",
  "Frankfurt",
  "Stuttgart",
  "Cologne",
];

export const VERIFICATION_STATES: VerificationState[] = [
  "Verified",
  "Pending review",
  "Documents required",
  "Rejected",
];

export const AVAILABILITY_STATES: AvailabilityState[] = [
  "Available",
  "Partially available",
  "Fully assigned",
  "Unavailable",
];

export const COMPLIANCE_STATES: ComplianceState[] = [
  "Compliant",
  "Expiring soon",
  "Missing documents",
  "Expired",
];

export const COMPANY_SIZE_BANDS: CompanySizeBand[] = [
  "Small (1–15)",
  "Mid (16–50)",
  "Large (50+)",
];

const REGIONS: Record<GermanLocation, string> = {
  Munich: "Bavaria",
  Berlin: "Berlin-Brandenburg",
  Hamburg: "Northern Germany",
  Frankfurt: "Hesse",
  Stuttgart: "Baden-Württemberg",
  Cologne: "North Rhine-Westphalia",
};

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
  "Weber",
  "Hoffmann",
  "Kraus",
  "Becker",
  "Hartman",
  "Scholz",
  "Wagner",
  "Richter",
  "Stein",
  "Eisen",
  "Holz",
  "Kalt",
  "Grün",
  "Licht",
];

const SUFFIXES: Record<TradeType, string[]> = {
  Electrical: ["Elektrotechnik", "Power Systems", "Volt GmbH", "Installations"],
  Plumbing: ["Sanitär", "Pipeworks", "Hydro GmbH", "Fluid Systems"],
  HVAC: ["Klima & Lüftung", "Thermal Tech", "Air Systems", "Energy GmbH"],
  Concrete: ["Betonbau", "Structural Concrete", "Formwork GmbH", "Foundations"],
  Masonry: ["Mauerwerk", "Stoneworks", "Brick & Block", "Massivbau"],
  Carpentry: ["Holzbau", "Timber Systems", "Zimmerei", "Woodcraft GmbH"],
  Roofing: ["Dachtechnik", "Roofing Group", "Envelope GmbH", "Schieferbau"],
  Painting: ["Malerbetrieb", "Surface Coatings", "Finish GmbH", "Farbwerk"],
  Flooring: ["Bodenbau", "Estrich & Floor", "Terrazzo GmbH", "Deck Systems"],
  "Civil engineering": ["Tiefbau", "Civil Works", "Infra GmbH", "Geotech"],
};

const FIRST_NAMES = [
  "Lukas",
  "Hannah",
  "Maximilian",
  "Sophie",
  "Jonas",
  "Marie",
  "Felix",
  "Laura",
  "Leon",
  "Clara",
  "Niklas",
  "Elena",
  "Paul",
  "Miriam",
  "David",
  "Katrin",
  "Tobias",
  "Julia",
  "Stefan",
  "Nina",
];

const LAST_NAMES = [
  "Müller",
  "Schmidt",
  "Schneider",
  "Fischer",
  "Weber",
  "Meyer",
  "Wagner",
  "Becker",
  "Schulz",
  "Hoffmann",
  "Koch",
  "Richter",
  "Klein",
  "Wolf",
  "Neumann",
  "Schwarz",
  "Braun",
  "Krüger",
  "Hartmann",
  "Lange",
];

const PROJECT_POOL = [
  "Spree Timber Forum",
  "IsarWerk Laboratory Wing",
  "Elbpark Office Campus",
  "MainTor Logistics Hub",
  "Neckar Civic Library",
  "RheinHafen Block B",
  "Altona Harbor Depot",
  "Westend Medical Center",
];

const CERT_POOL = [
  "ISO 45001 Safety",
  "General Liability Policy",
  "Trade Chamber License",
  "Height Safety Certificate",
  "DGUV Compliance Record",
];

function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let cachedDataset: SubcontractorRecord[] | null = null;

export function generateSubcontractors(count = 10000): SubcontractorRecord[] {
  if (count === 10000 && cachedDataset) return cachedDataset;

  const rand = createSeededRandom(20261231);
  const records: SubcontractorRecord[] = new Array(count);

  for (let i = 0; i < count; i++) {
    const trade = TRADE_TYPES[Math.floor(rand() * TRADE_TYPES.length)];
    const location = GERMAN_LOCATIONS[Math.floor(rand() * GERMAN_LOCATIONS.length)];
    const prefix = PREFIXES[Math.floor(rand() * PREFIXES.length)];
    const suffixList = SUFFIXES[trade];
    const suffix = suffixList[Math.floor(rand() * suffixList.length)];
    const serial = i + 1;
    const companyName = `${prefix} ${suffix}${i % 7 === 0 ? ` ${serial % 99}` : ""}`;
    const initials = `${prefix[0]}${suffix[0]}`.toUpperCase();

    const first = FIRST_NAMES[Math.floor(rand() * FIRST_NAMES.length)];
    const last = LAST_NAMES[Math.floor(rand() * LAST_NAMES.length)];
    const contactPerson = `${first} ${last}`;
    const slug = `${prefix}-${serial}`.toLowerCase().replace(/[^a-z0-9-]/g, "");
    const email = `ops@${slug}.example.invalid`;
    const phone = `+49 ${30 + (i % 60)} ${100000 + Math.floor(rand() * 899999)}`;

    const workforceSize = 6 + Math.floor(rand() * 84);
    const companySize: CompanySizeBand =
      workforceSize <= 15
        ? "Small (1–15)"
        : workforceSize <= 50
          ? "Mid (16–50)"
          : "Large (50+)";

    const vRoll = rand();
    const verificationStatus: VerificationState =
      vRoll < 0.72
        ? "Verified"
        : vRoll < 0.85
          ? "Pending review"
          : vRoll < 0.95
            ? "Documents required"
            : "Rejected";

    const aRoll = rand();
    const availabilityStatus: AvailabilityState =
      aRoll < 0.36
        ? "Available"
        : aRoll < 0.64
          ? "Partially available"
          : aRoll < 0.88
            ? "Fully assigned"
            : "Unavailable";

    const availableWorkers =
      availabilityStatus === "Available"
        ? Math.max(2, Math.round(workforceSize * (0.6 + rand() * 0.4)))
        : availabilityStatus === "Partially available"
          ? Math.max(1, Math.round(workforceSize * (0.2 + rand() * 0.35)))
          : 0;

    const cRoll = rand();
    const complianceStatus: ComplianceState =
      cRoll < 0.74
        ? "Compliant"
        : cRoll < 0.86
          ? "Expiring soon"
          : cRoll < 0.94
            ? "Missing documents"
            : "Expired";

    const activeProjects =
      availabilityStatus === "Fully assigned"
        ? 2 + Math.floor(rand() * 4)
        : availabilityStatus === "Unavailable"
          ? 0
          : Math.floor(rand() * 3);

    const projectNames =
      activeProjects === 0
        ? []
        : Array.from(
            { length: Math.min(activeProjects, 3) },
            (_, idx) => PROJECT_POOL[(i + idx) % PROJECT_POOL.length]
          );

    const rating = Math.round((3.4 + rand() * 1.6) * 10) / 10;
    const yearsExperience = 2 + Math.floor(rand() * 26);
    const lastActivityDays = Math.floor(rand() * 45);
    const lastActivityLabel =
      lastActivityDays === 0
        ? "Today"
        : lastActivityDays === 1
          ? "Yesterday"
          : `${lastActivityDays}d ago`;

    const availMonth = 1 + (i % 6);
    const availDay = 1 + ((i * 3) % 27);
    const availabilityDate = `2027-${String(availMonth).padStart(2, "0")}-${String(availDay).padStart(2, "0")}`;

    const regYear = 2022 + (i % 5);
    const regMonth = 1 + (i % 12);
    const regDay = 1 + ((i * 7) % 27);
    const registrationDate = `${regYear}-${String(regMonth).padStart(2, "0")}-${String(regDay).padStart(2, "0")}`;

    records[i] = {
      id: `sub-${String(serial).padStart(5, "0")}`,
      registrationNumber: `HRB-${10000 + serial}`,
      companyName,
      initials,
      trade,
      location,
      region: REGIONS[location],
      contactPerson,
      email,
      phone,
      workforceSize,
      availableWorkers,
      companySize,
      yearsExperience,
      verificationStatus,
      availabilityStatus,
      complianceStatus,
      activeProjects,
      projectNames,
      rating,
      lastActivityDays,
      lastActivityLabel,
      availabilityDate,
      registrationDate,
      certifications: CERT_POOL.slice(0, 2 + (i % 4)),
      tags: i % 5 === 0 ? ["Priority", "Framework"] : i % 3 === 0 ? ["Regional"] : [],
    };
  }

  if (count === 10000) cachedDataset = records;
  return records;
}

export interface DirectoryMetrics {
  total: number;
  verified: number;
  available: number;
  assigned: number;
  pending: number;
  complianceIssues: number;
}

export function computeDirectoryMetrics(
  records: SubcontractorRecord[]
): DirectoryMetrics {
  let verified = 0;
  let available = 0;
  let assigned = 0;
  let pending = 0;
  let complianceIssues = 0;

  for (let i = 0; i < records.length; i++) {
    const r = records[i];
    if (r.verificationStatus === "Verified") verified++;
    if (r.verificationStatus === "Pending review") pending++;
    if (r.availabilityStatus === "Available") available++;
    if (r.availabilityStatus === "Fully assigned") assigned++;
    if (r.complianceStatus !== "Compliant") complianceIssues++;
  }

  return {
    total: records.length,
    verified,
    available,
    assigned,
    pending,
    complianceIssues,
  };
}

export function filterSubcontractors(
  records: SubcontractorRecord[],
  filters: DirectoryFilters
): SubcontractorRecord[] {
  const q = filters.search.trim().toLowerCase();
  const cq = filters.companyQuery.trim().toLowerCase();

  return records.filter((r) => {
    if (filters.trade !== "All" && r.trade !== filters.trade) return false;
    if (filters.location !== "All" && r.location !== filters.location) return false;
    if (filters.verification !== "All" && r.verificationStatus !== filters.verification)
      return false;
    if (filters.availability !== "All" && r.availabilityStatus !== filters.availability)
      return false;
    if (filters.compliance !== "All" && r.complianceStatus !== filters.compliance)
      return false;
    if (filters.companySize !== "All" && r.companySize !== filters.companySize)
      return false;
    if (filters.minAvailableWorkers > 0 && r.availableWorkers < filters.minAvailableWorkers)
      return false;
    if (filters.minExperience > 0 && r.yearsExperience < filters.minExperience)
      return false;
    if (filters.minRating > 0 && r.rating < filters.minRating) return false;
    if (filters.availableBefore && r.availabilityDate > filters.availableBefore)
      return false;
    if (filters.registeredAfter && r.registrationDate < filters.registeredAfter)
      return false;
    if (cq && !r.companyName.toLowerCase().includes(cq)) return false;
    if (q) {
      const hay = `${r.companyName} ${r.trade} ${r.location} ${r.contactPerson} ${r.id} ${r.registrationNumber}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function sortSubcontractors(
  records: SubcontractorRecord[],
  sortBy: SortKey,
  sortDir: "asc" | "desc"
): SubcontractorRecord[] {
  const factor = sortDir === "asc" ? 1 : -1;
  return [...records].sort((a, b) => {
    const va = a[sortBy];
    const vb = b[sortBy];
    if (typeof va === "string" && typeof vb === "string") {
      return va.localeCompare(vb) * factor;
    }
    return ((va as number) - (vb as number)) * factor;
  });
}

export function exportSubcontractorsCsv(
  records: SubcontractorRecord[],
  filename = "siteops-subcontractors.csv"
) {
  const headers = [
    "ID",
    "Company",
    "Trade",
    "Location",
    "Contact",
    "Email",
    "Workforce",
    "Available",
    "Verification",
    "Availability",
    "Compliance",
    "Rating",
  ];
  const rows = records.map((r) =>
    [
      r.id,
      `"${r.companyName}"`,
      `"${r.trade}"`,
      r.location,
      `"${r.contactPerson}"`,
      r.email,
      r.workforceSize,
      r.availableWorkers,
      `"${r.verificationStatus}"`,
      `"${r.availabilityStatus}"`,
      `"${r.complianceStatus}"`,
      r.rating,
    ].join(",")
  );
  const blob = new Blob([[headers.join(","), ...rows].join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
