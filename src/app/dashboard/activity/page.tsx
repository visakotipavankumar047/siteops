import type { Metadata } from "next";
import { ActivityWorkspace } from "@/components/dashboard/activity/ActivityWorkspace";

export const metadata: Metadata = {
  title: "Activity Logs — SiteOps",
  description: "Operational event logs and change traceability.",
};

export default function ActivityPage() {
  return <ActivityWorkspace />;
}
