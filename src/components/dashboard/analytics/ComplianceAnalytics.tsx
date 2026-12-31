"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
import { COMPLIANCE_EXPIRATION_TIMELINE } from "@/data/analytics-data";

interface ComplianceSummary {
  verified: number;
  pending: number;
  expired: number;
  expiring30d: number;
  byTrade: Array<{ label: string; rate: number }>;
}

interface ComplianceAnalyticsProps {
  summary: ComplianceSummary;
}

const BUCKET_COLORS = {
  expired: "#8c3b2b",
  urgent: "#b4654a",
  upcoming: "#86a78e",
  valid: "#254d3b",
};

export function ComplianceAnalytics({ summary }: ComplianceAnalyticsProps) {
  return (
    <section
      aria-labelledby="compliance-analytics-heading"
      className="an-item border border-site-rule bg-site-white p-5 flex flex-col justify-between h-full"
    >
      <div>
        <div className="border-b border-site-rule pb-4 mb-5 flex items-start justify-between gap-3">
          <div>
            <h2 id="compliance-analytics-heading" className="text-sm font-semibold text-site-ink">
              Compliance analytics
            </h2>
            <p className="text-xs text-site-ink-muted mt-0.5">
              Certification status and 60-day expiration timeline
            </p>
          </div>
          <Link
            href="/dashboard/compliance"
            className="inline-flex items-center gap-1 text-xs font-medium text-site-forest hover:text-site-forest-deep shrink-0"
          >
            <span>Manage</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
          {[
            { label: "Verified", value: summary.verified, cls: "text-site-forest" },
            { label: "Pending", value: summary.pending, cls: "text-site-ink" },
            { label: "Expiring 30d", value: summary.expiring30d, cls: "text-site-ink" },
            { label: "Expired", value: summary.expired, cls: "text-site-danger" },
          ].map((stat) => (
            <div key={stat.label} className="border border-site-rule bg-site-ivory p-2.5">
              <p className="text-[10px] text-site-ink-muted">{stat.label}</p>
              <p className={`text-lg font-medium tabular-nums mt-0.5 ${stat.cls}`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="h-36 w-full min-w-0 mb-5">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={COMPLIANCE_EXPIRATION_TIMELINE}
              margin={{ top: 4, right: 6, left: -24, bottom: 0 }}
            >
              <XAxis dataKey="window" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: "#4b544e" }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: "#4b544e" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  borderColor: "rgba(23,28,25,0.16)",
                  borderRadius: "2px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="count" name="Documents" radius={[1, 1, 0, 0]}>
                {COMPLIANCE_EXPIRATION_TIMELINE.map((bucket) => (
                  <Cell key={bucket.window} fill={BUCKET_COLORS[bucket.status]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="space-y-2 border-t border-site-rule pt-4">
        <p className="text-[11px] font-medium text-site-ink-muted mb-1">
          Compliance rate by trade
        </p>
        {summary.byTrade.slice(0, 4).map((item) => (
          <div key={item.label} className="flex items-center gap-3 text-xs">
            <span className="w-20 text-site-ink truncate">{item.label}</span>
            <div className="h-1.5 flex-1 bg-site-ivory-warm border border-site-rule">
              <div
                className="h-full bg-site-forest"
                style={{ width: `${item.rate}%` }}
              />
            </div>
            <span className="font-mono text-[11px] text-site-ink-muted w-9 text-right">
              {item.rate}%
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
