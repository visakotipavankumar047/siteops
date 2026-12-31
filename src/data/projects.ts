import type { GermanLocation, TradeType } from "./subcontractors";

export type ProjectCategory =
  | "Commercial"
  | "Residential"
  | "Infrastructure"
  | "Industrial"
  | "Renovation";

export type ProjectStatus =
  | "Active"
  | "Upcoming"
  | "At risk"
  | "Completed"
  | "Needs subcontractors";

export type ProjectPriority = "High" | "Medium" | "Standard";
export type ProjectCompliance = "Compliant" | "Expiring soon" | "Action needed";

export interface WorkforceRequirement {
  id: string;
  trade: TradeType;
  required: number;
  assigned: number;
  requiredDate: string;
  minExperience: number;
  certification: string;
}

export interface ProjectMilestone {
  id: string;
  title: string;
  date: string;
  status: "Done" | "In progress" | "Upcoming";
}

export interface ProjectRecord {
  id: string;
  code: string;
  name: string;
  client: string;
  manager: string;
  category: ProjectCategory;
  location: GermanLocation;
  address: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  complianceStatus: ProjectCompliance;
  startDate: string;
  completionDate: string;
  progress: number;
  subcontractors: number;
  assignedSubNames: string[];
  requiredWorkers: number;
  assignedWorkers: number;
  image: string;
  description: string;
  requirements: WorkforceRequirement[];
  milestones: ProjectMilestone[];
  documents: Array<{ name: string; status: "Verified" | "Expiring" | "Pending"; date: string }>;
  activity: Array<{ text: string; time: string }>;
}

export interface ProjectFilters {
  search: string;
  location: "All" | GermanLocation;
  category: "All" | ProjectCategory;
  status: "All" | ProjectStatus;
  priority: "All" | ProjectPriority;
  compliance: "All" | ProjectCompliance;
}

export const DEFAULT_PROJECT_FILTERS: ProjectFilters = {
  search: "",
  location: "All",
  category: "All",
  status: "All",
  priority: "All",
  compliance: "All",
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Commercial",
  "Residential",
  "Infrastructure",
  "Industrial",
  "Renovation",
];

export const PROJECT_STATUSES: ProjectStatus[] = [
  "Active",
  "Upcoming",
  "At risk",
  "Completed",
  "Needs subcontractors",
];

export const PROJECT_PRIORITIES: ProjectPriority[] = ["High", "Medium", "Standard"];

export const PROJECT_COMPLIANCE_STATES: ProjectCompliance[] = [
  "Compliant",
  "Expiring soon",
  "Action needed",
];

const CITIES: GermanLocation[] = [
  "Munich",
  "Berlin",
  "Hamburg",
  "Frankfurt",
  "Stuttgart",
  "Cologne",
];

const IMAGES = [
  "/images/hero-architecture.jpg",
  "/images/cta-future.jpg",
  "/images/team-project-managers.jpg",
  "/images/team-subcontractors.jpg",
  "/images/team-marketplace-ops.jpg",
  "/images/problem-fragmented.jpg",
];

const CITY_CODES: Record<GermanLocation, string> = {
  Munich: "MUC",
  Berlin: "BER",
  Hamburg: "HAM",
  Frankfurt: "FRA",
  Stuttgart: "STR",
  Cologne: "CGN",
};

const NAME_A = [
  "Spree",
  "Isar",
  "Elbpark",
  "MainTor",
  "Neckar",
  "RheinHafen",
  "Altona",
  "Westend",
  "Kessel",
  "Nordbridge",
  "HafenQuartier",
  "Ostend",
  "Linden",
  "Kronen",
  "Bergwerk",
  "Forum",
];

const NAME_B: Record<ProjectCategory, string[]> = {
  Commercial: ["Office Campus", "Timber Forum", "Glass Annex", "Business Quarter"],
  Residential: ["Residential Block", "Courtyard Living", "Housing Quarter", "Park Suites"],
  Infrastructure: ["Transit Interchange", "Bridge Deck", "Station Hall", "Tunnel Hub"],
  Industrial: ["Logistics Hub", "Assembly Plant", "Data Facility", "Harbor Depot"],
  Renovation: ["Civic Retrofit", "Heritage Wing", "Atrium Renewal", "Facade Upgrade"],
};

