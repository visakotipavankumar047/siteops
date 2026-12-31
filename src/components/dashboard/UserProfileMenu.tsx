"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronsUpDown, User, SunMedium, LogOut } from "lucide-react";
import { DEMO_USER } from "./nav-config";

interface UserProfileMenuProps {
  collapsed: boolean;
}

export function UserProfileMenu({ collapsed }: UserProfileMenuProps) {
  const [open, setOpen] = useState(false);
  const [density, setDensity] = useState<"compact" | "comfortable">("compact");
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const handleClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClick);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClick);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative border-t border-site-rule p-3">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Account menu for ${DEMO_USER.name}`}
        title={collapsed ? `${DEMO_USER.name} — ${DEMO_USER.role}` : undefined}
        className={`w-full flex items-center gap-2.5 text-left transition-colors duration-150 hover:bg-site-ivory-warm p-1.5 cursor-pointer ${
          collapsed ? "justify-center" : ""
        }`}
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-site-sage-soft text-site-forest text-xs font-semibold border border-site-forest/15">
          {DEMO_USER.initials}
        </span>

        {!collapsed && (
          <>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-semibold text-site-ink leading-tight">
                {DEMO_USER.name}
              </span>
              <span className="block truncate text-[11px] text-site-ink-muted leading-tight mt-0.5">
                {DEMO_USER.role}
              </span>
            </span>
            <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-site-ink-muted" />
          </>
        )}
      </button>

      {open && (
        <div
          role="menu"
          className={`absolute z-50 border border-site-rule bg-site-white py-1 shadow-[0_8px_24px_rgba(23,28,25,0.08)] ${
            collapsed
              ? "left-full bottom-3 ml-2 w-56"
              : "bottom-full left-3 right-3 mb-2"
          }`}
        >
          <div className="px-3 py-2 border-b border-site-rule">
            <p className="text-xs font-semibold text-site-ink truncate">
              {DEMO_USER.name}
            </p>
            <p className="text-[11px] text-site-ink-muted truncate">
              {DEMO_USER.email}
            </p>
          </div>

          <Link
            href="/dashboard/settings"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-3 py-2 text-xs text-site-ink hover:bg-site-ivory transition-colors duration-150"
          >
            <User className="h-4 w-4 text-site-ink-muted" strokeWidth={1.75} />
            <span>Profile settings</span>
          </Link>

          <button
            type="button"
            role="menuitem"
            onClick={() =>
              setDensity((prev) =>
                prev === "compact" ? "comfortable" : "compact"
              )
            }
            className="w-full flex items-center justify-between gap-2 px-3 py-2 text-xs text-site-ink hover:bg-site-ivory transition-colors duration-150 cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              <SunMedium className="h-4 w-4 text-site-ink-muted" strokeWidth={1.75} />
              <span>Appearance</span>
            </span>
            <span className="font-mono text-[10px] text-site-forest">
              {density}
            </span>
          </button>

          <div className="my-1 border-t border-site-rule" />

          <Link
            href="/login"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-3 py-2 text-xs text-site-danger hover:bg-site-danger-soft/60 transition-colors duration-150"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.75} />
            <span>Sign out</span>
          </Link>
        </div>
      )}
    </div>
  );
}
