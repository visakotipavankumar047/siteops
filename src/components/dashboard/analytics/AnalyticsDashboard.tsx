"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  ANALYTICS_PROJECTS,
  COMPLIANCE_EXPIRATION_TIMELINE,
  GERMAN_CITIES,
  ONBOARDING_STAGE_DATA,
  TRADE_CATEGORIES,
  TRADE_SUPPLY_RECORDS,
  exportProjectsToCsv,
} from "@/data/analytics-data";
import {
  AnalyticsFilters,
  type AnalyticsFilterState,
} from "./AnalyticsFilters";
import { MetricCard } from "./MetricCard";
import { MarketplaceTrendChart } from "./MarketplaceTrendChart";
import { MatchingFunnel } from "./MatchingFunnel";
import {
  WorkforceDemandChart,
  type AggregatedTradeRow,
} from "./WorkforceDemandChart";
import {
  RegionalPerformance,
  type RegionalRow,
} from "./RegionalPerformance";
import { OnboardingAnalytics } from "./OnboardingAnalytics";
import { ComplianceAnalytics } from "./ComplianceAnalytics";
import { ProjectPerformanceTable } from "./ProjectPerformanceTable";
import {
  OperationalInsights,
  type DerivedInsight,
} from "./OperationalInsights";

gsap.registerPlugin(useGSAP);

const DEFAULT_FILTERS: AnalyticsFilterState = {
  range: "30d",
  comparePrevious: true,
  projectId: "All",
  trade: "All",
  city: "All",
};

