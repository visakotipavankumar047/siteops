"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FRICTION_PAIRS = [
  {
    index: "01",
    problem: "Fragmented spreadsheets",
    detail:
      "Trade rosters, capacity notes and contact records scatter across local files that go stale before mobilization.",
    solution: "One live subcontractor directory shared across every project team.",
  },
  {
    index: "02",
    problem: "Disconnected communication",
    detail:
      "Scope clarifications, availability checks and schedule changes vanish inside email threads and site chat groups.",
    solution: "Structured project threads tied directly to assignments and scopes.",
  },
  {
    index: "03",
    problem: "Manual document verification",
    detail:
      "Operations staff chase insurance certificates, trade licenses and safety credentials by hand before crews can start.",
    solution: "Guided onboarding with tracked verification status and expiry alerts.",
  },
  {
    index: "04",
    problem: "Delayed workforce coordination",
    detail:
      "Project managers lose critical days matching qualified trades to shifting site timelines and regional demand.",
    solution: "Availability-aware matching by trade, location and project phase.",
  },
];

export function IndustryProblem() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".problem-head-line", {
          yPercent: 108,
          duration: 0.9,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".problem-head",
            start: "top 82%",
            once: true,
          },
        });

        gsap.from(".problem-row", {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".problem-list",
            start: "top 82%",
            once: true,
          },
        });

        gsap.fromTo(
          ".problem-photo-inner",
          { scale: 1.08 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".problem-photo",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative bg-site-ivory py-24 lg:py-36 border-b border-site-rule"
    >
      <div className="mx-auto max-w-360 px-6 lg:px-12">
        {/* Asymmetric editorial headline */}
        <div className="problem-head grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end pb-16 border-b border-site-rule">
          <div className="lg:col-span-8">
            <h2 className="text-[clamp(2.4rem,5vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.03em] text-site-ink">
              <span className="mask-line">
                <span className="problem-head-line block">
                  Construction is complex.
                </span>
              </span>
              <span className="mask-line">
                <span className="problem-head-line block text-site-forest">
                  Managing it shouldn&apos;t be.
                </span>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="text-base leading-relaxed text-site-ink-muted max-w-md">
              Modern builds rely on dozens of specialist trades arriving in exact
              sequence. Most operations teams still coordinate them with tools
              never designed to talk to each other.
            </p>
          </div>
        </div>

        {/* Contrast editorial layout: photograph + fragmented vs connected table */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <div className="problem-photo relative aspect-4/3 w-full overflow-hidden bg-site-ivory-warm">
              <Image
                src="/images/problem-fragmented.jpg"
                alt="Architectural site desk layered with rolled blueprints, paper schedules, concrete sample and tablet"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="problem-photo-inner object-cover will-change-transform"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-site-ink-muted">
              When qualification records live separately from project schedules,
              small administrative gaps become site-wide delays.
            </p>
          </div>

          <div className="problem-list lg:col-span-7">
            <div className="grid grid-cols-12 gap-4 pb-3 border-b border-site-rule text-xs font-medium text-site-ink-muted">
              <span className="col-span-1">No.</span>
              <span className="col-span-5">Today&apos;s friction</span>
              <span className="col-span-6 text-site-forest">
                With SiteOps
              </span>
            </div>

            {FRICTION_PAIRS.map((item) => (
              <div
                key={item.index}
                className="problem-row grid grid-cols-1 gap-3 border-b border-site-rule py-7 sm:grid-cols-12 sm:gap-4 items-start"
              >
                <span className="font-mono text-xs text-site-ink-muted sm:col-span-1 pt-1">
                  {item.index}
                </span>
                <div className="sm:col-span-5">
                  <h3 className="text-lg font-medium tracking-tight text-site-ink">
                    {item.problem}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-site-ink-muted">
                    {item.detail}
                  </p>
                </div>
                <div className="sm:col-span-6 sm:border-l sm:border-site-rule sm:pl-6">
                  <p className="text-base leading-relaxed font-medium text-site-forest">
                    {item.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
