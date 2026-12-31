import type { Metadata } from "next";
import { AnalyticsDashboard } from "@/components/dashboard/analytics/AnalyticsDashboard";

export const metadata: Metadata = {
  title: "Analytics — SiteOps",
  description: "Marketplace operations analytics and workforce intelligence.",
};

export default function AnalyticsPage() {
  return <AnalyticsDashboard />;
}
