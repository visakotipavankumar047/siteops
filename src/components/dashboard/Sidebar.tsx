"use client";

import { Suspense, useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Plus, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import { NAV_GROUPS, WORKSPACES, type WorkspaceOption } from "./nav-config";
import { WorkspaceSwitcher } from "./WorkspaceSwitcher";
import { SidebarGroup } from "./SidebarGroup";
import { UserProfileMenu } from "./UserProfileMenu";

const STORAGE_KEY = "siteops:sidebar-collapsed";
const STORAGE_EVENT = "siteops:sidebar-change";

function subscribeSidebar(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getSidebarSnapshot(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function SidebarNavGroups({
  collapsed,
  onNavigate,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return (
    <>
      {NAV_GROUPS.map((group) => (
        <SidebarGroup
          key={group.id}
          group={group}
          pathname={pathname}
          collapsed={collapsed}
          onNavigate={onNavigate}
        />
      ))}
    </>
  );
}

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  const collapsed = useSyncExternalStore(
    subscribeSidebar,
    getSidebarSnapshot,
    () => false
  );
  const [selectedWorkspace, setSelectedWorkspace] = useState<WorkspaceOption>(
    WORKSPACES[0]
  );

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseMobile();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen, onCloseMobile]);

  const toggleCollapsed = () => {
    const next = !collapsed;
    try {
      window.localStorage.setItem(STORAGE_KEY, String(next));
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // ignore storage errors
    }
  };

  const renderContent = (isCollapsed: boolean, onNavigate?: () => void) => (
    <div className="flex h-full flex-col bg-site-white text-site-ink">
      {/* Brand header */}
      <div
        className={`flex h-15 shrink-0 items-center border-b border-site-rule ${
          isCollapsed ? "justify-center px-2" : "justify-between px-4"
        }`}
      >
        <Link
          href="/dashboard"
          aria-label="SiteOps dashboard"
          className={`flex items-center overflow-hidden ${isCollapsed ? "justify-center w-8" : ""}`}
          onClick={onNavigate}
        >
          <Image
            src="/siteops-logo.png"
            alt="SiteOps"
            width={120}
            height={40}
            preload
            className={`shrink-0 object-contain object-left ${
              isCollapsed ? "h-6 w-6 object-cover object-left" : "h-6.5 w-auto"
            }`}
          />
        </Link>

        {/* Desktop collapse button */}
        {!onNavigate && !isCollapsed && (
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-label="Collapse sidebar"
            className="p-1.5 text-site-ink-muted hover:text-site-ink hover:bg-site-ivory-warm transition-colors duration-150 cursor-pointer"
          >
            <PanelLeftClose className="h-4 w-4" strokeWidth={1.75} />
          </button>
        )}

        {/* Mobile close button */}
        {onNavigate && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation drawer"
            className="p-1.5 text-site-ink-muted hover:text-site-ink cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        )}
      </div>

      {/* Expand button row when collapsed */}
      {!onNavigate && isCollapsed && (
        <div className="flex justify-center pt-2.5">
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-label="Expand sidebar"
            title="Expand sidebar"
            className="p-1.5 text-site-ink-muted hover:text-site-ink hover:bg-site-ivory-warm transition-colors duration-150 cursor-pointer"
          >
            <PanelLeftOpen className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      )}

      {/* Workspace selector & Create Project CTA */}
      <div className="shrink-0 px-3 pt-3 pb-2 space-y-2.5 border-b border-site-rule">
        <WorkspaceSwitcher
          workspaces={WORKSPACES}
          selected={selectedWorkspace}
          onSelect={setSelectedWorkspace}
          collapsed={isCollapsed}
        />

        <Link
          href="/dashboard/projects?new=1"
          onClick={onNavigate}
          title={isCollapsed ? "Create Project" : undefined}
          className={`flex w-full items-center justify-center gap-2 bg-site-forest text-site-ivory text-xs font-medium transition-colors duration-150 hover:bg-site-forest-deep ${
            isCollapsed ? "h-9 w-9 mx-auto px-0" : "px-3 py-2.5"
          }`}
        >
          <Plus className="h-4 w-4 shrink-0" strokeWidth={2} />
          {!isCollapsed && <span>Create Project</span>}
        </Link>
      </div>

      {/* Navigation groups */}
      <nav
        aria-label="Workspace navigation"
        className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-2 divide-y divide-site-rule/60"
      >
        <Suspense fallback={<div className="py-4 px-2.5 text-xs text-site-ink-muted">Loading…</div>}>
          <SidebarNavGroups collapsed={isCollapsed} onNavigate={onNavigate} />
        </Suspense>
      </nav>

      {/* Bottom user profile menu */}
      <UserProfileMenu collapsed={isCollapsed} />
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside
        className={`hidden lg:block shrink-0 border-r border-site-rule h-svh sticky top-0 transition-[width] duration-200 ease-out z-30 ${
          collapsed ? "w-17" : "w-62"
        }`}
      >
        {renderContent(collapsed)}
      </aside>

      {/* Mobile drawer backdrop + sidebar */}
      <div
        aria-hidden={!mobileOpen}
        className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-200 ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div
          onClick={onCloseMobile}
          className="absolute inset-0 bg-site-ink/40 backdrop-blur-[1px]"
        />
        <aside
          className={`relative h-full w-62 max-w-[82vw] border-r border-site-rule bg-site-white transition-transform duration-200 ease-out ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {renderContent(false, onCloseMobile)}
        </aside>
      </div>
    </>
  );
}
