"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface FilterSelectOption {
  value: string;
  label: string;
}

interface FilterSelectProps {
  label: string;
  value: string;
  options: FilterSelectOption[];
  onChange: (value: string) => void;
  minWidthClass?: string;
}

export function FilterSelect({
  label,
  value,
  options,
  onChange,
  minWidthClass = "min-w-40",
}: FilterSelectProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      0,
      options.findIndex((o) => o.value === value)
    )
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const labelId = useId();

  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) => (prev + 1) % options.length);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        const option = options[activeIndex];
        if (option) {
          onChange(option.value);
          setOpen(false);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open, activeIndex, onChange, options]);

  const handleToggle = () => {
    if (!open) {
      const idx = options.findIndex((o) => o.value === value);
      setActiveIndex(idx >= 0 ? idx : 0);
    }
    setOpen((prev) => !prev);
  };

  return (
    <div ref={rootRef} className="relative inline-flex items-center gap-2">
      <span id={labelId} className="text-xs font-medium text-site-ink-muted">
        {label}
      </span>

      <div className="relative">
        <button
          type="button"
          onClick={handleToggle}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-labelledby={`${labelId} ${listId}-btn`}
          id={`${listId}-btn`}
          className={`inline-flex h-9 items-center justify-between gap-3 border bg-site-white px-3 text-xs font-medium text-site-ink transition-colors duration-150 cursor-pointer ${minWidthClass} ${
            open
              ? "border-site-forest ring-2 ring-site-forest/15"
              : "border-site-rule hover:border-site-forest/60"
          }`}
        >
          <span className="truncate">{selected?.label}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 shrink-0 text-site-ink-muted transition-transform duration-150 ${
              open ? "rotate-180 text-site-forest" : ""
            }`}
            strokeWidth={1.75}
          />
        </button>

        {open && (
          <ul
            id={listId}
            role="listbox"
            aria-labelledby={labelId}
            className="absolute left-0 top-full z-40 mt-1.5 min-w-full w-max max-h-64 overflow-y-auto border border-site-rule bg-site-white py-1 shadow-[0_12px_28px_rgba(23,28,25,0.10)]"
          >
            {options.map((option, idx) => {
              const isSelected = option.value === value;
              const isHighlighted = idx === activeIndex;
              return (
                <li key={option.value} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      onChange(option.value);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-4 px-3 py-2 text-left text-xs transition-colors duration-100 cursor-pointer ${
                      isSelected
                        ? "bg-site-sage-soft/70 font-medium text-site-forest"
                        : isHighlighted
                          ? "bg-site-ivory text-site-ink"
                          : "text-site-ink hover:bg-site-ivory"
                    }`}
                  >
                    <span className="whitespace-nowrap">{option.label}</span>
                    {isSelected && (
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-site-forest"
                        strokeWidth={2}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
