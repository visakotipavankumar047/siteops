"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  strength?: number;
  "aria-label"?: string;
}

export function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  strength = 0.22,
  "aria-label": ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (event.clientY - (rect.top + rect.height / 2)) * strength;

    gsap.to(ref.current, {
      x,
      y,
      duration: 0.35,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.55,
      ease: "elastic.out(1, 0.5)",
      overwrite: "auto",
    });
  };

  const baseClass =
    "inline-flex items-center justify-center transition-colors duration-200 cursor-pointer " +
    className;

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block will-change-transform"
    >
      {href ? (
        <a href={href} onClick={onClick} className={baseClass} aria-label={ariaLabel}>
          {children}
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          className={baseClass}
          aria-label={ariaLabel}
        >
          {children}
        </button>
      )}
    </div>
  );
}
