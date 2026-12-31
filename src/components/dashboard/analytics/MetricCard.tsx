"use client";

import { ResponsiveContainer, LineChart, Line } from "recharts";

interface MetricCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaPositive?: boolean;
  explanation: string;
  sparkline: number[];
  showComparison: boolean;
}

export function MetricCard({
  label,
  value,
  delta,
  deltaPositive = true,
  explanation,
  sparkline,
  showComparison,
}: MetricCardProps) {
  const chartData = sparkline.map((v, i) => ({ i, v }));

  return (
    <article className="an-item border border-site-rule bg-site-white p-4 flex flex-col justify-between min-w-0">
      <div>
        <p className="text-xs font-medium text-site-ink-muted truncate">{label}</p>
        <div className="mt-2.5 flex items-end justify-between gap-3">
          <p className="text-2xl font-medium tracking-[-0.03em] text-site-ink tabular-nums">
            {value}
          </p>
          <div className="h-8 w-20 shrink-0" aria-hidden="true">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <Line
                  type="monotone"
                  dataKey="v"
                  stroke="#254d3b"
                  strokeWidth={1.6}
                  dot={false}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="mt-3 pt-2.5 border-t border-site-rule">
        {showComparison && delta && (
          <p
            className={`text-[11px] font-medium ${
              deltaPositive ? "text-site-forest" : "text-site-danger"
            }`}
          >
            {delta}
          </p>
        )}
        <p className="text-[11px] text-site-ink-muted mt-0.5 leading-snug">
          {explanation}
        </p>
      </div>
    </article>
  );
}
