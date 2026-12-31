import { memo } from "react";
import type { NavGroupConfig } from "./nav-config";
import { SidebarNavItem } from "./SidebarNavItem";

interface SidebarGroupProps {
  group: NavGroupConfig;
  pathname: string;
  collapsed: boolean;
  onNavigate?: () => void;
}

function SidebarGroupComponent({
  group,
  pathname,
  collapsed,
  onNavigate,
}: SidebarGroupProps) {
  return (
    <div className="py-2.5">
      {!collapsed ? (
        <p className="px-2.5 mb-1.5 text-[11px] font-medium text-site-ink-muted/80">
          {group.label}
        </p>
      ) : (
        <div
          aria-hidden="true"
          className="mx-2 mb-2 h-px bg-site-rule"
        />
      )}

      <ul className="space-y-0.5" aria-label={group.label}>
        {group.items.map((item) => (
          <SidebarNavItem
            key={item.id}
            item={item}
            pathname={pathname}
            collapsed={collapsed}
            onNavigate={onNavigate}
          />
        ))}
      </ul>
    </div>
  );
}

export const SidebarGroup = memo(SidebarGroupComponent);
