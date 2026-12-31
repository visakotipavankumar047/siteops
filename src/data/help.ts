export interface HelpArticle {
  slug: string;
  title: string;
  category: string;
  description: string;
  readTime: string;
  updatedAt: string;
  keywords: string[];
  body: string[];
  steps: string[];
  routeHref?: string;
  routeLabel?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: string;
  createdAt: string;
  priority: "High" | "Medium" | "Standard";
  status: "Open" | "In review" | "Resolved";
  page: string;
}

export const HELP_CATEGORIES = [
  "Getting Started",
  "Subcontractors",
  "Projects",
  "Marketplace Matching",
  "Onboarding",
  "Compliance",
  "Documents",
  "Settings",
] as const;

export const HELP_ARTICLES: HelpArticle[] = [
  {
    slug: "understanding-siteops",
    title: "Understanding SiteOps",
    category: "Getting Started",
    description: "Overview of the construction marketplace operations platform.",
    readTime: "3 min",
    updatedAt: "2026-12-31",
    keywords: ["overview", "marketplace", "subcontractors", "projects"],
    body: [
      "SiteOps connects subcontractor discovery, onboarding, verification, compliance tracking, and project workforce matching inside one workspace.",
      "This build is a frontend demonstration backed by deterministic synthetic data for German construction markets.",
    ],
    steps: [
      "Start on Overview (/dashboard) to review KPIs and urgent priorities.",
      "Browse the 10,000-record virtualized directory at /dashboard/subcontractors.",
      "Match eligible trades to open project requirements at /dashboard/matching.",
    ],
    routeHref: "/dashboard",
    routeLabel: "Open Dashboard",
  },
  {
    slug: "setting-up-your-workspace",
    title: "Setting up your workspace",
    category: "Getting Started",
    description: "Configure workspace branding, matching weights, and preferences.",
    readTime: "2 min",
    updatedAt: "2026-12-31",
    keywords: ["workspace", "settings", "branding", "preferences"],
    body: [
      "Non-sensitive workspace preferences persist locally in your browser using Zustand.",
    ],
    steps: [
      "Open Settings from the bottom of the left sidebar.",
      "Edit Workspace details or adjust Marketplace matching weights.",
      "Save changes to store them in browser localStorage.",
    ],
    routeHref: "/dashboard/settings",
    routeLabel: "Open Settings",
  },
  {
    slug: "navigating-the-dashboard",
    title: "Navigating the dashboard",
    category: "Getting Started",
    description: "Use the collapsible sidebar, workspace switcher, and mobile drawer.",
    readTime: "2 min",
    updatedAt: "2026-12-31",
    keywords: ["sidebar", "collapse", "mobile", "navigation"],
    body: [
      "The left sidebar can collapse to 68px on desktop to maximize table and chart space. Your preference is saved locally.",
    ],
    steps: [
      "Click the collapse icon in the sidebar header to toggle compact icon mode.",
      "Hover collapsed icons to see tooltips and badge counts.",
      "Press Escape to close any open drawer, dropdown, or modal.",
    ],
  },
  {
    slug: "adding-a-subcontractor",
    title: "Adding a subcontractor",
    category: "Subcontractors",
    description: "Add new validated trade firms directly to the directory.",
    readTime: "3 min",
    updatedAt: "2026-12-31",
    keywords: ["add", "create", "form", "zod", "validation"],
    body: [
      "The Add Subcontractor dialog validates company, contact, trade, and workforce fields with React Hook Form and Zod.",
    ],
    steps: [
      "Open /dashboard/subcontractors and click Add Subcontractor.",
      "Complete company, contact, location, and workforce details.",
      "Submit to prepend the new record immediately to the directory.",
    ],
    routeHref: "/dashboard/subcontractors",
    routeLabel: "Open Subcontractors",
  },
  {
    slug: "searching-and-filtering-companies",
    title: "Searching and filtering companies",
    category: "Subcontractors",
    description: "Filter 10,000 virtualized records smoothly with instant search.",
    readTime: "2 min",
    updatedAt: "2026-12-31",
    keywords: ["search", "filter", "virtualized", "shortcut"],
    body: [
      "Global search uses deferred updates so typing stays responsive across 10,000 synthetic subcontractor records.",
    ],
    steps: [
      "Press / anywhere on the directory to focus the search input.",
      "Combine Trade, City, Verification, and Availability dropdowns.",
      "Open Filters for multi-condition rules and saved views.",
    ],
  },
  {
    slug: "understanding-verification-status",
    title: "Understanding verification status",
    category: "Subcontractors",
    description: "Meaning of Verified, Pending review, Documents required, and Rejected.",
    readTime: "2 min",
    updatedAt: "2026-12-31",
    keywords: ["verification", "status", "badge", "rejected"],
    body: [
      "Subcontractors must be Verified (not Rejected) and meet certification rules before appearing in strict matching results.",
    ],
    steps: [
      "Inspect any row to open the right-side detail drawer.",
      "Check both Verification and Compliance badges together.",
    ],
  },
  {
    slug: "creating-construction-projects",
    title: "Creating construction projects",
    category: "Projects",
    description: "Use the 4-step wizard to draft a new project and workforce requirement.",
    readTime: "3 min",
    updatedAt: "2026-12-31",
    keywords: ["projects", "create", "wizard", "timeline"],
    body: [
      "Projects can be browsed in Grid, Table (TanStack Table), or Gantt Timeline views while preserving active filters.",
    ],
    steps: [
      "Click Create Project on /dashboard/projects.",
      "Complete Project Details, Location & Schedule, Workforce, and Review.",
      "Confirm to append the project to the active portfolio.",
    ],
    routeHref: "/dashboard/projects",
    routeLabel: "Open Projects",
  },
  {
    slug: "defining-workforce-requirements",
    title: "Defining workforce requirements",
    category: "Projects",
    description: "Track required, assigned, and remaining workers by trade.",
    readTime: "2 min",
    updatedAt: "2026-12-31",
    keywords: ["workforce", "trades", "requirements", "remaining"],
    body: [
      "Each project detail page (/dashboard/projects/[id]) groups open requirements under the Workforce tab with direct matching links.",
    ],
    steps: [
      "Open a project and select the Workforce tab.",
      "Click Find & assign on any row with remaining workers.",
    ],
  },
  {
    slug: "managing-project-assignments",
    title: "Managing project assignments",
    category: "Projects",
    description: "Coordinate deadlines, milestones, and active subcontractor allocations.",
    readTime: "2 min",
    updatedAt: "2026-12-31",
    keywords: ["assignments", "milestones", "schedule"],
    body: [
      "Use the Timeline view to inspect overlapping schedules and progress bars across monthly or weekly horizons.",
    ],
    steps: [
      "Switch to Timeline on /dashboard/projects.",
      "Toggle Monthly or Weekly view to check overlapping builds.",
    ],
  },
  {
    slug: "understanding-match-scores",
    title: "Understanding match scores",
    category: "Marketplace Matching",
    description: "How the deterministic weighted matching algorithm ranks candidates.",
    readTime: "4 min",
    updatedAt: "2026-12-31",
    keywords: ["matching", "score", "algorithm", "weights"],
    body: [
      "SiteOps uses a transparent, deterministic formula with zero AI APIs. Mandatory eligibility gates exclude rejected, unverified, or non-compliant firms before scoring.",
      "Default weights: Trade compatibility 30%, Workforce availability 25%, Location suitability 20%, Compliance & certs 15%, Relevant experience 10%.",
    ],
    steps: [
      "Select a project and open trade requirement in the left panel.",
      "Click any candidate in the center list to inspect the right-side breakdown.",
    ],
    routeHref: "/dashboard/matching",
    routeLabel: "Open Matching",
  },
  {
    slug: "finding-eligible-subcontractors",
    title: "Finding eligible subcontractors",
    category: "Marketplace Matching",
    description: "Apply distance, worker count, verification, and certificate constraints.",
    readTime: "2 min",
    updatedAt: "2026-12-31",
    keywords: ["eligible", "distance", "filters", "matching"],
    body: [
      "Adjust the max distance slider and eligibility checkboxes to broaden or tighten matching precision.",
    ],
    steps: [
      "Check Verified subcontractors only and Require valid certification.",
      "Review excluded counts directly underneath the filter controls.",
    ],
  },
  {
    slug: "comparing-candidates",
    title: "Comparing candidates",
    category: "Marketplace Matching",
    description: "Evaluate up to three subcontractors side by side before assigning.",
    readTime: "2 min",
    updatedAt: "2026-12-31",
    keywords: ["compare", "side by side", "candidates"],
    body: [
      "Select the compare icon on up to three candidate rows to open the comparison modal.",
    ],
    steps: [
      "Click the compare icon on 2–3 ranked candidates.",
      "Click Compare in the page header to evaluate capacity, distance, and compliance.",
    ],
  },
  {
    slug: "assigning-workers",
    title: "Assigning workers",
    category: "Marketplace Matching",
    description: "Confirm validated worker assignments from the matching workspace.",
    readTime: "2 min",
    updatedAt: "2026-12-31",
    keywords: ["assign", "workers", "validation"],
    body: [
      "Assignments validate that assigned workers never exceed candidate availability or the remaining project requirement.",
    ],
    steps: [
      "Select a candidate and click Assign workers to project.",
      "Enter worker count, dates, and optional mobilization notes.",
    ],
  },
  {
    slug: "managing-onboarding-pipeline",
    title: "Managing the onboarding pipeline",
    category: "Onboarding",
    description: "Move applications across six validated stages using drag-and-drop.",
    readTime: "3 min",
    updatedAt: "2026-12-31",
    keywords: ["onboarding", "kanban", "drag and drop", "stages"],
    body: [
      "The Kanban board supports @dnd-kit drag-and-drop across New Application, Documents Required, Document Review, Verification, Approved, and Rejected.",
      "Use the List view or the stage dropdown inside the drawer as a keyboard-accessible alternative.",
    ],
    steps: [
      "Open /dashboard/onboarding.",
      "Drag a card between columns or click it to change stages inside the drawer.",
    ],
    routeHref: "/dashboard/onboarding",
    routeLabel: "Open Onboarding",
  },
  {
    slug: "approving-subcontractors",
    title: "Approving subcontractors",
    category: "Onboarding",
    description: "Complete mandatory verification checklist items before approval.",
    readTime: "2 min",
    updatedAt: "2026-12-31",
    keywords: ["approve", "checklist", "verification"],
    body: [
      "Stage transition validation blocks moving an application to Approved until all 6 verification checklist items are marked complete.",
    ],
    steps: [
      "Open an application drawer and switch to the Verification tab.",
      "Check all 6 mandatory verification items.",
      "Click Approve subcontractor.",
    ],
  },
  {
    slug: "reviewing-applications",
    title: "Reviewing applications",
    category: "Onboarding",
    description: "Inspect company dossiers, assign reviewers, and handle rejections.",
    readTime: "2 min",
    updatedAt: "2026-12-31",
    keywords: ["review", "applications", "reviewer", "reject"],
    body: [
      "Every card on the Onboarding Kanban opens a right-side drawer with Overview, Documents, Verification, and Activity tabs.",
    ],
    steps: [
      "Click an application card or list row.",
      "Assign a reviewer from the top bar of the drawer.",
      "Document a mandatory reason if rejecting an application.",
    ],
  },
  {
    slug: "understanding-compliance-status",
    title: "Understanding compliance status",
    category: "Compliance",
    description: "Track compliant, expiring soon, missing documentation, and non-compliant records.",
    readTime: "2 min",
    updatedAt: "2026-12-31",
    keywords: ["compliance", "risk", "expired", "certifications"],
    body: [
      "Compliance rules in this demo are configurable synthetic rules and are not authoritative legal advice.",
    ],
    steps: [
      "Click any metric card or risk bar on /dashboard/compliance to filter records.",
      "Use the 7d / 30d / 90d expiration timeline to prioritize renewals.",
    ],
    routeHref: "/dashboard/compliance",
    routeLabel: "Open Compliance",
  },
  {
    slug: "managing-expiring-certifications",
    title: "Managing expiring certifications",
    category: "Compliance",
    description: "Prioritize overdue and upcoming certificate renewals before mobilization.",
    readTime: "2 min",
    updatedAt: "2026-12-31",
    keywords: ["expiring", "timeline", "renewal", "certifications"],
    body: [
      "The Certification Expiration Timeline highlights documents expiring within 7, 30, or 90 days alongside overdue items.",
    ],
    steps: [
      "Toggle 7d, 30d, or 90d in the timeline header.",
      "Click any expiring entry to mark it verified or log a document request.",
    ],
  },
  {
    slug: "requesting-documents",
    title: "Requesting documents",
    category: "Compliance",
    description: "Create local demonstration document requests for subcontractors.",
    readTime: "2 min",
    updatedAt: "2026-12-31",
    keywords: ["request", "documents", "deadline", "compliance"],
    body: [
      "Requests logged on the Compliance page stay inside the browser session and do not send external emails.",
    ],
    steps: [
      "Click Request Documents in the Compliance header or inside a record drawer.",
      "Choose document type, deadline, and reviewer, then submit.",
    ],
  },
  {
    slug: "uploading-and-verifying-documents",
    title: "Uploading files",
    category: "Documents",
    description: "Use the simulated upload workflow to add PDF or image metadata.",
    readTime: "2 min",
    updatedAt: "2026-12-31",
    keywords: ["upload", "pdf", "png", "documents"],
    body: [
      "Uploads stay in the local browser session only and are never sent to external storage.",
    ],
    steps: [
      "Open /dashboard/documents and click Upload Document.",
      "Select a local file or edit the sample filename, choose category and expiration date.",
      "Click Upload to append the record immediately.",
    ],
    routeHref: "/dashboard/documents",
    routeLabel: "Open Documents",
  },
  {
    slug: "reviewing-document-versions",
    title: "Reviewing document versions",
    category: "Documents",
    description: "Inspect version numbers, upload timestamps, and previous verification states.",
    readTime: "2 min",
    updatedAt: "2026-12-31",
    keywords: ["versions", "history", "documents"],
    body: [
      "Each document displays its synthetic version history inside the right column of the split-view inspector.",
    ],
    steps: [
      "Click any document row or grid card to open the preview modal.",
      "Scroll to Version history in the right metadata panel.",
    ],
  },
  {
    slug: "approving-and-rejecting-documents",
    title: "Approving and rejecting documents",
    category: "Documents",
    description: "Approve verified files or reject invalid submissions with a reason.",
    readTime: "2 min",
    updatedAt: "2026-12-31",
    keywords: ["approve", "reject", "reason", "documents"],
    body: [
      "Reviewers can zoom and rotate the preview sheet before approving or rejecting a document.",
    ],
    steps: [
      "Open the document preview modal.",
      "Click Approve or click Reject and enter a reason before confirming.",
    ],
  },
  {
    slug: "managing-preferences",
    title: "Managing preferences",
    category: "Settings",
    description: "Save profile, workspace, locale, and notification settings locally.",
    readTime: "2 min",
    updatedAt: "2026-12-31",
    keywords: ["preferences", "zustand", "notifications", "settings"],
    body: [
      "All non-sensitive preferences are stored locally via Zustand persist (siteops-settings-v1).",
    ],
    steps: [
      "Open /dashboard/settings and pick a section from the secondary navigation.",
      "Edit fields and click Save Changes.",
    ],
  },
  {
    slug: "configuring-matching-weights",
    title: "Configuring matching weights",
    category: "Settings",
    description: "Adjust scoring percentages and ensure they total 100%.",
    readTime: "2 min",
    updatedAt: "2026-12-31",
    keywords: ["weights", "settings", "matching", "preferences"],
    body: [
      "Marketplace Preferences enforces that the 5 matching weights total exactly 100% before saving.",
    ],
    steps: [
      "Go to /dashboard/settings → Marketplace Preferences.",
      "Adjust sliders until Total equals 100%, then click Save Weights.",
    ],
  },
  {
    slug: "changing-appearance",
    title: "Changing appearance",
    category: "Settings",
    description: "Select theme mode, table density, and default directory view.",
    readTime: "1 min",
    updatedAt: "2026-12-31",
    keywords: ["appearance", "theme", "density", "settings"],
    body: [
      "Choose Light, Dark, or System mode preferences along with Compact or Comfortable table density.",
    ],
    steps: [
      "Open /dashboard/settings → Appearance.",
      "Select a mode card and density option.",
    ],
  },
];

