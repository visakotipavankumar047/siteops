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
import type { TradeCategory } from "@/data/analytics-data";

export interface AggregatedTradeRow {
  trade: TradeCategory;
  available: number;
  required: number;
  gap: number;
}

interface WorkforceDemandChartProps {
  data: AggregatedTradeRow[];
  selectedTrade: "All" | TradeCategory;
  onSelectTrade: (trade: "All" | TradeCategory) => void;
}

export function WorkforceDemandChart({
  data,
  selectedTrade,
  onSelectTrade,
}: WorkforceDemandChartProps) {
  const shortages = data.filter((r) => r.gap < 0);

  return (
    <section
      aria-labelledby="demand-heading"
      className="an-item border border-site-rule bg-site-white p-5 flex flex-col h-full"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-site-rule pb-4 mb-4">
        <div>
          <h2 id="demand-heading" className="text-sm font-semibold text-site-ink">
            Workforce supply &amp; demand
          </h2>
          <p className="text-xs text-site-ink-muted mt-0.5">
            Available vs required workers by trade category
          </p>
        </div>
        {shortages.length > 0 && (
          <span className="text-[11px] font-medium bg-site-danger-soft text-site-danger px-2 py-0.5">
            {shortages.length} trade shortages
          </span>
        )}
      </div>

      {/* Quick trade filter buttons */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        <button
          type="button"
          onClick={() => onSelectTrade("All")}
          className={`px-2 py-1 text-[11px] font-medium border cursor-pointer ${
            selectedTrade === "All"
              ? "bg-site-forest text-site-ivory border-site-forest"
              : "bg-site-ivory text-site-ink-muted border-site-rule hover:text-site-ink"
          }`}
        >
          All
        </button>
        {data.map((row) => (
          <button
            key={row.trade}
            type="button"
            onClick={() => onSelectTrade(row.trade)}
            className={`px-2 py-1 text-[11px] font-medium border cursor-pointer ${
              selectedTrade === row.trade
                ? "bg-site-forest text-site-ivory border-site-forest"
                : row.gap < 0
                  ? "bg-site-danger-soft/60 text-site-danger border-site-danger/25"
                  : "bg-site-ivory text-site-ink-muted border-site-rule hover:text-site-ink"
            }`}
          >
            {row.trade}
          </button>
        ))}
      </div>

      <div className="h-68 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 0, right: 16, left: 10, bottom: 0 }}
            barGap={2}
          >
            <CartesianGrid
              strokeDasharray="2 2"
              horizontal={false}
              stroke="rgba(23,28,25,0.10)"
            />
            <XAxis
              type="number"
              tickLine={false}
              axisLine={{ stroke: "rgba(23,28,25,0.14)" }}
              tick={{ fill: "#4b544e", fontSize: 11 }}
            />
            <YAxis
              type="category"
              dataKey="trade"
              width={78}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#171c19", fontSize: 11 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                borderColor: "rgba(23,28,25,0.16)",
                borderRadius: "2px",
                fontSize: "12px",
              }}
            />
            <Legend wrapperStyle={{ fontSize: "12px" }} iconType="square" iconSize={8} />
            <Bar dataKey="available" name="Available" fill="#86a78e" radius={[0, 1, 1, 0]} />
            <Bar dataKey="required" name="Required" fill="#254d3b" radius={[0, 1, 1, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
