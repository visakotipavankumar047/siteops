import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PriorityItem } from "@/data/dashboard-overview";

interface OperationalPrioritiesProps {
  items: PriorityItem[];
}

const URGENCY_STYLES: Record<PriorityItem["urgency"], { label: string; cls: string }> = {
  high: {
    label: "Urgent",
    cls: "bg-site-danger-soft text-site-danger",
  },
  medium: {
    label: "Review",
    cls: "bg-site-sage-soft text-site-forest",
  },
  standard: {
    label: "Scheduled",
    cls: "bg-site-ivory-warm text-site-ink-muted",
  },
};

export function OperationalPriorities({ items }: OperationalPrioritiesProps) {
  return (
    <section
      aria-labelledby="priorities-heading"
      className="ov-item border border-site-rule bg-site-white flex flex-col h-full"
    >
      <div className="border-b border-site-rule px-5 py-4 flex items-center justify-between">
        <div>
          <h2 id="priorities-heading" className="text-sm font-semibold text-site-ink">
            Operational priorities
          </h2>
          <p className="text-xs text-site-ink-muted mt-0.5">
            Items requiring action across projects &amp; compliance
          </p>
        </div>
        <span className="font-mono text-xs text-site-ink-muted">
          {items.length}
        </span>
      </div>

      <ul className="divide-y divide-site-rule flex-1">
        {items.map((item) => {
          const style = URGENCY_STYLES[item.urgency];
          return (
            <li
              key={item.id}
              className="px-5 py-3.5 hover:bg-site-ivory/60 transition-colors duration-150 flex flex-col gap-2"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-site-ink leading-snug">
                    {item.title}
                  </p>
                  <p className="text-xs text-site-ink-muted mt-0.5 truncate">
                    {item.context}
                  </p>
                </div>
                <span className={`text-[11px] font-medium px-2 py-0.5 shrink-0 ${style.cls}`}>
                  {style.label}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-site-ink-muted">{item.category}</span>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 font-medium text-site-forest hover:text-site-forest-deep"
                >
                  <span>{item.actionLabel}</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
