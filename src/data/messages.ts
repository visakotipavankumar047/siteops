export type ConversationCategory =
  | "Project coordination"
  | "Document requests"
  | "Onboarding"
  | "Archived";

export interface ChatMessage {
  id: string;
  sender: "ops" | "subcontractor";
  author: string;
  text: string;
  timestamp: string;
  dateLabel: string;
  attachment?: string;
  delivery?: "Sent" | "Delivered";
}

export interface ConversationRecord {
  id: string;
  companyName: string;
  initials: string;
  contactPerson: string;
  trade: string;
  verificationStatus: "Verified" | "Pending review";
  availableWorkers: number;
  projectName: string;
  projectId: string;
  category: ConversationCategory;
  subject: string;
  unread: number;
  lastTimestamp: string;
  sharedDocs: string[];
  recentActivity: string[];
  messages: ChatMessage[];
}

export const MESSAGE_TEMPLATES = [
  {
    id: "tpl-avail",
    label: "Request workforce availability",
    text: "Hello, could you confirm your available crew size and earliest mobilization date for the upcoming project phase?",
  },
  {
    id: "tpl-cert",
    label: "Request missing certifications",
    text: "We are reviewing your compliance file. Please upload the updated certification PDF before the scheduled site start date.",
  },
  {
    id: "tpl-confirm",
    label: "Confirm project assignment",
    text: "Your crew assignment has been confirmed in SiteOps. Please review the mobilization schedule and gate induction instructions.",
  },
  {
    id: "tpl-expiry",
    label: "Expiration date reminder",
    text: "Friendly reminder that your general liability policy expires within 30 days. Please share the renewal copy once issued.",
  },
  {
    id: "tpl-welcome",
    label: "Welcome approved subcontractor",
    text: "Welcome to SiteOps. Your company profile is now verified and eligible for upcoming project matches across your region.",
  },
];

export const INITIAL_CONVERSATIONS: ConversationRecord[] = [
  {
    id: "conv-01",
    companyName: "Alpen Steel Works",
    initials: "AS",
    contactPerson: "Lukas Richter",
    trade: "Structural Steel",
    verificationStatus: "Verified",
    availableWorkers: 18,
    projectName: "Spree Timber Forum",
    projectId: "prj-401",
    category: "Document requests",
    subject: "Crane operator license renewal",
    unread: 2,
    lastTimestamp: "10:24",
    sharedDocs: ["crane-license-2026.pdf", "liability-policy-2027.pdf"],
    recentActivity: ["Renewal reminder issued yesterday", "Assigned to Spree Timber Forum"],
    messages: [
      {
        id: "m1",
        sender: "ops",
        author: "Elena Hartman",
        text: "Hi Lukas, our compliance tracker shows the crane operator certificate expires in 6 days. Could you send the renewed PDF?",
        timestamp: "09:12",
        dateLabel: "Today",
        delivery: "Delivered",
      },
      {
        id: "m2",
        sender: "subcontractor",
        author: "Lukas Richter",
        text: "Morning Elena — the exam cleared yesterday. Waiting for the chamber PDF stamp this afternoon.",
        timestamp: "10:18",
        dateLabel: "Today",
      },
      {
        id: "m3",
        sender: "subcontractor",
        author: "Lukas Richter",
        text: "I will upload it directly once the signed copy lands.",
        timestamp: "10:24",
        dateLabel: "Today",
      },
    ],
  },
  {
    id: "conv-02",
    companyName: "Nordic Timber Systems",
    initials: "NT",
    contactPerson: "Hannah Weber",
    trade: "Carpentry",
    verificationStatus: "Verified",
    availableWorkers: 14,
    projectName: "IsarWerk Laboratory Wing",
    projectId: "prj-404",
    category: "Project coordination",
    subject: "Phase 2 glulam delivery window",
    unread: 1,
    lastTimestamp: "09:40",
    sharedDocs: ["site-logistics-rev3.pdf"],
    recentActivity: ["Workforce window confirmed", "Safety induction completed"],
    messages: [
      {
        id: "m4",
        sender: "ops",
        author: "Elena Hartman",
        text: "Confirming crane bay access is open Tuesday 07:00 for the timber frame delivery.",
        timestamp: "Yesterday",
        dateLabel: "Yesterday",
        delivery: "Delivered",
      },
      {
        id: "m5",
        sender: "subcontractor",
        author: "Hannah Weber",
        text: "Received. Our 8-person crew will check in at Gate B at 06:45.",
        timestamp: "09:40",
        dateLabel: "Today",
      },
    ],
  },
  {
    id: "conv-03",
    companyName: "Bauer Electrical GmbH",
    initials: "BE",
    contactPerson: "Felix Hoffmann",
    trade: "Electrical",
    verificationStatus: "Pending review",
    availableWorkers: 12,
    projectName: "Elbpark Office Campus",
    projectId: "prj-407",
    category: "Onboarding",
    subject: "ISO 45001 safety audit review",
    unread: 0,
    lastTimestamp: "Yesterday",
    sharedDocs: ["iso-45001-draft.pdf", "handelsregister.pdf"],
    recentActivity: ["Submitted safety audit PDF", "Assigned reviewer: Elena Hartman"],
    messages: [
      {
        id: "m6",
        sender: "subcontractor",
        author: "Felix Hoffmann",
        text: "We uploaded the updated ISO 45001 certificate and tax clearance for onboarding review.",
        timestamp: "Yesterday",
        dateLabel: "Yesterday",
      },
      {
        id: "m7",
        sender: "ops",
        author: "Elena Hartman",
        text: "Thanks Felix. Our team is reviewing both documents and will update status today.",
        timestamp: "Yesterday",
        dateLabel: "Yesterday",
        delivery: "Delivered",
      },
    ],
  },
  {
    id: "conv-04",
    companyName: "Keller Facade Engineering",
    initials: "KF",
    contactPerson: "Miriam Koch",
    trade: "Facade",
    verificationStatus: "Verified",
    availableWorkers: 22,
    projectName: "Neckar Civic Library",
    projectId: "prj-418",
    category: "Archived",
    subject: "Handover sign-off documentation",
    unread: 0,
    lastTimestamp: "Dec 22",
    sharedDocs: ["facade-handover-signed.pdf"],
    recentActivity: ["Archived after milestone close"],
    messages: [
      {
        id: "m8",
        sender: "ops",
        author: "Lukas Weber",
        text: "Final inspection complete — thank you for the clean handover.",
        timestamp: "Dec 22",
        dateLabel: "Dec 22",
        delivery: "Delivered",
      },
    ],
  },
];
