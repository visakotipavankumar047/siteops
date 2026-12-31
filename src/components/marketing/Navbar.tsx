"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import { MagneticButton } from "./MagneticButton";

const NAV_LINKS = [
  { label: "Product", href: "#platform" },
  { label: "Solutions", href: "#teams" },
  { label: "How It Works", href: "#how-it-works" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const drawerLinksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    const linksWrap = drawerLinksRef.current;
    if (!drawer) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (menuOpen) {
      document.body.style.overflow = "hidden";
      if (prefersReduced) {
        gsap.set(drawer, { autoAlpha: 1, yPercent: 0 });
        if (linksWrap) gsap.set(linksWrap.children, { autoAlpha: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        drawer,
        { autoAlpha: 0, yPercent: -4 },
        { autoAlpha: 1, yPercent: 0, duration: 0.35, ease: "power3.out" }
      );
      if (linksWrap) {
        gsap.fromTo(
          linksWrap.children,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.06,
            delay: 0.08,
            ease: "power3.out",
          }
        );
      }
    } else {
      document.body.style.overflow = "";
      if (prefersReduced) {
        gsap.set(drawer, { autoAlpha: 0 });
        return;
      }
      gsap.to(drawer, {
        autoAlpha: 0,
        yPercent: -3,
        duration: 0.25,
        ease: "power2.in",
      });
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || menuOpen
            ? "bg-site-ivory/96 text-site-ink border-b border-site-rule backdrop-blur-md"
            : "bg-transparent text-site-ivory border-b border-site-ivory/15 on-dark"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-360 items-center justify-between px-6 lg:px-12">
          <Link
            href="/"
            className="flex items-center shrink-0"
            aria-label="SiteOps home"
            onClick={() => setMenuOpen(false)}
          >
            <Image
              src="/siteops-logo.png"
              alt="SiteOps"
              width={132}
              height={44}
              preload
              className={`h-8 w-auto object-contain transition-all duration-300 ${
                scrolled || menuOpen ? "" : "brightness-0 invert"
              }`}
            />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-10"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-opacity duration-200 hover:opacity-70 ${
                  scrolled ? "text-site-ink" : "text-site-ivory"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/login"
              className={`text-sm font-medium transition-opacity duration-200 hover:opacity-70 ${
                scrolled ? "text-site-ink" : "text-site-ivory"
              }`}
            >
              Sign in
            </Link>
            <MagneticButton
              href="#capabilities"
              className={`px-5 py-2.5 text-sm font-medium border transition-colors ${
                scrolled
                  ? "bg-site-forest text-site-ivory border-site-forest hover:bg-site-forest-deep"
                  : "bg-site-ivory text-site-ink border-site-ivory hover:bg-site-sage-soft"
              }`}
            >
              Explore Platform
            </MagneticButton>
          </div>

          <button
            type="button"
            className="md:hidden inline-flex h-10 w-10 items-center justify-center"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <div
        id="mobile-nav-drawer"
        ref={drawerRef}
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 bg-site-ivory text-site-ink pt-28 px-6 pb-10 flex flex-col justify-between md:hidden ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none opacity-0"
        }`}
      >
        <div ref={drawerLinksRef} className="flex flex-col border-t border-site-rule">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-baseline justify-between border-b border-site-rule py-6 text-3xl font-normal tracking-tight text-site-ink"
            >
              <span>{link.label}</span>
              <span className="font-mono text-xs text-site-ink-muted">
                0{idx + 1}
              </span>
            </a>
          ))}
          <div className="mt-8 flex flex-col gap-3">
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center border border-site-rule bg-site-white px-6 py-4 text-base font-medium text-site-ink"
            >
              Sign in
            </Link>
            <a
              href="#capabilities"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center bg-site-forest px-6 py-4 text-base font-medium text-site-ivory"
            >
              Explore Platform
            </a>
          </div>
        </div>

        <p className="text-sm text-site-ink-muted">
          Construction marketplace operations workspace.
        </p>
      </div>
    </>
  );
}
