"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin, ShieldCheck, ArrowRight } from "lucide-react";
import type { ProjectRecord } from "@/data/projects";
import {
  ProjectComplianceBadge,
  ProjectPriorityBadge,
  ProjectStatusBadge,
} from "./ProjectStatusBadge";

const TABS = [
  "Overview",
  "Workforce",
  "Subcontractors",
  "Timeline",
  "Documents",
  "Activity",
] as const;

type TabKey = (typeof TABS)[number];

export function ProjectDetailView({ project }: { project: ProjectRecord }) {
  const [tab, setTab] = useState<TabKey>("Overview");
  const fulfillment =
    project.requiredWorkers > 0
      ? Math.round((project.assignedWorkers / project.requiredWorkers) * 100)
      : 0;

  return (
    <div className="p-5 sm:p-6 lg:p-8 max-w-360 mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/dashboard/projects"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-site-ink-muted hover:text-site-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to projects</span>
        </Link>

        <Link
          href={`/dashboard/matching?project=${project.id}`}
          className="inline-flex items-center gap-1.5 bg-site-forest px-4 py-2 text-xs font-medium text-site-ivory hover:bg-site-forest-deep"
        >
          <span>Find Subcontractors</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Hero summary strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border border-site-rule bg-site-white">
        <div className="lg:col-span-5 relative aspect-16/10 lg:aspect-auto lg:min-h-60 bg-site-ivory-warm">
          <Image
            src={project.image}
            alt={project.name}
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
        </div>
        <div className="lg:col-span-7 p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span className="font-mono text-xs text-site-ink-muted">{project.code}</span>
              <ProjectStatusBadge status={project.status} />
              <ProjectPriorityBadge priority={project.priority} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-site-ink">
              {project.name}
            </h1>
            <p className="mt-2 text-sm text-site-ink-muted leading-relaxed max-w-xl">
              {project.description}
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-site-ink-muted">
              <MapPin className="h-3.5 w-3.5" />
              {project.address}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-site-rule pt-4 text-xs">
            <div>
              <p className="text-site-ink-muted">Completion</p>
              <p className="mt-0.5 text-lg font-medium tabular-nums">{project.progress}%</p>
            </div>
            <div>
              <p className="text-site-ink-muted">Fulfillment</p>
              <p className="mt-0.5 text-lg font-medium text-site-forest tabular-nums">
                {fulfillment}%
              </p>
            </div>
            <div>
              <p className="text-site-ink-muted">Subcontractors</p>
              <p className="mt-0.5 text-lg font-medium tabular-nums">{project.subcontractors}</p>
            </div>
            <div>
              <p className="text-site-ink-muted">Compliance</p>
              <div className="mt-1.5">
                <ProjectComplianceBadge state={project.complianceStatus} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Project sections"
        className="flex flex-wrap border-b border-site-rule gap-1"
      >
        {TABS.map((t) => (
          <button
            key={t}
            role="tab"
            type="button"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-xs font-medium border-b-2 transition-colors cursor-pointer ${
              tab === t
                ? "border-site-forest text-site-forest"
                : "border-transparent text-site-ink-muted hover:text-site-ink"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="border border-site-rule bg-site-white p-6">
        {tab === "Overview" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div>
              <p className="text-xs text-site-ink-muted">Client company</p>
              <p className="mt-1 font-medium text-site-ink">{project.client}</p>
            </div>
            <div>
              <p className="text-xs text-site-ink-muted">Project manager</p>
              <p className="mt-1 font-medium text-site-ink">{project.manager}</p>
            </div>
            <div>
              <p className="text-xs text-site-ink-muted">Schedule</p>
              <p className="mt-1 font-mono text-xs text-site-ink">
                {project.startDate} → {project.completionDate}
              </p>
            </div>
          </div>
        )}

        {tab === "Workforce" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-160">
              <thead>
                <tr className="border-b border-site-rule text-[11px] text-site-ink-muted">
                  <th className="pb-2.5 font-medium">Trade</th>
                  <th className="pb-2.5 font-medium">Required</th>
                  <th className="pb-2.5 font-medium">Assigned</th>
                  <th className="pb-2.5 font-medium">Remaining</th>
                  <th className="pb-2.5 font-medium">Required Date</th>
                  <th className="pb-2.5 font-medium">Certification</th>
                  <th className="pb-2.5 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-site-rule text-xs">
                {project.requirements.map((req) => {
                  const remaining = Math.max(0, req.required - req.assigned);
                  return (
                    <tr key={req.id}>
                      <td className="py-3 font-medium text-site-ink">{req.trade}</td>
                      <td className="py-3 font-mono">{req.required}</td>
                      <td className="py-3 font-mono text-site-forest">{req.assigned}</td>
                      <td className={`py-3 font-mono ${remaining > 0 ? "text-site-danger" : "text-site-ink-muted"}`}>
                        {remaining}
                      </td>
                      <td className="py-3 font-mono text-site-ink-muted">{req.requiredDate}</td>
                      <td className="py-3 text-site-ink-muted">{req.certification}</td>
                      <td className="py-3 text-right">
                        <Link
                          href={`/dashboard/matching?project=${project.id}&trade=${req.trade}`}
                          className="font-medium text-site-forest hover:text-site-forest-deep"
                        >
                          Find &amp; assign
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {tab === "Subcontractors" && (
          <ul className="divide-y divide-site-rule">
            {project.assignedSubNames.map((firm) => (
              <li key={firm} className="py-3 flex items-center justify-between text-sm">
                <span className="font-medium text-site-ink">{firm}</span>
                <Link
                  href="/dashboard/subcontractors"
                  className="text-xs font-medium text-site-forest hover:text-site-forest-deep"
                >
                  Open directory
                </Link>
              </li>
            ))}
          </ul>
        )}

        {tab === "Timeline" && (
          <ul className="space-y-3">
            {project.milestones.map((m) => (
              <li
                key={m.id}
                className="flex items-center justify-between border border-site-rule bg-site-ivory px-4 py-3 text-xs"
              >
                <div>
                  <p className="font-medium text-site-ink">{m.title}</p>
                  <p className="font-mono text-[11px] text-site-ink-muted mt-0.5">{m.date}</p>
                </div>
                <span className="px-2 py-0.5 bg-site-sage-soft text-site-forest font-medium">
                  {m.status}
                </span>
              </li>
            ))}
          </ul>
        )}

        {tab === "Documents" && (
          <ul className="divide-y divide-site-rule">
            {project.documents.map((doc) => (
              <li key={doc.name} className="py-3 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-2 font-medium text-site-ink">
                  <ShieldCheck className="h-4 w-4 text-site-forest" />
                  {doc.name}
                </span>
                <span className="font-mono text-site-ink-muted">
                  {doc.status} · {doc.date}
                </span>
              </li>
            ))}
          </ul>
        )}

        {tab === "Activity" && (
          <ul className="divide-y divide-site-rule">
            {project.activity.map((a, i) => (
              <li key={i} className="py-3 flex items-center justify-between text-xs">
                <span className="text-site-ink">{a.text}</span>
                <span className="font-mono text-site-ink-muted">{a.time}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
