import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  BarChart3,
  Users,
  FolderKanban,
  GitCompareArrows,
  UserPlus,
  ShieldCheck,
  FileText,
  MessageSquare,
  Activity,
  Settings,
  HelpCircle,
} from "lucide-react";

export interface NavChildItem {
  label: string;
  href: string;
}

export interface NavItemConfig {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
  children?: NavChildItem[];
}

export interface NavGroupConfig {
  id: string;
  label: string;
  items: NavItemConfig[];
}

export interface WorkspaceOption {
  id: string;
  name: string;
  organization: string;
  region: string;
}

export const WORKSPACES: WorkspaceOption[] = [
  {
    id: "ws-dach",
    name: "DACH Commercial",
    organization: "SiteOps Operations",
    region: "Vienna · Munich",
  },
  {
    id: "ws-nordics",
    name: "Nordic Timber Portfolio",
    organization: "SiteOps Operations",
    region: "Copenhagen · Oslo",
  },
  {
    id: "ws-civic",
    name: "Civic Retrofits",
    organization: "Hartman Group",
    region: "Zurich · Basel",
  },
];

export const DEMO_USER = {
  name: "Elena Hartman",
  role: "Marketplace Ops Lead",
  email: "elena@siteops-demo.com",
  initials: "EH",
};

export const NAV_GROUPS: NavGroupConfig[] = [
  {
    id: "overview",
    label: "Overview",
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        id: "analytics",
        label: "Analytics",
        href: "/dashboard/analytics",
        icon: BarChart3,
      },
    ],
  },
  {
    id: "marketplace",
    label: "Marketplace",
    items: [
      {
        id: "subcontractors",
        label: "Subcontractors",
        href: "/dashboard/subcontractors",
        icon: Users,
        children: [
          { label: "All subcontractors", href: "/dashboard/subcontractors" },
          { label: "Verified roster", href: "/dashboard/subcontractors?status=verified" },
        ],
      },
      {
        id: "projects",
        label: "Projects",
        href: "/dashboard/projects",
        icon: FolderKanban,
        children: [
          { label: "Active builds", href: "/dashboard/projects" },
          { label: "Mobilization queue", href: "/dashboard/projects?view=queue" },
        ],
      },
      {
        id: "matching",
        label: "Matching",
        href: "/dashboard/matching",
        icon: GitCompareArrows,
      },
      {
        id: "onboarding",
        label: "Onboarding",
        href: "/dashboard/onboarding",
        icon: UserPlus,
        badge: 4,
      },
    ],
  },
  {
    id: "operations",
    label: "Operations",
    items: [
      {
        id: "compliance",
        label: "Compliance",
        href: "/dashboard/compliance",
        icon: ShieldCheck,
        badge: 2,
      },
      {
        id: "documents",
        label: "Documents",
        href: "/dashboard/documents",
        icon: FileText,
      },
      {
        id: "messages",
        label: "Messages",
        href: "/dashboard/messages",
        icon: MessageSquare,
        badge: 3,
      },
      {
        id: "activity",
        label: "Activity Logs",
        href: "/dashboard/activity",
        icon: Activity,
      },
    ],
  },
  {
    id: "preferences",
    label: "Preferences",
    items: [
      {
        id: "settings",
        label: "Settings",
        href: "/dashboard/settings",
        icon: Settings,
      },
      {
        id: "help",
        label: "Help & Support",
        href: "/dashboard/help",
        icon: HelpCircle,
      },
    ],
  },
];
