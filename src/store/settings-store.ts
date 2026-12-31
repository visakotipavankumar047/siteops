import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface MatchingWeights {
  trade: number;
  availability: number;
  location: number;
  compliance: number;
  experience: number;
}

export interface SettingsState {
  profile: {
    name: string;
    email: string;
    phone: string;
    title: string;
    department: string;
    timezone: string;
  };
  workspace: {
    name: string;
    id: string;
    description: string;
    website: string;
    office: string;
    region: string;
  };
  matching: {
    defaultRadiusKm: number;
    minRating: number;
    minWorkers: number;
    verifiedOnly: boolean;
    requireValidCert: boolean;
    weights: MatchingWeights;
  };
  appearance: {
    theme: "light" | "dark" | "system";
    sidebarDensity: "compact" | "comfortable";
    tableDensity: "compact" | "comfortable";
    defaultView: "table" | "grid";
    reducedMotion: boolean;
  };
  locale: {
    language: "English" | "German";
    timezone: string;
    dateFormat: "YYYY-MM-DD" | "DD.MM.YYYY";
    currency: "EUR" | "USD";
    weekStart: "Monday" | "Sunday";
  };
  notifications: Record<string, { inApp: boolean; email: boolean }>;
  updateProfile: (patch: Partial<SettingsState["profile"]>) => void;
  updateWorkspace: (patch: Partial<SettingsState["workspace"]>) => void;
  updateMatching: (patch: Partial<SettingsState["matching"]>) => void;
  updateAppearance: (patch: Partial<SettingsState["appearance"]>) => void;
  updateLocale: (patch: Partial<SettingsState["locale"]>) => void;
  toggleNotification: (key: string, channel: "inApp" | "email") => void;
  resetAll: () => void;
}

export const DEFAULT_WEIGHTS: MatchingWeights = {
  trade: 30,
  availability: 25,
  location: 20,
  compliance: 15,
  experience: 10,
};

const DEFAULT_NOTIFICATIONS: SettingsState["notifications"] = {
  "New subcontractor applications": { inApp: true, email: true },
  "Project assignment updates": { inApp: true, email: false },
  "Expiring certifications": { inApp: true, email: true },
  "Document review requests": { inApp: true, email: true },
  "Onboarding approvals": { inApp: true, email: false },
  "Marketplace matches": { inApp: true, email: false },
  "New messages": { inApp: true, email: true },
};

const INITIAL_DATA = {
  profile: {
    name: "Elena Hartman",
    email: "elena@siteops-demo.com",
    phone: "+49 89 4120 9800",
    title: "Marketplace Ops Lead",
    department: "Operations",
    timezone: "Europe/Berlin",
  },
  workspace: {
    name: "Hartman Construction Group",
    id: "ws-dach-01",
    description:
      "Commercial and civic construction operations managing verified subcontractors across Germany.",
    website: "https://hartman-demo.example.invalid",
    office: "Munich, Bavaria",
    region: "DACH",
  },
  matching: {
    defaultRadiusKm: 400,
    minRating: 3.8,
    minWorkers: 2,
    verifiedOnly: true,
    requireValidCert: true,
    weights: DEFAULT_WEIGHTS,
  },
  appearance: {
    theme: "light" as const,
    sidebarDensity: "compact" as const,
    tableDensity: "compact" as const,
    defaultView: "table" as const,
    reducedMotion: false,
  },
  locale: {
    language: "English" as const,
    timezone: "Europe/Berlin",
    dateFormat: "YYYY-MM-DD" as const,
    currency: "EUR" as const,
    weekStart: "Monday" as const,
  },
  notifications: DEFAULT_NOTIFICATIONS,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...INITIAL_DATA,
      updateProfile: (patch) =>
        set((s) => ({ profile: { ...s.profile, ...patch } })),
      updateWorkspace: (patch) =>
        set((s) => ({ workspace: { ...s.workspace, ...patch } })),
      updateMatching: (patch) =>
        set((s) => ({ matching: { ...s.matching, ...patch } })),
      updateAppearance: (patch) =>
        set((s) => ({ appearance: { ...s.appearance, ...patch } })),
      updateLocale: (patch) =>
        set((s) => ({ locale: { ...s.locale, ...patch } })),
      toggleNotification: (key, channel) =>
        set((s) => ({
          notifications: {
            ...s.notifications,
            [key]: {
              ...s.notifications[key],
              [channel]: !s.notifications[key]?.[channel],
            },
          },
        })),
      resetAll: () => set(INITIAL_DATA),
    }),
    {
      name: "siteops-settings-v1",
    }
  )
);