export function AnalyticsDashboard() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [filters, setFilters] = useState<AnalyticsFilterState>(DEFAULT_FILTERS);

  // Filtered projects driving KPIs, funnel, table & insights
  const filteredProjects = useMemo(() => {
    return ANALYTICS_PROJECTS.filter((p) => {
      const inRange = p.rangeBucket.includes(filters.range);
      const matchProj =
        filters.projectId === "All" || p.id === filters.projectId;
      const matchTrade =
        filters.trade === "All" || p.trades.includes(filters.trade);
      const matchCity = filters.city === "All" || p.location === filters.city;
      return inRange && matchProj && matchTrade && matchCity;
    });
  }, [filters]);

  // Derived 6 KPIs calculated directly from filteredProjects
  const kpis = useMemo(() => {
    const count = filteredProjects.length || 1;
    const totalMatches = filteredProjects.reduce((s, p) => s + p.matches, 0);
    const totalApplications = filteredProjects.reduce(
      (s, p) => s + p.applications,
      0
    );
    const totalRequired = filteredProjects.reduce(
      (s, p) => s + p.requiredWorkers,
      0
    );
    const totalAssigned = filteredProjects.reduce(
      (s, p) => s + p.assignedWorkers,
      0
    );
    const matchRate =
      totalApplications > 0
        ? Math.round((totalMatches / totalApplications) * 100)
        : 0;
    const avgOnboarding =
      filteredProjects.reduce((s, p) => s + p.onboardingDays, 0) / count;
    const fulfillment =
      totalRequired > 0 ? Math.round((totalAssigned / totalRequired) * 100) : 0;
    const complianceRate = Math.round(
      filteredProjects.reduce((s, p) => s + p.complianceRate, 0) / count
    );

    const supplyFiltered = TRADE_SUPPLY_RECORDS.filter((r) => {
      const matchTrade = filters.trade === "All" || r.trade === filters.trade;
      const matchCity = filters.city === "All" || r.city === filters.city;
      return matchTrade && matchCity;
    });
    const availSum = supplyFiltered.reduce((s, r) => s + r.available, 0);
    const reqSum = supplyFiltered.reduce((s, r) => s + r.required, 0);
    const utilization =
      availSum > 0 ? Math.min(100, Math.round((reqSum / availSum) * 100)) : 0;

    return {
      totalMatches,
      matchRate,
      avgOnboarding: avgOnboarding.toFixed(1),
      utilization,
      fulfillment,
      complianceRate,
    };
  }, [filteredProjects, filters.city, filters.trade]);

  // Funnel derived from filteredProjects
  const funnelStages = useMemo(() => {
    const requirements = filteredProjects.reduce(
      (s, p) => s + p.requiredWorkers,
      0
    );
    const eligible = filteredProjects.reduce((s, p) => s + p.eligible, 0);
    const shortlisted = filteredProjects.reduce((s, p) => s + p.shortlisted, 0);
    const assignments = filteredProjects.reduce((s, p) => s + p.matches, 0);
    return [
      {
        id: "requirements",
        label: "Project Requirements",
        count: requirements,
        note: `${filteredProjects.length} active projects in current filter.`,
      },
      {
        id: "eligible",
        label: "Eligible Subcontractors",
        count: eligible,
        note: "Verified trade profiles matching regional criteria.",
      },
      {
        id: "shortlisted",
        label: "Shortlisted Candidates",
        count: shortlisted,
        note: "Reviewed by operations for schedule compatibility.",
      },
      {
        id: "assignments",
        label: "Confirmed Assignments",
        count: assignments,
        note: "Signed off for mobilization on site.",
      },
    ];
  }, [filteredProjects]);

  // Trade supply vs demand
  const tradeDemandData = useMemo<AggregatedTradeRow[]>(() => {
    return TRADE_CATEGORIES.map((trade) => {
      const records = TRADE_SUPPLY_RECORDS.filter(
        (r) =>
          r.trade === trade &&
          (filters.city === "All" || r.city === filters.city)
      );
      const available = records.reduce((s, r) => s + r.available, 0);
      const required = records.reduce((s, r) => s + r.required, 0);
      return { trade, available, required, gap: available - required };
    });
  }, [filters.city]);

  // Regional summary
  const regionalData = useMemo<RegionalRow[]>(() => {
    return GERMAN_CITIES.map((city) => {
      const cityProjects = ANALYTICS_PROJECTS.filter((p) => p.location === city);
      const citySupply = TRADE_SUPPLY_RECORDS.filter(
        (r) =>
          r.city === city &&
          (filters.trade === "All" || r.trade === filters.trade)
      );
      const available = citySupply.reduce((s, r) => s + r.available, 0);
      const required = citySupply.reduce((s, r) => s + r.required, 0);
      const pReq = cityProjects.reduce((s, p) => s + p.requiredWorkers, 0);
      const pAss = cityProjects.reduce((s, p) => s + p.assignedWorkers, 0);
      const pApps = cityProjects.reduce((s, p) => s + p.applications, 0);
      const pMatches = cityProjects.reduce((s, p) => s + p.matches, 0);
      return {
        city,
        activeProjects: cityProjects.length,
        available,
        required,
        fulfillmentPct: pReq > 0 ? Math.round((pAss / pReq) * 100) : 0,
        matchSuccessPct: pApps > 0 ? Math.round((pMatches / pApps) * 100) : 0,
      };
    }).sort((a, b) => b.fulfillmentPct - a.fulfillmentPct);
  }, [filters.trade]);

  // Compliance summary
  const complianceSummary = useMemo(() => {
    const byTrade = TRADE_CATEGORIES.map((trade) => {
      const recs = TRADE_SUPPLY_RECORDS.filter((r) => r.trade === trade);
      const avg = Math.round(
        recs.reduce((s, r) => s + r.complianceRate, 0) / Math.max(recs.length, 1)
      );
      return { label: trade, rate: avg };
    }).sort((a, b) => a.rate - b.rate);

    const expired =
      COMPLIANCE_EXPIRATION_TIMELINE.find((b) => b.status === "expired")
        ?.count ?? 0;
    const expiring30d = COMPLIANCE_EXPIRATION_TIMELINE.filter(
      (b) => b.status === "urgent" || b.window === "15–30 days"
    ).reduce((s, b) => s + b.count, 0);

    return {
      verified: 186,
      pending: 12,
      expired,
      expiring30d,
      byTrade,
    };
  }, []);

  // Deterministic operational insights
  const insights = useMemo<DerivedInsight[]>(() => {
    const worstTrade = [...tradeDemandData].sort((a, b) => a.gap - b.gap)[0];
    const bottleneckStage =
      ONBOARDING_STAGE_DATA.find((s) => s.bottleneck) ??
      ONBOARDING_STAGE_DATA[0];
    const lowestRegion = [...regionalData].sort(
      (a, b) => a.fulfillmentPct - b.fulfillmentPct
    )[0];

    return [
      {
        id: "ins-trade",
        metric: `${worstTrade.gap} workers`,
        title: `${worstTrade.trade} demand exceeds capacity`,
        detail: `${worstTrade.required} required against ${worstTrade.available} available specialists in the current view.`,
        actionLabel: "Open matching",
        href: "/dashboard/matching",
        tone: worstTrade.gap < 0 ? "warning" : "info",
      },
      {
        id: "ins-onboarding",
        metric: `${bottleneckStage.avgDays} days avg`,
        title: `${bottleneckStage.stage} is the longest stage`,
        detail: `${bottleneckStage.pending} applicants currently waiting at ${bottleneckStage.completionRate}% completion rate.`,
        actionLabel: "Review onboarding",
        href: "/dashboard/onboarding",
        tone: "warning",
      },
      {
        id: "ins-compliance",
        metric: `${complianceSummary.expiring30d} expiring`,
        title: "Certifications due within 30 days",
        detail: `${complianceSummary.expired} records have already expired and require renewal before mobilization.`,
        actionLabel: "Open compliance",
        href: "/dashboard/compliance",
        tone: "warning",
      },
      {
        id: "ins-region",
        metric: `${lowestRegion.fulfillmentPct}% fulfillment`,
        title: `${lowestRegion.city} trails regional fulfillment`,
        detail: `${lowestRegion.activeProjects} active projects with ${lowestRegion.matchSuccessPct}% match success rate.`,
        actionLabel: "View projects",
        href: "/dashboard/projects",
        tone: "info",
      },
    ];
  }, [complianceSummary, regionalData, tradeDemandData]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".an-item", {
          y: 12,
          opacity: 0,
          duration: 0.45,
          stagger: 0.035,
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
      <AnalyticsFilters
        filters={filters}
        projects={ANALYTICS_PROJECTS}
        onChange={setFilters}
        onReset={() => setFilters(DEFAULT_FILTERS)}
        onExport={() => exportProjectsToCsv(filteredProjects)}
      />

      {/* Section 02 — Six Key Business Metrics */}
      <section aria-label="Key business metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6 gap-3">
        <MetricCard
          label="Total marketplace matches"
          value={String(kpis.totalMatches)}
          delta="+11% vs prior period"
          explanation="Confirmed matches in filtered projects"
          sparkline={[42, 48, 45, 56, 61, 68, kpis.totalMatches]}
          showComparison={filters.comparePrevious}
        />
        <MetricCard
          label="Successful match rate"
          value={`${kpis.matchRate}%`}
          delta="+3.2 pts vs prior"
          explanation="Matches divided by applications"
          sparkline={[24, 26, 25, 29, 30, 31, kpis.matchRate]}
          showComparison={filters.comparePrevious}
        />
        <MetricCard
          label="Avg onboarding duration"
          value={`${kpis.avgOnboarding}d`}
          delta="-0.6d faster"
          explanation="Mean days from intake to approval"
          sparkline={[6.4, 6.1, 5.8, 5.5, 5.2, 5.0, Number(kpis.avgOnboarding)]}
          showComparison={filters.comparePrevious}
        />
        <MetricCard
          label="Subcontractor utilization"
          value={`${kpis.utilization}%`}
          delta="+4% demand pressure"
          deltaPositive={kpis.utilization < 95}
          explanation="Required vs available capacity"
          sparkline={[74, 79, 82, 85, 88, 90, kpis.utilization]}
          showComparison={filters.comparePrevious}
        />
        <MetricCard
          label="Workforce fulfillment"
          value={`${kpis.fulfillment}%`}
          delta="+2.8 pts vs prior"
          explanation="Assigned vs required workers"
          sparkline={[76, 77, 79, 80, 81, 82, kpis.fulfillment]}
          showComparison={filters.comparePrevious}
        />
        <MetricCard
          label="Compliance rate"
          value={`${kpis.complianceRate}%`}
          delta="Steady above 90%"
          explanation="Mean valid certificate coverage"
          sparkline={[89, 90, 91, 90, 92, 92, kpis.complianceRate]}
          showComparison={filters.comparePrevious}
        />
      </section>

      {/* Section 03 & 04 — Trend + Funnel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <div className="xl:col-span-8 min-w-0">
          <MarketplaceTrendChart />
        </div>
        <div className="xl:col-span-4 min-w-0">
          <MatchingFunnel stages={funnelStages} />
        </div>
      </div>

      {/* Section 05 & 06 — Workforce Demand + Regional Performance */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <div className="xl:col-span-7 min-w-0">
          <WorkforceDemandChart
            data={tradeDemandData}
            selectedTrade={filters.trade}
            onSelectTrade={(trade) => setFilters((prev) => ({ ...prev, trade }))}
          />
        </div>
        <div className="xl:col-span-5 min-w-0">
          <RegionalPerformance
            regions={regionalData}
            selectedCity={filters.city}
            onSelectCity={(city) => setFilters((prev) => ({ ...prev, city }))}
          />
        </div>
      </div>

      {/* Section 07 & 08 — Onboarding + Compliance */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-6 min-w-0">
          <OnboardingAnalytics />
        </div>
        <div className="lg:col-span-6 min-w-0">
          <ComplianceAnalytics summary={complianceSummary} />
        </div>
      </div>

      {/* Section 09 — Project Performance Table */}
      <ProjectPerformanceTable projects={filteredProjects} />

      {/* Section 10 — Operational Insights */}
      <OperationalInsights insights={insights} />
    </div>
  );
}
