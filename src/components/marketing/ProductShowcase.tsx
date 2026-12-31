"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Check, Clock, ShieldCheck, Building2, Users, Search } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const WORKSPACE_PROJECTS = [
  {
    code: "PRJ-402",
    name: "Northbridge Timber Wing",
    phase: "Envelope & Facade",
    trades: "6 / 6 assigned",
    status: "On track",
  },
  {
    code: "PRJ-409",
    name: "Harbour Exchange Retrofit",
    phase: "MEP Rough-in",
    trades: "4 / 5 assigned",
    status: "Matching HVAC",
  },
  {
    code: "PRJ-414",
    name: "Kessel Civic Library",
    phase: "Structural Steel",
    trades: "5 / 5 assigned",
    status: "Verified",
  },
];

const WORKSPACE_QUEUE = [
  {
    firm: "Nordic Timber Systems",
    trade: "Mass Timber",
    step: "Liability Cert Approved",
    state: "verified",
  },
  {
    firm: "Bauer Electrical GmbH",
    trade: "High Voltage",
    step: "Safety Manual Review",
    state: "review",
  },
  {
    firm: "Alpen Steel Works",
    trade: "Structural Steel",
    step: "Insurance Renewal Due",
    state: "pending",
  },
];

export function ProductShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".showcase-head-line", {
          yPercent: 108,
          duration: 0.9,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".showcase-head",
            start: "top 82%",
            once: true,
          },
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".workspace-canvas",
            start: "top 80%",
            once: true,
          },
        });

        tl.from(".workspace-shell", {
          y: 36,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        })
          .from(
            ".workspace-panel",
            {
              y: 22,
              opacity: 0,
              duration: 0.65,
              stagger: 0.12,
              ease: "power3.out",
            },
            "-=0.4"
          )
          .from(
            ".workspace-bar",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.7,
              stagger: 0.1,
              ease: "power3.out",
            },
            "-=0.35"
          );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="platform"
      className="on-dark relative bg-site-surface-dark text-site-ivory py-24 lg:py-36 blueprint-grid-dark"
    >
      <div className="mx-auto max-w-360 px-6 lg:px-12">
        <div className="showcase-head grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end mb-16">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(2.4rem,5vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.03em]">
              <span className="mask-line">
                <span className="showcase-head-line block">One workspace.</span>
              </span>
              <span className="mask-line">
                <span className="showcase-head-line block text-site-sage">
                  Every moving part.
                </span>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="text-base leading-relaxed text-site-ivory/72 lg:ml-auto lg:max-w-md">
              Projects, subcontractor directories, verification queues and trade
              assignments operate inside a single calm, structured environment.
            </p>
            <p className="mt-3 text-xs text-site-sage">
              Conceptual workspace preview with synthetic data
            </p>
          </div>
        </div>

        {/* Full-bleed architectural workspace frame — no laptop mockup */}
        <div className="workspace-canvas">
          <div className="workspace-shell border border-site-ivory/15 bg-site-ivory text-site-ink shadow-[0_32px_90px_rgba(0,0,0,0.45)]">
            {/* Workspace top bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-site-rule px-6 py-4 bg-site-white">
              <div className="flex items-center gap-6">
                <span className="text-sm font-semibold tracking-tight text-site-forest">
                  SiteOps Workspace
                </span>
                <div className="hidden sm:flex items-center gap-5 text-xs font-medium text-site-ink-muted">
                  <span className="text-site-ink border-b-2 border-site-forest pb-4 -mb-4">
                    Overview
                  </span>
                  <span>Projects</span>
                  <span>Subcontractors</span>
                  <span>Compliance</span>
                </div>
              </div>
              <div className="flex items-center gap-2 border border-site-rule bg-site-ivory px-3 py-1.5 text-xs text-site-ink-muted">
                <Search className="h-3.5 w-3.5" />
                <span>Search trades, projects, certificates</span>
                <span className="ml-4 font-mono text-[10px] border border-site-rule px-1.5 py-0.5">
                  ⌘K
                </span>
              </div>
            </div>

            {/* Workspace body */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Main column: Active projects */}
              <div className="workspace-panel lg:col-span-8 p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-site-rule">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2.5">
                    <Building2 className="h-4 w-4 text-site-forest" />
                    <h3 className="text-sm font-semibold text-site-ink">
                      Active project roster
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-site-ink-muted">
                    Q2 Allocation
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-130">
                    <thead>
                      <tr className="border-b border-site-rule text-xs text-site-ink-muted">
                        <th className="pb-3 font-medium">Project</th>
                        <th className="pb-3 font-medium">Current phase</th>
                        <th className="pb-3 font-medium">Trade slots</th>
                        <th className="pb-3 font-medium text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {WORKSPACE_PROJECTS.map((project) => (
                        <tr
                          key={project.code}
                          className="border-b border-site-rule last:border-b-0"
                        >
                          <td className="py-4 pr-4">
                            <p className="text-sm font-medium text-site-ink">
                              {project.name}
                            </p>
                            <p className="font-mono text-[11px] text-site-ink-muted">
                              {project.code}
                            </p>
                          </td>
                          <td className="py-4 pr-4 text-sm text-site-ink-muted">
                            {project.phase}
                          </td>
                          <td className="py-4 pr-4 text-sm font-mono text-site-ink">
                            {project.trades}
                          </td>
                          <td className="py-4 text-right">
                            <span
                              className={`inline-block px-2.5 py-1 text-xs font-medium ${
                                project.status === "Matching HVAC"
                                  ? "bg-site-ivory-warm text-site-ink border border-site-rule"
                                  : "bg-site-sage-soft text-site-forest"
                              }`}
                            >
                              {project.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Trade readiness bars */}
                <div className="mt-8 pt-6 border-t border-site-rule grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {[
                    { label: "Structural & Steel", pct: "w-[92%]", text: "Verified" },
                    { label: "MEP & Electrical", pct: "w-[74%]", text: "In review" },
                    { label: "Timber & Facade", pct: "w-[100%]", text: "Ready" },
                  ].map((bar) => (
                    <div key={bar.label}>
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-medium text-site-ink">
                          {bar.label}
                        </span>
                        <span className="text-site-ink-muted">
                          {bar.text}
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-site-ivory-warm overflow-hidden">
                        <div
                          className={`workspace-bar h-full bg-site-forest ${bar.pct}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right rail: Compliance & Onboarding queue */}
              <div className="workspace-panel lg:col-span-4 p-6 lg:p-8 bg-site-ivory-warm/60">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-4 w-4 text-site-forest" />
                    <h3 className="text-sm font-semibold text-site-ink">
                      Verification queue
                    </h3>
                  </div>
                  <Users className="h-4 w-4 text-site-ink-muted" />
                </div>

                <div className="space-y-4">
                  {WORKSPACE_QUEUE.map((item) => (
                    <div
                      key={item.firm}
                      className="border border-site-rule bg-site-white p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-medium text-site-ink">
                            {item.firm}
                          </p>
                          <p className="text-xs text-site-ink-muted mt-0.5">
                            {item.trade}
                          </p>
                        </div>
                        {item.state === "verified" ? (
                          <Check className="h-4 w-4 text-site-forest shrink-0" />
                        ) : (
                          <Clock className="h-4 w-4 text-site-ink-muted shrink-0" />
                        )}
                      </div>
                      <p className="mt-3 pt-2.5 border-t border-site-rule text-xs font-medium text-site-forest">
                        {item.step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
