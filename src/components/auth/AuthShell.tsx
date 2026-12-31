"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface QuoteItem {
  text: string;
  attribution: string;
  detail: string;
  image: string;
  alt: string;
}

const QUOTES: QuoteItem[] = [
  {
    text: "Great builds rarely stall in steel or concrete. They stall in the gaps between the people assembling them.",
    attribution: "SiteOps Field Monograph",
    detail: "01 / Coordination",
    image: "/images/hero-architecture.jpg",
    alt: "Contemporary concrete and steel commercial building in morning light",
  },
  {
    text: "When every trade, license and schedule lives in one calm record, the site moves with quiet precision.",
    attribution: "Operations Architecture",
    detail: "02 / Verification",
    image: "/images/team-project-managers.jpg",
    alt: "Construction project manager inspecting a sunlit concrete atrium",
  },
  {
    text: "Every hour saved chasing documents returns directly to craftsmanship on the ground.",
    attribution: "Marketplace Principles",
    detail: "03 / Execution",
    image: "/images/cta-future.jpg",
    alt: "Contemporary brutalist glass and concrete tower at twilight",
  },
];

interface AuthShellProps {
  children: ReactNode;
}

export function AuthShell({ children }: AuthShellProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeQuote = QUOTES[activeIndex];

  // Initial cinematic entrance + architectural grid draw
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".auth-photo-scale", {
          scale: 1.08,
          opacity: 0.7,
          duration: 1.15,
        })
          .from(
            ".auth-rule-h",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.85,
              stagger: 0.1,
            },
            0.15
          )
          .from(
            ".auth-form-in",
            {
              y: 22,
              opacity: 0,
              duration: 0.7,
              stagger: 0.08,
            },
            0.22
          );
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  // Smooth GSAP quote transition when switching slides
  useGSAP(
    () => {
      if (!quoteRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        quoteRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: "power3.out", overwrite: "auto" }
      );
    },
    { scope: containerRef, dependencies: [activeIndex] }
  );

  // Auto-advance quotes gently every 6.5s
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const timer = window.setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % QUOTES.length);
      }, 6500);
      return () => window.clearInterval(timer);
    },
    { scope: containerRef }
  );

  // Subtle interactive cursor parallax on the architectural panel
  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (!photoRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;

    gsap.to(photoRef.current, {
      x: nx * -18,
      y: ny * -14,
      duration: 0.6,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const handleMouseLeave = () => {
    if (!photoRef.current) return;
    gsap.to(photoRef.current, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  return (
    <div
      ref={containerRef}
      className="min-h-svh w-full grid grid-cols-1 lg:grid-cols-12 bg-site-ivory text-site-ink"
    >
      {/* Left: Interactive GSAP Architectural Quote Panel */}
      <aside
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="on-dark relative hidden lg:flex lg:col-span-6 xl:col-span-7 flex-col justify-between overflow-hidden bg-site-surface-dark text-site-ivory p-12 xl:p-16"
      >
        {/* Background parallax photograph */}
        <div
          ref={photoRef}
          className="absolute -inset-6 will-change-transform"
        >
          <Image
            key={activeQuote.image}
            src={activeQuote.image}
            alt={activeQuote.alt}
            fill
            preload
            sizes="(max-width: 1024px) 0vw, 58vw"
            className="auth-photo-scale object-cover object-center transition-opacity duration-700"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(155deg, rgba(23,28,25,0.78) 0%, rgba(23,28,25,0.58) 50%, rgba(23,28,25,0.92) 100%)",
            }}
          />
        </div>

        {/* Blueprint grid overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-70"
        />

        {/* Top row: SiteOps logo */}
        <div className="relative z-10 flex items-center justify-between">
          <Link href="/" aria-label="SiteOps home" className="inline-block">
            <Image
              src="/siteops-logo.png"
              alt="SiteOps"
              width={132}
              height={44}
              preload
              className="h-8 w-auto object-contain brightness-0 invert"
            />
          </Link>
          <Link
            href="/"
            className="text-xs font-medium text-site-ivory/75 hover:text-site-ivory transition-colors border-b border-site-ivory/30 pb-0.5"
          >
            Back to homepage
          </Link>
        </div>

        {/* Center/Bottom: Animated quote + interactive slide controls */}
        <div className="relative z-10 max-w-xl">
          <div
            aria-hidden="true"
            className="auth-rule-h h-px w-full bg-site-ivory/25 mb-8"
          />

          <div ref={quoteRef} key={activeQuote.detail} className="min-h-48">
            <p className="font-mono text-xs text-site-sage mb-5">
              {activeQuote.detail}
            </p>
            <blockquote className="text-[clamp(1.75rem,2.7vw,2.6rem)] font-normal leading-[1.18] tracking-[-0.025em] text-site-ivory">
              &ldquo;{activeQuote.text}&rdquo;
            </blockquote>
            <p className="mt-6 text-sm text-site-ivory/70">
              {activeQuote.attribution}
            </p>
          </div>

          <div
            aria-hidden="true"
            className="auth-rule-h h-px w-full bg-site-ivory/20 mt-10 mb-5"
          />

          {/* Interactive quote selector */}
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-3 flex-1">
              {QUOTES.map((q, idx) => (
                <button
                  key={q.detail}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show quote ${idx + 1}: ${q.detail}`}
                  aria-pressed={idx === activeIndex}
                  className="group flex-1 py-2 text-left cursor-pointer"
                >
                  <span
                    className={`block h-0.5 w-full transition-colors duration-300 ${
                      idx === activeIndex
                        ? "bg-site-sage"
                        : "bg-site-ivory/25 group-hover:bg-site-ivory/50"
                    }`}
                  />
                  <span
                    className={`mt-2 block font-mono text-[10px] transition-colors ${
                      idx === activeIndex
                        ? "text-site-ivory"
                        : "text-site-ivory/45 group-hover:text-site-ivory/75"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </button>
              ))}
            </div>
            <span className="font-mono text-[11px] text-site-ivory/50 shrink-0">
              Move cursor for depth
            </span>
          </div>
        </div>
      </aside>

      {/* Right: Clean editorial auth form column */}
      <main className="lg:col-span-6 xl:col-span-5 flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-16 lg:py-12">
        <div className="flex items-center justify-between lg:justify-end">
          <Link href="/" className="lg:hidden inline-block" aria-label="SiteOps home">
            <Image
              src="/siteops-logo.png"
              alt="SiteOps"
              width={120}
              height={40}
              preload
              className="h-7 w-auto object-contain"
            />
          </Link>
          <span className="text-xs font-medium text-site-forest bg-site-sage-soft px-2.5 py-1">
            Demo workspace access
          </span>
        </div>

        <div className="auth-form-in my-auto py-12 mx-auto w-full max-w-md">
          {children}
        </div>

        <div className="auth-form-in flex items-center justify-between text-xs text-site-ink-muted border-t border-site-rule pt-5">
          <span>SiteOps Platform</span>
          <span>No real credentials required</span>
        </div>
      </main>
    </div>
  );
}
