"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronsUpDown, Building2 } from "lucide-react";
import type { WorkspaceOption } from "./nav-config";

interface WorkspaceSwitcherProps {
  workspaces: WorkspaceOption[];
  selected: WorkspaceOption;
  onSelect: (ws: WorkspaceOption) => void;
  collapsed: boolean;
}

export function WorkspaceSwitcher({
  workspaces,
  selected,
  onSelect,
  collapsed,
}: WorkspaceSwitcherProps) {
  const [open, setOpen] = useState(false);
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
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Workspace: ${selected.name}`}
        title={collapsed ? `${selected.name} — ${selected.organization}` : undefined}
        className={`group w-full flex items-center gap-2.5 border border-site-rule bg-site-ivory text-left transition-colors duration-150 hover:border-site-forest/50 cursor-pointer ${
          collapsed ? "justify-center p-2" : "px-2.5 py-2"
        }`}
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-site-forest text-site-ivory">
          <Building2 className="h-4 w-4" strokeWidth={1.75} />
        </span>

        {!collapsed && (
          <>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-semibold text-site-ink leading-tight">
                {selected.name}
              </span>
              <span className="block truncate text-[11px] text-site-ink-muted leading-tight mt-0.5">
                {selected.organization}
              </span>
            </span>
            <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-site-ink-muted" />
          </>
        )}
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Switch workspace"
          className={`absolute z-50 mt-1.5 border border-site-rule bg-site-white py-1 shadow-[0_8px_24px_rgba(23,28,25,0.08)] ${
            collapsed ? "left-full top-0 ml-2 w-56" : "left-0 right-0"
          }`}
        >
          <p className="px-3 py-1.5 text-[11px] font-medium text-site-ink-muted border-b border-site-rule">
            Switch workspace
          </p>
          {workspaces.map((ws) => {
            const isSelected = ws.id === selected.id;
            return (
              <button
                key={ws.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onSelect(ws);
                  setOpen(false);
                }}
                className={`w-full flex items-start justify-between gap-2 px-3 py-2 text-left transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? "bg-site-sage-soft/60 text-site-forest"
                    : "text-site-ink hover:bg-site-ivory"
                }`}
              >
                <span className="min-w-0">
                  <span className="block truncate text-xs font-medium">
                    {ws.name}
                  </span>
                  <span className="block truncate text-[11px] text-site-ink-muted">
                    {ws.region}
                  </span>
                </span>
                {isSelected && <Check className="h-3.5 w-3.5 shrink-0 mt-0.5" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
