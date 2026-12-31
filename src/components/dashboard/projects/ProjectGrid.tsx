"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectRecord } from "@/data/projects";
import { ProjectStatusBadge } from "./ProjectStatusBadge";

interface ProjectGridProps {
  projects: ProjectRecord[];
}

const PAGE_SIZE = 12;

export function ProjectGrid({ projects }: ProjectGridProps) {
  const [page, setPage] = useState(0);
  const totalPages = Math.max(1, Math.ceil(projects.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const slice = projects.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE);

  if (projects.length === 0) {
    return (
      <div className="border border-site-rule bg-site-white py-16 px-6 text-center">
        <p className="text-sm font-medium text-site-ink">
          No projects match your current filters.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {slice.map((project) => {
          const fulfillment =
            project.requiredWorkers > 0
              ? Math.round((project.assignedWorkers / project.requiredWorkers) * 100)
              : 0;
          return (
            <article
              key={project.id}
              className="group border border-site-rule bg-site-white flex flex-col justify-between transition-colors hover:border-site-forest/60"
            >
              <div>
                <Link
                  href={`/dashboard/projects/${project.id}`}
                  className="block relative aspect-16/10 w-full overflow-hidden bg-site-ivory-warm"
                >
                  <Image
                    src={project.image}
                    alt={`${project.name} in ${project.location}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] text-site-ink-muted">
                        {project.code} · {project.category}
                      </p>
                      <Link
                        href={`/dashboard/projects/${project.id}`}
                        className="mt-1 block text-sm font-semibold text-site-ink truncate hover:text-site-forest"
                      >
                        {project.name}
                      </Link>
                    </div>
                    <ProjectStatusBadge status={project.status} />
                  </div>

                  <div className="mt-2.5 flex items-center justify-between text-xs text-site-ink-muted">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {project.location}
                    </span>
                    <span className="font-mono text-[11px]">
                      {project.startDate} → {project.completionDate}
                    </span>
                  </div>

                  {/* Completion & workforce fulfillment */}
                  <div className="mt-4 space-y-2 border-t border-site-rule pt-3">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-site-ink-muted">Completion</span>
                      <span className="font-mono text-site-ink">{project.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-site-ivory-warm border border-site-rule">
                      <div
                        className="h-full bg-site-forest"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>

                    <div className="flex justify-between text-[11px] pt-1">
                      <span className="text-site-ink-muted">
                        Workforce ({project.assignedWorkers}/{project.requiredWorkers})
                      </span>
                      <span className="font-mono text-site-forest">
                        {fulfillment}% filled · {project.subcontractors} subs
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-site-rule px-4 py-2.5 flex items-center justify-between bg-site-ivory/60">
                <Link
                  href={`/dashboard/projects/${project.id}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-site-forest hover:text-site-forest-deep"
                >
                  <span>Open project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/dashboard/matching?project=${project.id}`}
                  className="text-[11px] text-site-ink-muted hover:text-site-ink"
                >
                  Find subs
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <div className="flex items-center justify-between border border-site-rule bg-site-white px-4 py-2.5 text-xs text-site-ink-muted">
        <span className="font-mono">
          Page {safePage + 1} of {totalPages} · {projects.length} projects
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safePage === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            aria-label="Previous grid page"
            className="border border-site-rule bg-site-ivory p-1.5 text-site-ink disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={safePage >= totalPages - 1}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            aria-label="Next grid page"
            className="border border-site-rule bg-site-ivory p-1.5 text-site-ink disabled:opacity-40 cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