const CLIENTS = [
  "RheinBau Immobilien AG",
  "NordWerk Development",
  "Bavaria Urban Partners",
  "Hanseatic Estates GmbH",
  "Kessel Civic Trust",
  "SüdPort Holdings",
];

const MANAGERS = [
  "Elena Hartman",
  "Lukas Weber",
  "Miriam Schulz",
  "Felix Hoffmann",
  "Katrin Becker",
  "Jonas Richter",
];

const SUB_FIRMS = [
  "Nordic Timber Systems",
  "Alpen Steel Works",
  "Bauer Electrical GmbH",
  "Keller Facade Engineering",
  "Donau Power Systems",
  "Rheinland Glazing Co.",
  "Holzbau Lindner",
  "SüdTech Installations",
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
  "ISO 45001 Safety",
  "General Liability Policy",
  "Trade Chamber License",
  "Height Safety Certificate",
];

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let cachedProjects: ProjectRecord[] | null = null;

export function generateProjects(count = 200): ProjectRecord[] {
  if (count === 200 && cachedProjects) return cachedProjects;

  const rand = mulberry32(99004411);
  const items: ProjectRecord[] = new Array(count);

  for (let i = 0; i < count; i++) {
    const serial = 401 + i;
    const category = PROJECT_CATEGORIES[i % PROJECT_CATEGORIES.length];
    const location = CITIES[Math.floor(rand() * CITIES.length)];
    const a = NAME_A[i % NAME_A.length];
    const bList = NAME_B[category];
    const b = bList[Math.floor(rand() * bList.length)];
    const name = i < 16 ? `${a} ${b}` : `${a} ${b} ${Math.floor(i / 16) + 1}`;
    const id = `prj-${serial}`;
    const code = `DE-${CITY_CODES[location]}-${serial}`;

    const sRoll = rand();
    const status: ProjectStatus =
      sRoll < 0.36
        ? "Active"
        : sRoll < 0.56
          ? "Needs subcontractors"
          : sRoll < 0.72
            ? "Upcoming"
            : sRoll < 0.86
              ? "At risk"
              : "Completed";

    const priority: ProjectPriority =
      status === "At risk"
        ? "High"
        : rand() < 0.3
          ? "High"
          : rand() < 0.65
            ? "Medium"
            : "Standard";

    const complianceStatus: ProjectCompliance =
      status === "At risk"
        ? "Action needed"
        : rand() < 0.72
          ? "Compliant"
          : rand() < 0.9
            ? "Expiring soon"
            : "Action needed";

    const startMonth = 1 + (i % 9);
    const startYear = startMonth <= 3 ? 2027 : 2026;
    const startDate = `${startYear}-${String(startMonth).padStart(2, "0")}-${String(1 + (i % 24)).padStart(2, "0")}`;
    const compMonth = 1 + ((startMonth + 3 + (i % 5)) % 12);
    const compYear = 2027;
    const completionDate = `${compYear}-${String(compMonth).padStart(2, "0")}-${String(5 + (i % 20)).padStart(2, "0")}`;

    const reqCount = 2 + (i % 3);
    const requirements: WorkforceRequirement[] = Array.from({ length: reqCount }, (_, idx) => {
      const trade = TRADES[(i + idx) % TRADES.length];
      const required = 6 + ((i + idx * 3) % 14);
      const ratio =
        status === "Completed"
          ? 1
          : status === "Upcoming"
            ? 0.2
            : status === "Needs subcontractors"
              ? 0.45
              : 0.78 + rand() * 0.22;
      const assigned = Math.min(required, Math.round(required * ratio));
      return {
        id: `${id}-req-${idx + 1}`,
        trade,
        required,
        assigned,
        requiredDate: startDate,
        minExperience: 3 + (idx % 4),
        certification: CERTS[(i + idx) % CERTS.length],
      };
    });

    const requiredWorkers = requirements.reduce((s, r) => s + r.required, 0);
    const assignedWorkers = requirements.reduce((s, r) => s + r.assigned, 0);
    const progress =
      status === "Completed"
        ? 100
        : status === "Upcoming"
          ? Math.round(5 + rand() * 12)
          : Math.round(22 + rand() * 72);

    const subCount = Math.max(2, Math.min(12, Math.round(assignedWorkers / 5)));

    items[i] = {
      id,
      code,
      name,
      client: CLIENTS[i % CLIENTS.length],
      manager: MANAGERS[i % MANAGERS.length],
      category,
      location,
      address: `${12 + (i % 80)} Bauhofstraße, ${location}`,
      status,
      priority,
      complianceStatus,
      startDate,
      completionDate,
      progress,
      subcontractors: subCount,
      assignedSubNames: SUB_FIRMS.slice(0, Math.min(subCount, 4)),
      requiredWorkers,
      assignedWorkers,
      image: IMAGES[i % IMAGES.length],
      description: `${category} construction package located in ${location}, coordinating specialist trades through verified onboarding and scheduled mobilization.`,
      requirements,
      milestones: [
        { id: `${id}-m1`, title: "Site mobilization & safety induction", date: startDate, status: status === "Upcoming" ? "Upcoming" : "Done" },
        { id: `${id}-m2`, title: "Primary trade coordination & structure", date: startDate, status: status === "Completed" ? "Done" : status === "Upcoming" ? "Upcoming" : "In progress" },
        { id: `${id}-m3`, title: "Compliance audit & commissioning", date: completionDate, status: status === "Completed" ? "Done" : "Upcoming" },
      ],
      documents: [
        { name: "Site Safety Plan Rev. 3", status: "Verified", date: startDate },
        { name: "Structural Insurance Package", status: complianceStatus === "Compliant" ? "Verified" : "Expiring", date: completionDate },
        { name: "Subcontractor Induction Register", status: "Pending", date: startDate },
      ],
      activity: [
        { text: `Workforce allocation updated (${assignedWorkers}/${requiredWorkers} assigned)`, time: "2 hrs ago" },
        { text: `Compliance status checked by ${MANAGERS[i % MANAGERS.length]}`, time: "Yesterday" },
        { text: `Project schedule milestone synchronized`, time: "3 days ago" },
      ],
    };
  }

  if (count === 200) cachedProjects = items;
  return items;
}

