import Link from "next/link";
import {
  UserPlus,
  FileCheck2,
  GitCompareArrows,
  FolderKanban,
  ShieldAlert,
} from "lucide-react";
import type { FeedItem } from "@/data/dashboard-overview";

interface RecentActivityFeedProps {
  items: FeedItem[];
}

const FEED_ICONS = {
  registration: UserPlus,
  document: FileCheck2,
  match: GitCompareArrows,
  assignment: FolderKanban,
  compliance: ShieldAlert,
};

export function RecentActivityFeed({ items }: RecentActivityFeedProps) {
  return (
    <section
      aria-labelledby="recent-activity-heading"
      className="ov-item border border-site-rule bg-site-white flex flex-col h-full"
    >
      <div className="border-b border-site-rule px-5 py-4 flex items-center justify-between">
        <div>
          <h2 id="recent-activity-heading" className="text-sm font-semibold text-site-ink">
            Recent activity
          </h2>
          <p className="text-xs text-site-ink-muted mt-0.5">
            Latest registrations, approvals and matches
          </p>
        </div>
        <Link
          href="/dashboard/activity"
          className="text-xs font-medium text-site-forest hover:text-site-forest-deep"
        >
          View logs
        </Link>
      </div>

      <ul className="divide-y divide-site-rule flex-1">
        {items.map((item) => {
          const Icon = FEED_ICONS[item.type];
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                className="flex items-start gap-3 px-5 py-3.5 hover:bg-site-ivory/70 transition-colors duration-150"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center bg-site-ivory-warm border border-site-rule text-site-forest">
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium text-site-ink leading-snug">
                    {item.title}
                  </p>
                  <p className="text-xs text-site-ink-muted mt-0.5 truncate">
                    {item.detail}
                  </p>
                </div>
                <span className="font-mono text-[10px] text-site-ink-muted shrink-0 pt-0.5">
                  {item.timestamp}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
