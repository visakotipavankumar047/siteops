"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.fromTo(
          imageRef.current,
          { scale: 1.08, opacity: 0.85 },
          { scale: 1.0, opacity: 1, duration: 1.35, ease: "power3.out" }
        )
          .from(
            ".hero-line",
            {
              yPercent: 112,
              duration: 1.0,
              stagger: 0.1,
            },
            0.18
          )
          .from(
            ".hero-fade",
            {
              y: 18,
              opacity: 0,
              duration: 0.75,
              stagger: 0.08,
              ease: "power3.out",
            },
            0.52
          );

        gsap.to(imageWrapRef.current, {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="top"
      className="on-dark relative min-h-svh w-full overflow-hidden bg-site-surface-dark text-site-ivory flex flex-col justify-end"
    >
      {/* Full-bleed architectural construction photograph */}
      <div
        ref={imageWrapRef}
        className="absolute inset-0 -top-6 -bottom-6 will-change-transform"
      >
        <Image
          ref={imageRef}
          src="/images/hero-architecture.jpg"
          alt="Contemporary concrete and steel commercial construction frame in morning light"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center will-change-transform"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(23,28,25,0.88) 0%, rgba(23,28,25,0.62) 44%, rgba(23,28,25,0.28) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-56"
          style={{
            background:
              "linear-gradient(to top, rgba(23,28,25,0.85) 0%, rgba(23,28,25,0) 100%)",
          }}
        />
      </div>

      {/* Subtle architectural guide lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-360 border-x border-site-ivory/10"
      />

      {/* Asymmetric foreground editorial composition */}
      <div className="relative z-10 mx-auto w-full max-w-360 px-6 pb-12 pt-32 lg:px-12 lg:pb-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="text-[clamp(3.1rem,7.2vw,6.75rem)] font-medium leading-[0.98] tracking-[-0.035em] text-site-ivory">
              <span className="mask-line">
                <span className="hero-line block">Building better.</span>
              </span>
              <span className="mask-line">
                <span className="hero-line block text-site-sage">
                  Working together.
                </span>
              </span>
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="hero-fade max-w-sm text-base leading-relaxed text-site-ivory/84 lg:text-[17px]">
              The connected workspace for discovering, onboarding and managing
              subcontractors across every construction project.
            </p>

            <div className="hero-fade mt-7 flex flex-wrap items-center gap-4">
              <MagneticButton
                href="#platform"
                className="bg-site-ivory px-6 py-3.5 text-sm font-medium text-site-ink hover:bg-site-sage-soft"
              >
                Explore SiteOps
              </MagneticButton>
              <a
                href="#capabilities"
                className="border-b border-site-ivory/50 pb-1 text-sm font-medium text-site-ivory transition-colors hover:border-site-ivory hover:text-site-sage"
              >
                Discover the Platform
              </a>
            </div>
          </div>
        </div>

        {/* Quiet architectural footer rule */}
        <div className="hero-fade mt-12 grid grid-cols-2 gap-6 border-t border-site-ivory/18 pt-5 text-xs text-site-ivory/70 md:grid-cols-4">
          <span>Discovery &amp; Vetting</span>
          <span>Compliance Verification</span>
          <span>Trade Matching</span>
          <span className="text-right font-mono">48.20°N · 16.37°E</span>
        </div>
      </div>
    </section>
  );
}