export const HELP_FAQS: FaqItem[] = [
  {
    question: "What is SiteOps?",
    answer:
      "SiteOps is a construction marketplace operations platform for discovering, onboarding, verifying, matching, and coordinating subcontractors across projects.",
  },
  {
    question: "How do I add a subcontractor?",
    answer:
      "Open /dashboard/subcontractors and click Add Subcontractor. Fill out the validated form and submit to add the record immediately to the directory.",
  },
  {
    question: "How are matching scores calculated?",
    answer:
      "Scores use a deterministic weighted formula (30% trade, 25% availability, 20% location, 15% compliance, 10% experience) after mandatory eligibility gates exclude ineligible firms.",
  },
  {
    question: "How do I assign workers to a project?",
    answer:
      "Open /dashboard/matching, select a project requirement and ranked candidate, then click Assign workers to project. The modal validates worker counts against availability and remaining need.",
  },
  {
    question: "What prevents a subcontractor from being approved?",
    answer:
      "In Onboarding, moving a card to Approved requires all 6 mandatory verification checklist items to be checked. Moving to Verification requires zero missing documents.",
  },
  {
    question: "How do I request missing documents?",
    answer:
      "Click Request Documents in /dashboard/compliance or inside a record's detail drawer to log a local demonstration document request.",
  },
  {
    question: "How can I change marketplace matching preferences?",
    answer:
      "Open /dashboard/settings → Marketplace Preferences to adjust the 5 scoring weights (must total 100%) and save locally.",
  },
  {
    question: "Is this demonstration connected to real customer data?",
    answer:
      "No. All projects, subcontractors, emails (.example.invalid), documents, messages, and logs are deterministic synthetic frontend datasets.",
  },
];

