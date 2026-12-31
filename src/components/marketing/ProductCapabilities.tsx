"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SubcontractorPreview } from "./capabilities/SubcontractorPreview";
import { ProjectPreview } from "./capabilities/ProjectPreview";
import { MatchingPreview } from "./capabilities/MatchingPreview";
import { OnboardingPreview } from "./capabilities/OnboardingPreview";
import { CompliancePreview } from "./capabilities/CompliancePreview";
import { AnalyticsPreview } from "./capabilities/AnalyticsPreview";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FEATURES = [
  {
    id: "subcontractors",
    index: "01",
    title: "Subcontractor Management",
    description:
      "Discover qualified subcontractors, review availability, compare expertise and manage company profiles from one living directory.",
    Preview: SubcontractorPreview,
  },
  {
    id: "projects",
    index: "02",
    title: "Project Management",
    description:
      "Organize construction projects, workforce requirements, deadlines and subcontractor assignments across every build phase.",
    Preview: ProjectPreview,
  },
  {
    id: "matching",
    index: "03",
    title: "Marketplace Matching",
    description:
      "Identify suitable subcontractors based on location, availability, trade specialization and project requirements.",
    Preview: MatchingPreview,
  },
  {
    id: "onboarding",
    index: "04",
    title: "Intelligent Onboarding",
    description:
      "Guide subcontractors through registration, document submission, verification and approval with zero email chasing.",
    Preview: OnboardingPreview,
  },
  {
    id: "compliance",
    index: "05",
    title: "Compliance Management",
    description:
      "Monitor certifications, expiring documents and verification requirements before crews are cleared for site entry.",
    Preview: CompliancePreview,
  },
  {
    id: "analytics",
    index: "06",
    title: "Operational Analytics",
    description:
      "Understand marketplace activity, resource allocation and operational bottlenecks across regions and active portfolios.",
    Preview: AnalyticsPreview,
  },
];

export function ProductCapabilities() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const st = ScrollTrigger.create({
            trigger: pinRef.current,
            start: "top top",
            end: `+=${FEATURES.length * 520}`,
            pin: true,
            scrub: 0.35,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressFillRef.current) {
                gsap.set(progressFillRef.current, {
                  scaleX: Math.max(1 / FEATURES.length, self.progress),
                });
              }
              const next = Math.min(
                FEATURES.length - 1,
                Math.floor(self.progress * FEATURES.length)
              );
              setActiveIndex((prev) => (prev === next ? prev : next));
            },
          });

          triggerRef.current = st;

          return () => {
            triggerRef.current = null;
            st.kill();
          };
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // Smooth GSAP transition when switching preview panels
  useGSAP(
    () => {
      if (!previewRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        previewRef.current,
        { opacity: 0, y: 18, scale: 0.985 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.45,
          ease: "power3.out",
          overwrite: "auto",
        }
      );
    },
    { scope: sectionRef, dependencies: [activeIndex] }
  );

  const handleSelectFeature = (idx: number) => {
    setActiveIndex(idx);
    const st = triggerRef.current;
    if (!st) return;

    const targetY =
      st.start + ((idx + 0.15) / FEATURES.length) * (st.end - st.start);
    const lenis = window.__siteopsLenis;
    if (lenis) {
      lenis.scrollTo(targetY, { duration: 0.75 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const activeFeature = FEATURES[activeIndex];
  const ActivePreview = activeFeature.Preview;

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="relative bg-site-ivory border-b border-site-rule"
    >
      {/* Desktop pinned scroll storytelling */}
      <div
        ref={pinRef}
        className="hidden lg:flex min-h-screen flex-col justify-center py-20"
      >
        <div className="mx-auto w-full max-w-360 px-12">
          <div className="flex items-end justify-between border-b border-site-rule pb-8 mb-12">
            <h2 className="text-[clamp(2.25rem,3.6vw,3.5rem)] font-medium leading-[1.04] tracking-[-0.03em] text-site-ink">
              Capabilities built for the field.
            </h2>
            <p className="font-mono text-xs text-site-ink-muted">
              {activeFeature.index} / 06
            </p>
          </div>

          <div className="grid grid-cols-12 gap-14 items-stretch">
            {/* Left: Interactive / Scroll-linked feature list */}
            <div className="col-span-5 flex flex-col justify-between">
              <div className="divide-y divide-site-rule border-t border-b border-site-rule">
                {FEATURES.map((feature, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={feature.id}
                      type="button"
                      onClick={() => handleSelectFeature(idx)}
                      aria-current={isActive ? "step" : undefined}
                      className={`w-full text-left py-4.5 px-3 transition-colors duration-200 cursor-pointer flex items-baseline gap-4 ${
                        isActive
                          ? "bg-site-sage-soft/55 text-site-ink"
                          : "text-site-ink-muted hover:text-site-ink"
                      }`}
                    >
                      <span className="font-mono text-xs shrink-0 text-site-forest">
                        {feature.index}
                      </span>
                      <div className="min-w-0">
                        <span
                          className={`block text-base transition-colors ${
                            isActive ? "font-semibold text-site-ink" : "font-normal"
                          }`}
                        >
                          {feature.title}
                        </span>
                        {isActive && (
                          <p className="mt-2 text-sm leading-relaxed text-site-ink-muted">
                            {feature.description}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Continuous Lenis + GSAP scrub progress bar with clickable stops */}
              <div className="mt-6">
                <div className="relative h-1 w-full bg-site-rule overflow-hidden">
                  <div
                    ref={progressFillRef}
                    className="h-full w-full origin-left bg-site-forest will-change-transform"
                    style={{ transform: `scaleX(${1 / FEATURES.length})` }}
                  />
                </div>
                <div className="mt-2 grid grid-cols-6 gap-1">
                  {FEATURES.map((feature, idx) => (
                    <button
                      key={feature.id}
                      type="button"
                      aria-label={`Jump to ${feature.title}`}
                      onClick={() => handleSelectFeature(idx)}
                      className={`text-left font-mono text-[10px] py-1 transition-colors cursor-pointer ${
                        idx === activeIndex
                          ? "text-site-forest font-medium"
                          : "text-site-ink-muted hover:text-site-ink"
                      }`}
                    >
                      {feature.index}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Distinct animated preview panel */}
            <div className="col-span-7 min-h-107.5 flex flex-col">
              <div
                ref={previewRef}
                key={activeFeature.id}
                className="h-full will-change-transform"
              >
                <ActivePreview />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & tablet stacked layout (also serves reduced-motion cleanly) */}
      <div className="lg:hidden mx-auto max-w-360 px-6 py-20">
        <h2 className="text-[clamp(2.1rem,6vw,3rem)] font-medium leading-[1.06] tracking-[-0.03em] text-site-ink mb-12">
          Capabilities built for the field.
        </h2>

        <div className="space-y-14">
          {FEATURES.map((feature) => {
            const Preview = feature.Preview;
            return (
              <div
                key={feature.id}
                className="border-t border-site-rule pt-8"
              >
                <span className="font-mono text-xs text-site-forest">
                  {feature.index}
                </span>
                <h3 className="mt-2 text-2xl font-medium tracking-tight text-site-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-site-ink-muted mb-6">
                  {feature.description}
                </p>
                <Preview />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
