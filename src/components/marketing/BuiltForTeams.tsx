"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TEAMS = [
  {
    index: "01",
    role: "Marketplace operations teams",
    headline: "Keep the entire trade network ready to mobilize.",
    description:
      "Review new onboarding dossiers, clear verification bottlenecks and balance regional trade availability from one shared queue instead of fragmented spreadsheets.",
    image: "/images/team-marketplace-ops.jpg",
    alt: "Two construction marketplace operations specialists reviewing plans in a sunlit concrete studio",
    reverse: false,
  },
  {
    index: "02",
    role: "Construction project managers",
    headline: "Staff every phase with confidence before mobilization.",
    description:
      "Match open scopes against verified, available subcontractors, monitor upcoming handoffs and catch credential expirations long before they reach the site gate.",
    image: "/images/team-project-managers.jpg",
    alt: "Construction project manager wearing a matte helmet inspecting a sunlit concrete atrium frame",
    reverse: true,
  },
  {
    index: "03",
    role: "Subcontractor management teams",
    headline: "Turn repeat coordination into lasting trade partnerships.",
    description:
      "Maintain accurate company profiles, simplify document renewals and keep assignment details clear so crews spend their day building rather than answering follow-up emails.",
    image: "/images/team-subcontractors.jpg",
    alt: "Two timber and facade subcontractors reviewing structural drawings on a contemporary construction site",
    reverse: false,
  },
];

export function BuiltForTeams() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".team-row").forEach((row) => {
          gsap.from(row, {
            y: 34,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 82%",
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="teams"
      className="relative bg-site-ivory py-24 lg:py-36 border-b border-site-rule"
    >
      <div className="mx-auto max-w-360 px-6 lg:px-12">
        <div className="border-b border-site-rule pb-12 mb-20">
          <h2 className="text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.03em] text-site-ink max-w-3xl">
            Built for the people behind construction.
          </h2>
        </div>

        <div className="space-y-24 lg:space-y-32">
          {TEAMS.map((team) => (
            <article
              key={team.index}
              className="team-row grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-center"
            >
              <div
                className={`lg:col-span-7 ${team.reverse ? "lg:order-2" : "lg:order-1"}`}
              >
                <div className="relative aspect-4/3 w-full overflow-hidden bg-site-ivory-warm">
                  <Image
                    src={team.image}
                    alt={team.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-5 ${team.reverse ? "lg:order-1" : "lg:order-2"}`}
              >
                <div className="flex items-center gap-3 text-xs font-medium text-site-forest mb-5">
                  <span className="font-mono">{team.index}</span>
                  <span className="h-px w-8 bg-site-forest/40" aria-hidden="true" />
                  <span>{team.role}</span>
                </div>

                <h3 className="text-[clamp(1.75rem,3vw,2.6rem)] font-medium leading-[1.12] tracking-[-0.025em] text-site-ink">
                  {team.headline}
                </h3>

                <p className="mt-5 text-base leading-relaxed text-site-ink-muted max-w-md">
                  {team.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
