import type { Metadata } from "next";
import { SettingsWorkspace } from "@/components/dashboard/settings/SettingsWorkspace";

export const metadata: Metadata = {
  title: "Settings — SiteOps",
  description: "Manage workspace configuration, matching preferences and account settings.",
};

export default function SettingsPage() {
  return <SettingsWorkspace />;
}
