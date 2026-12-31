"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function FinalCta() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".cta-reveal", {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });

        gsap.fromTo(
          ".cta-photo-inner",
          { scale: 1.07 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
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
      className="on-dark relative min-h-[76svh] w-full overflow-hidden bg-site-surface-dark text-site-ivory flex items-center"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/cta-future.jpg"
          alt="Contemporary concrete and glass tower rising against deep twilight forest tones"
          fill
          sizes="100vw"
          className="cta-photo-inner object-cover object-center will-change-transform"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(23,28,25,0.88) 0%, rgba(23,28,25,0.68) 48%, rgba(23,28,25,0.42) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-360 px-6 py-24 lg:px-12 lg:py-32">
        <div className="max-w-3xl">
          <h2 className="cta-reveal text-[clamp(2.6rem,5.8vw,5.25rem)] font-medium leading-[1.0] tracking-[-0.035em] text-site-ivory">
            The future of construction is connected.
          </h2>
          <p className="cta-reveal mt-6 max-w-lg text-base leading-relaxed text-site-ivory/80 lg:text-lg">
            Discover a more coordinated way to manage projects, subcontractors
            and marketplace operations.
          </p>
          <div className="cta-reveal mt-10">
            <MagneticButton
              href="#platform"
              className="bg-site-ivory px-7 py-4 text-sm font-medium text-site-ink hover:bg-site-sage-soft"
            >
              Explore SiteOps
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
