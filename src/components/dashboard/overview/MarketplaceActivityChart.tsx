"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import type { ActivitySeriesPoint, DateRangeKey } from "@/data/dashboard-overview";

interface MarketplaceActivityChartProps {
  data: ActivitySeriesPoint[];
  dateRange: DateRangeKey;
}

const RANGE_LABELS: Record<DateRangeKey, string> = {
  "7d": "Last 7 days",
  "30d": "Last 30 days",
  "90d": "Last 90 days",
};

export function MarketplaceActivityChart({
  data,
  dateRange,
}: MarketplaceActivityChartProps) {
  return (
    <section
      aria-labelledby="activity-chart-heading"
      className="ov-item border border-site-rule bg-site-white p-5 flex flex-col h-full"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-site-rule pb-4 mb-5">
        <div>
          <h2 id="activity-chart-heading" className="text-sm font-semibold text-site-ink">
            Marketplace activity
          </h2>
          <p className="text-xs text-site-ink-muted mt-0.5">
            Applications, completed verifications and confirmed matches ·{" "}
            {RANGE_LABELS[dateRange]}
          </p>
        </div>
        <span className="font-mono text-[11px] text-site-ink-muted">
          Synthetic demo data
        </span>
      </div>

      <div className="h-72 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
            barGap={3}
          >
            <CartesianGrid
              strokeDasharray="2 2"
              vertical={false}
              stroke="rgba(23,28,25,0.10)"
            />
            <XAxis
              dataKey="period"
              tickLine={false}
              axisLine={{ stroke: "rgba(23,28,25,0.14)" }}
              tick={{ fill: "#4b544e", fontSize: 11 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#4b544e", fontSize: 11 }}
            />
            <Tooltip
              cursor={{ fill: "rgba(134,167,142,0.12)" }}
              contentStyle={{
                backgroundColor: "#ffffff",
                borderColor: "rgba(23,28,25,0.16)",
                borderRadius: "2px",
                fontSize: "12px",
                color: "#171c19",
                boxShadow: "0 8px 20px rgba(23,28,25,0.08)",
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }}
              iconType="square"
              iconSize={8}
            />
            <Bar
              dataKey="applications"
              name="Applications"
              fill="#b9cbbd"
              radius={[1, 1, 0, 0]}
            />
            <Bar
              dataKey="verifications"
              name="Verifications"
              fill="#86a78e"
              radius={[1, 1, 0, 0]}
            />
            <Bar
              dataKey="matches"
              name="Matches"
              fill="#254d3b"
              radius={[1, 1, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
