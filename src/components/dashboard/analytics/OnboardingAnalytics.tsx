"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  ONBOARDING_STAGE_DATA,
  ONBOARDING_TREND,
} from "@/data/analytics-data";

export function OnboardingAnalytics() {
  return (
    <section
      aria-labelledby="onboarding-analytics-heading"
      className="an-item border border-site-rule bg-site-white p-5 flex flex-col justify-between h-full"
    >
      <div>
        <div className="border-b border-site-rule pb-4 mb-5">
          <h2 id="onboarding-analytics-heading" className="text-sm font-semibold text-site-ink">
            Onboarding efficiency
          </h2>
          <p className="text-xs text-site-ink-muted mt-0.5">
            Average stage duration, pending applicants and completion rates
          </p>
        </div>

        <div className="space-y-2.5 mb-6">
          {ONBOARDING_STAGE_DATA.map((row) => (
            <div
              key={row.id}
              className={`border px-3 py-2.5 flex items-center justify-between gap-3 text-xs ${
                row.bottleneck
                  ? "border-site-danger/30 bg-site-danger-soft/40"
                  : "border-site-rule bg-site-ivory/60"
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-site-ink truncate">
                    {row.stage}
                  </span>
                  {row.bottleneck && (
                    <span className="text-[10px] font-medium text-site-danger">
                      Bottleneck
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-site-ink-muted mt-0.5">
                  {row.pending} pending · {row.completionRate}% completion
                </p>
              </div>
              <span className="font-mono font-semibold text-site-ink shrink-0 tabular-nums">
                {row.avgDays}d
              </span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[11px] font-medium text-site-ink-muted mb-2">
          Average total onboarding time (days)
        </p>
        <div className="h-32 w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={ONBOARDING_TREND} margin={{ top: 4, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="2 2" vertical={false} stroke="rgba(23,28,25,0.08)" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: "#4b544e" }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: "#4b544e" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  borderColor: "rgba(23,28,25,0.16)",
                  borderRadius: "2px",
                  fontSize: "12px",
                }}
              />
              <Area
                type="monotone"
                dataKey="avgDays"
                name="Avg days"
                stroke="#254d3b"
                fill="rgba(134,167,142,0.28)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
