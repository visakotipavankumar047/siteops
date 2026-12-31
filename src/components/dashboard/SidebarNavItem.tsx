"use client";

import { memo, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { NavItemConfig } from "./nav-config";

interface SidebarNavItemProps {
  item: NavItemConfig;
  pathname: string;
  collapsed: boolean;
  onNavigate?: () => void;
}

function SidebarNavItemComponent({
  item,
  pathname,
  collapsed,
  onNavigate,
}: SidebarNavItemProps) {
  const isActive =
    item.href === "/dashboard"
      ? pathname === "/dashboard"
      : pathname === item.href || pathname.startsWith(`${item.href}/`);

  const hasChildren = Boolean(item.children?.length);
  const [expanded, setExpanded] = useState(isActive);
  const Icon = item.icon;

  return (
    <li>
      <div className="relative group flex items-center">
        {/* Subtle left active indicator bar */}
        {isActive && (
          <span
            aria-hidden="true"
            className="absolute -left-3 top-1.5 bottom-1.5 w-0.5 bg-site-forest transition-opacity duration-150"
          />
        )}

        <Link
          href={item.href}
          onClick={onNavigate}
          aria-current={isActive ? "page" : undefined}
          className={`flex flex-1 min-w-0 items-center gap-2.5 px-2.5 py-2 text-[13px] transition-colors duration-150 ${
            collapsed ? "justify-center px-0" : ""
          } ${
            isActive
              ? "bg-site-forest text-site-ivory font-medium"
              : "text-site-ink-muted hover:bg-site-ivory-warm hover:text-site-ink font-normal"
          }`}
        >
          <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.75} />

          {!collapsed && (
            <>
              <span className="truncate flex-1">{item.label}</span>
              {typeof item.badge === "number" && (
                <span
                  className={`font-mono text-[10px] leading-none px-1.5 py-0.5 shrink-0 ${
                    isActive
                      ? "bg-site-ivory/20 text-site-ivory"
                      : "bg-site-sage-soft text-site-forest"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </>
          )}
        </Link>

        {/* Submenu toggle when expanded */}
        {hasChildren && !collapsed && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-label={`Toggle ${item.label} submenu`}
            className={`absolute right-1.5 p-1 transition-colors duration-150 cursor-pointer ${
              isActive
                ? "text-site-ivory/80 hover:text-site-ivory"
                : "text-site-ink-muted hover:text-site-ink"
            }`}
          >
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        )}

        {/* Collapsed hover/focus tooltip */}
        {collapsed && (
          <span
            role="tooltip"
            className="pointer-events-none invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 absolute left-full top-1/2 -translate-y-1/2 ml-2.5 z-50 whitespace-nowrap border border-site-rule bg-site-ink text-site-ivory px-2.5 py-1 text-xs font-medium transition-opacity duration-150"
          >
            {item.label}
            {typeof item.badge === "number" ? ` (${item.badge})` : ""}
          </span>
        )}
      </div>

      {/* Smooth CSS grid-row animated submenu */}
      {hasChildren && !collapsed && (
        <div
          className={`grid transition-[grid-template-rows] duration-200 ease-out ${
            expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <ul className="ml-5 mt-0.5 space-y-0.5 border-l border-site-rule pl-3 py-1">
              {item.children!.map((child) => (
                <li key={child.label}>
                  <Link
                    href={child.href}
                    onClick={onNavigate}
                    className="block py-1 text-xs text-site-ink-muted hover:text-site-forest transition-colors duration-150 truncate"
                  >
                    {child.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </li>
  );
}

export const SidebarNavItem = memo(SidebarNavItemComponent);