export const KEYBOARD_SHORTCUTS = [
  { keys: "/", mac: "/", action: "Focus global search in Subcontractors directory" },
  { keys: "Esc", mac: "Esc", action: "Close open drawers, modals, and dropdowns" },
  { keys: "↑ / ↓", mac: "↑ / ↓", action: "Navigate options inside FilterSelect menus & preview table" },
  { keys: "Enter", mac: "Return", action: "Select highlighted option or send message in Messages" },
  { keys: "Shift + Enter", mac: "Shift + Return", action: "Insert newline inside message composer" },
];

export const CHANGELOG_ITEMS = [
  {
    date: "2026-12-31",
    version: "v1.0",
    title: "Complete SiteOps Operations Suite",
    notes:
      "Shipped marketing homepage, interactive GSAP auth pages, collapsible sidebar shell, Overview dashboard, Analytics, 10k virtualized Subcontractors directory, 200-project manager + Gantt timeline, deterministic Matching Engine, @dnd-kit Onboarding Kanban, Compliance, Documents, Messages, 5k virtualized Activity Logs, Settings, and Help Center.",
  },
];

export const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: "TKT-104",
    subject: "Matching weight slider tooltip clarity",
    category: "UI feedback",
    createdAt: "2026-12-30",
    priority: "Standard",
    status: "Resolved",
    page: "/dashboard/settings",
  },
  {
    id: "TKT-108",
    subject: "Request keyboard shortcut legend inside directory",
    category: "Feature request",
    createdAt: "2026-12-31",
    priority: "Medium",
    status: "In review",
    page: "/dashboard/subcontractors",
  },
];
