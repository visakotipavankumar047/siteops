export type DocumentCategory =
  | "Company registrations"
  | "Insurance"
  | "Trade certifications"
  | "Safety documents"
  | "Project contracts"
  | "Worker qualifications"
  | "Other documents";

export type DocVerification = "Verified" | "Pending review" | "Rejected" | "Expiring soon";

export interface DocumentVersion {
  version: string;
  uploadedAt: string;
  uploadedBy: string;
  note: string;
  previousStatus: DocVerification;
}

export interface DocumentRecord {
  id: string;
  fileName: string;
  fileType: "PDF" | "PNG" | "JPG";
  fileSize: string;
  category: DocumentCategory;
  folder: string;
  companyName: string;
  projectName: string;
  uploadedBy: string;
  uploadDate: string;
  expirationDate: string;
  lastModified: string;
  status: DocVerification;
  notes: string;
  versions: DocumentVersion[];
}

export const DOCUMENT_CATEGORIES: DocumentCategory[] = [
  "Company registrations",
  "Insurance",
  "Trade certifications",
  "Safety documents",
  "Project contracts",
  "Worker qualifications",
  "Other documents",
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

const UPLOADERS = ["Elena Hartman", "Lukas Weber", "Miriam Schulz", "Felix Hoffmann"];

const FILE_TEMPLATES: Array<{ cat: DocumentCategory; base: string; type: "PDF" | "PNG" }> = [
  { cat: "Company registrations", base: "handelsregister-auszug", type: "PDF" },
  { cat: "Insurance", base: "general-liability-policy", type: "PDF" },
  { cat: "Trade certifications", base: "trade-chamber-cert", type: "PDF" },
  { cat: "Safety documents", base: "iso-45001-safety-plan", type: "PDF" },
  { cat: "Project contracts", base: "subcontract-agreement", type: "PDF" },
  { cat: "Worker qualifications", base: "height-safety-card", type: "PNG" },
  { cat: "Other documents", base: "site-induction-record", type: "PDF" },
];

let cachedDocs: DocumentRecord[] | null = null;

export function generateDocuments(count = 140): DocumentRecord[] {
  if (count === 140 && cachedDocs) return cachedDocs;

  const docs: DocumentRecord[] = new Array(count);
  for (let i = 0; i < count; i++) {
    const tpl = FILE_TEMPLATES[i % FILE_TEMPLATES.length];
    const company = FIRMS[i % FIRMS.length];
    const project = PROJECTS[i % PROJECTS.length];
    const uploader = UPLOADERS[i % UPLOADERS.length];
    const slug = company.toLowerCase().split(" ")[0];
    const status: DocVerification =
      i % 9 === 0
        ? "Rejected"
        : i % 5 === 0
          ? "Expiring soon"
          : i % 4 === 0
            ? "Pending review"
            : "Verified";

    const day = String(1 + (i % 27)).padStart(2, "0");
    docs[i] = {
      id: `DOC-${String(2001 + i)}`,
      fileName: `${slug}-${tpl.base}-${i + 1}.${tpl.type.toLowerCase()}`,
      fileType: tpl.type,
      fileSize: `${(0.4 + ((i * 7) % 38) / 10).toFixed(1)} MB`,
      category: tpl.cat,
      folder: i % 3 === 0 ? "2026 Verified" : "Active Review",
      companyName: company,
      projectName: project,
      uploadedBy: uploader,
      uploadDate: `2026-12-${day}`,
      expirationDate: `2027-11-${day}`,
      lastModified: `2026-12-${day}`,
      status,
      notes: "Synthetic sample document metadata for frontend demonstration.",
      versions: [
        {
          version: "v2.0",
          uploadedAt: `2026-12-${day}`,
          uploadedBy: uploader,
          note: "Updated signature page and policy window",
          previousStatus: "Pending review",
        },
        {
          version: "v1.0",
          uploadedAt: "2026-06-14",
          uploadedBy: "Marketplace Ops",
          note: "Initial onboarding submission",
          previousStatus: "Verified",
        },
      ],
    };
  }

  if (count === 140) cachedDocs = docs;
  return docs;
}
