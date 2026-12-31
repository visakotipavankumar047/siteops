"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { KpiMetric } from "@/data/dashboard-overview";

interface KpiGridProps {
  metrics: KpiMetric[];
}

export function KpiGrid({ metrics }: KpiGridProps) {
  return (
    <section aria-label="Key performance indicators" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {metrics.map((metric) => (
        <article
          key={metric.id}
          className="ov-item group border border-site-rule bg-site-white p-5 flex flex-col justify-between transition-colors duration-150 hover:border-site-forest/50"
        >
          <div>
            <p className="text-xs font-medium text-site-ink-muted">
              {metric.label}
            </p>
            <p className="mt-3 text-4xl font-medium tracking-[-0.035em] text-site-ink tabular-nums">
              {metric.value}
            </p>
            <p className="mt-2 text-xs font-medium text-site-forest">
              {metric.comparison}
            </p>
            <p className="mt-1 text-xs text-site-ink-muted leading-relaxed">
              {metric.context}
            </p>
          </div>

          <Link
            href={metric.href}
            className="mt-5 pt-3.5 border-t border-site-rule flex items-center justify-between text-xs font-medium text-site-ink group-hover:text-site-forest transition-colors"
          >
            <span>{metric.actionLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </article>
      ))}
    </section>
  );
}
