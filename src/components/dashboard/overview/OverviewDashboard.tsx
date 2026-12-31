"use client";

import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  ACTIVITY_BY_RANGE,
  ACTIVE_PROJECTS,
  KPI_METRICS_BY_RANGE,
  MATCHING_PIPELINE,
  ONBOARDING_STAGES,
  PRIORITY_ITEMS,
  RECENT_ACTIVITY,
  TRADE_AVAILABILITY,
  type DateRangeKey,
} from "@/data/dashboard-overview";
import { DashboardHeader } from "./DashboardHeader";
import { KpiGrid } from "./KpiGrid";
import { OperationalPriorities } from "./OperationalPriorities";
import { ActiveProjectsTable } from "./ActiveProjectsTable";
import { MatchingOverview } from "./MatchingOverview";
import { TradeAvailability } from "./TradeAvailability";
import { OnboardingPipeline } from "./OnboardingPipeline";
import { RecentActivityFeed } from "./RecentActivityFeed";
import {
  QuickActionDialog,
  type QuickActionMode,
} from "./QuickActionDialog";

gsap.registerPlugin(useGSAP);

const MarketplaceActivityChart = dynamic(
  () =>
    import("./MarketplaceActivityChart").then(
      (mod) => mod.MarketplaceActivityChart
    ),
  {
    ssr: false,
    loading: () => (
      <div
        aria-label="Loading marketplace activity chart"
        className="border border-site-rule bg-site-white p-5 h-full min-h-96 flex flex-col justify-between"
      >
        <div className="space-y-2 border-b border-site-rule pb-4">
          <div className="h-4 w-40 bg-site-ivory-warm animate-pulse" />
          <div className="h-3 w-64 bg-site-ivory-warm animate-pulse" />
        </div>
        <div className="h-64 w-full bg-site-ivory animate-pulse mt-5" />
      </div>
    ),
  }
);

export function OverviewDashboard() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [dateRange, setDateRange] = useState<DateRangeKey>("30d");
  const [quickAction, setQuickAction] = useState<QuickActionMode>(null);

  const metrics = useMemo(() => KPI_METRICS_BY_RANGE[dateRange], [dateRange]);
  const activityData = useMemo(() => ACTIVITY_BY_RANGE[dateRange], [dateRange]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".ov-item", {
          y: 12,
          opacity: 0,
          duration: 0.45,
          stagger: 0.04,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="p-5 sm:p-6 lg:p-8 max-w-360 mx-auto space-y-6">
      <DashboardHeader
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
        onOpenCreateProject={() => setQuickAction("project")}
        onOpenAddSubcontractor={() => setQuickAction("subcontractor")}
      />

      <KpiGrid metrics={metrics} />

      {/* Activity Chart + Operational Priorities */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <div className="xl:col-span-7 min-w-0">
          <MarketplaceActivityChart data={activityData} dateRange={dateRange} />
        </div>
        <div className="xl:col-span-5 min-w-0">
          <OperationalPriorities items={PRIORITY_ITEMS} />
        </div>
      </div>

      {/* Active Projects Table */}
      <ActiveProjectsTable projects={ACTIVE_PROJECTS} />

      {/* Matching Overview + Trade Availability */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-5 min-w-0">
          <MatchingOverview stages={MATCHING_PIPELINE} />
        </div>
        <div className="lg:col-span-7 min-w-0">
          <TradeAvailability trades={TRADE_AVAILABILITY} />
        </div>
      </div>

      {/* Onboarding Pipeline */}
      <OnboardingPipeline stages={ONBOARDING_STAGES} />

      {/* Recent Activity Feed */}
      <RecentActivityFeed items={RECENT_ACTIVITY} />

      <QuickActionDialog
        mode={quickAction}
        onClose={() => setQuickAction(null)}
      />
    </div>
  );
}
