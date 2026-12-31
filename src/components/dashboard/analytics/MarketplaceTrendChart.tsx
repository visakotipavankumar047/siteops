"use client";

import { useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  TREND_DATA,
  type Granularity,
} from "@/data/analytics-data";

const SERIES = [
  { key: "requirements", label: "Requirements", color: "#4b544e" },
  { key: "applications", label: "Applications", color: "#b9cbbd" },
  { key: "matches", label: "Matches", color: "#86a78e" },
  { key: "assignments", label: "Assignments", color: "#254d3b" },
] as const;

type SeriesKey = (typeof SERIES)[number]["key"];

export function MarketplaceTrendChart() {
  const [granularity, setGranularity] = useState<Granularity>("weekly");
  const [visible, setVisible] = useState<Record<SeriesKey, boolean>>({
    requirements: true,
    applications: true,
    matches: true,
    assignments: true,
  });

  const data = TREND_DATA[granularity];

  const toggleSeries = (key: SeriesKey) => {
    setVisible((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      aria-labelledby="trend-heading"
      className="an-item border border-site-rule bg-site-white p-5 flex flex-col"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-site-rule pb-4 mb-5">
        <div>
          <h2 id="trend-heading" className="text-sm font-semibold text-site-ink">
            Marketplace performance
          </h2>
          <p className="text-xs text-site-ink-muted mt-0.5">
            Project requirements, applications, matches and confirmed assignments
          </p>
        </div>

        <div className="inline-flex border border-site-rule bg-site-ivory p-0.5 self-start">
          {(["daily", "weekly", "monthly"] as Granularity[]).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGranularity(g)}
              aria-pressed={granularity === g}
              className={`px-2.5 py-1 text-[11px] font-medium capitalize transition-colors cursor-pointer ${
                granularity === g
                  ? "bg-site-forest text-site-ivory"
                  : "text-site-ink-muted hover:text-site-ink"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive series toggles */}
      <div className="flex flex-wrap gap-2 mb-4">
        {SERIES.map((s) => {
          const active = visible[s.key];
          return (
            <button
              key={s.key}
              type="button"
              aria-pressed={active}
              onClick={() => toggleSeries(s.key)}
              className={`inline-flex items-center gap-2 border px-2.5 py-1 text-xs transition-colors cursor-pointer ${
                active
                  ? "border-site-rule bg-site-white text-site-ink font-medium"
                  : "border-site-rule bg-site-ivory text-site-ink-muted opacity-55"
              }`}
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0"
                style={{ backgroundColor: s.color }}
              />
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>

      <div className="h-72 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
            <CartesianGrid
              strokeDasharray="2 2"
              vertical={false}
              stroke="rgba(23,28,25,0.10)"
            />
            <XAxis
              dataKey="label"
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
              contentStyle={{
                backgroundColor: "#ffffff",
                borderColor: "rgba(23,28,25,0.16)",
                borderRadius: "2px",
                fontSize: "12px",
                color: "#171c19",
              }}
            />
            {SERIES.map(
              (s) =>
                visible[s.key] && (
                  <Line
                    key={s.key}
                    type="monotone"
                    dataKey={s.key}
                    name={s.label}
                    stroke={s.color}
                    strokeWidth={2}
                    dot={{ r: 3, fill: s.color }}
                    activeDot={{ r: 5 }}
                  />
                )
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
