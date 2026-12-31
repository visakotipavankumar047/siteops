"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";
import { Sidebar } from "./Sidebar";

interface DashboardShellProps {
  children: ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-svh flex bg-site-ivory text-site-ink">
      <Sidebar
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Compact mobile top bar */}
        <header className="lg:hidden sticky top-0 z-20 flex h-14 items-center justify-between border-b border-site-rule bg-site-white px-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="p-1.5 text-site-ink hover:bg-site-ivory-warm cursor-pointer"
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            </button>
            <Link href="/dashboard" aria-label="SiteOps dashboard">
              <Image
                src="/siteops-logo.png"
                alt="SiteOps"
                width={108}
                height={36}
                className="h-6 w-auto object-contain"
              />
            </Link>
          </div>
          <Link
            href="/"
            className="text-xs text-site-ink-muted hover:text-site-ink"
          >
            Site
          </Link>
        </header>

        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
