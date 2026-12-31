"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STEPS = [
  {
    index: "01",
    title: "Discover",
    caption: "Build a structured network of specialist subcontractors by trade, capacity and region.",
    output: "Searchable directory",
  },
  {
    index: "02",
    title: "Verify",
    caption: "Collect insurance policies, licenses and safety documentation through guided intake.",
    output: "Compliance-ready profiles",
  },
  {
    index: "03",
    title: "Match",
    caption: "Align open project scopes with qualified teams who are available for the exact window.",
    output: "Shortlisted crews",
  },
  {
    index: "04",
    title: "Manage",
    caption: "Track assignments, expiring certificates and workload balance across every active build.",
    output: "Connected execution",
  },
];

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".blueprint-line", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".blueprint-track",
            start: "top 78%",
            once: true,
          },
        });

        gsap.from(".blueprint-step", {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".blueprint-track",
            start: "top 78%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative bg-site-ivory-warm blueprint-grid py-24 lg:py-36 border-b border-site-rule"
    >
      <div className="mx-auto max-w-360 px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end mb-20">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.03em] text-site-ink">
              From discovery to delivery.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-site-ink-muted max-w-md lg:ml-auto">
              A repeatable four-stage operating sequence designed to keep every
              trade verified and every project schedule aligned.
            </p>
          </div>
        </div>

        {/* Connected blueprint path */}
        <div className="blueprint-track relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-0 right-0 h-px bg-site-rule"
          >
            <div className="blueprint-line h-full w-full bg-site-forest" />
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((step) => (
              <article
                key={step.index}
                className="blueprint-step relative flex flex-col justify-between bg-site-ivory border border-site-rule p-7 lg:mt-14"
              >
                {/* Blueprint node marker */}
                <span
                  aria-hidden="true"
                  className="hidden lg:block absolute -top-9.5 left-7 h-3 w-3 bg-site-forest border-2 border-site-ivory-warm"
                />

                <div>
                  <div className="flex items-center justify-between border-b border-site-rule pb-4 mb-6">
                    <span className="font-mono text-xs text-site-forest">
                      {step.index}
                    </span>
                    <span className="font-mono text-[11px] text-site-ink-muted">
                      Stage
                    </span>
                  </div>

                  <h3 className="text-2xl font-medium tracking-tight text-site-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-site-ink-muted">
                    {step.caption}
                  </p>
                </div>

                <p className="mt-8 pt-4 border-t border-site-rule text-xs font-medium text-site-forest">
                  {step.output}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