export function getProjectById(id: string): ProjectRecord | undefined {
  return generateProjects(200).find((p) => p.id === id);
}

export interface ProjectMetricsSummary {
  total: number;
  active: number;
  upcoming: number;
  completed: number;
  needsSubs: number;
  atRisk: number;
}

export function computeProjectMetrics(
  projects: ProjectRecord[]
): ProjectMetricsSummary {
  return {
    total: projects.length,
    active: projects.filter((p) => p.status === "Active").length,
    upcoming: projects.filter((p) => p.status === "Upcoming").length,
    completed: projects.filter((p) => p.status === "Completed").length,
    needsSubs: projects.filter((p) => p.status === "Needs subcontractors").length,
    atRisk: projects.filter((p) => p.status === "At risk").length,
  };
}

export function filterProjects(
  projects: ProjectRecord[],
  filters: ProjectFilters
): ProjectRecord[] {
  const q = filters.search.trim().toLowerCase();
  return projects.filter((p) => {
    if (filters.location !== "All" && p.location !== filters.location) return false;
    if (filters.category !== "All" && p.category !== filters.category) return false;
    if (filters.status !== "All" && p.status !== filters.status) return false;
    if (filters.priority !== "All" && p.priority !== filters.priority) return false;
    if (filters.compliance !== "All" && p.complianceStatus !== filters.compliance)
      return false;
    if (q) {
      const hay = `${p.name} ${p.code} ${p.location} ${p.manager} ${p.client}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function exportProjectsListCsv(projects: ProjectRecord[]) {
  const headers = [
    "Code",
    "Project",
    "Category",
    "Location",
    "Manager",
    "Status",
    "Priority",
    "Required Workers",
    "Assigned Workers",
    "Progress %",
    "Start Date",
    "Completion Date",
  ];
  const rows = projects.map((p) =>
    [
      p.code,
      `"${p.name}"`,
      p.category,
      p.location,
      `"${p.manager}"`,
      `"${p.status}"`,
      p.priority,
      p.requiredWorkers,
      p.assignedWorkers,
      p.progress,
      p.startDate,
      p.completionDate,
    ].join(",")
  );
  const blob = new Blob([[headers.join(","), ...rows].join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "siteops-projects.csv";
  a.click();
  URL.revokeObjectURL(url);
}
