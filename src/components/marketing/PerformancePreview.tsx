"use client";

import { useMemo, useState } from "react";
import { Search, Check, Clock, ArrowUpDown } from "lucide-react";

interface SubcontractorRow {
  id: string;
  firm: string;
  trade: "Steel" | "Timber" | "Electrical" | "Facade";
  city: string;
  availability: string;
  status: "Verified" | "In review";
}

const SAMPLE_DATA: SubcontractorRow[] = [
  { id: "s1", firm: "Alpen Steel Works", trade: "Steel", city: "Vienna", availability: "May 2026", status: "Verified" },
  { id: "s2", firm: "Nordic Timber Systems", trade: "Timber", city: "Munich", availability: "Available now", status: "Verified" },
  { id: "s3", firm: "Bauer Electrical GmbH", trade: "Electrical", city: "Berlin", availability: "Jun 2026", status: "In review" },
  { id: "s4", firm: "Keller Facade Engineering", trade: "Facade", city: "Zurich", availability: "Available now", status: "Verified" },
  { id: "s5", firm: "Donau Power Systems", trade: "Electrical", city: "Vienna", availability: "May 2026", status: "Verified" },
  { id: "s6", firm: "Rheinland Glazing Co.", trade: "Facade", city: "Cologne", availability: "Jul 2026", status: "In review" },
];

const TRADE_FILTERS: Array<"All" | SubcontractorRow["trade"]> = [
  "All",
  "Steel",
  "Timber",
  "Electrical",
  "Facade",
];

export function PerformancePreview() {
  const [query, setQuery] = useState("");
  const [trade, setTrade] = useState<"All" | SubcontractorRow["trade"]>("All");
  const [selectedId, setSelectedId] = useState<string>("s2");
  const [verifiedIds, setVerifiedIds] = useState<Record<string, boolean>>({});
  const [sortAsc, setSortAsc] = useState(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAMPLE_DATA.filter((row) => {
      const matchesTrade = trade === "All" || row.trade === trade;
      const matchesQuery =
        !q ||
        row.firm.toLowerCase().includes(q) ||
        row.city.toLowerCase().includes(q) ||
        row.trade.toLowerCase().includes(q);
      return matchesTrade && matchesQuery;
    }).sort((a, b) =>
      sortAsc ? a.firm.localeCompare(b.firm) : b.firm.localeCompare(a.firm)
    );
  }, [query, trade, sortAsc]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!filtered.length) return;
    const currentIndex = filtered.findIndex((r) => r.id === selectedId);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = filtered[(currentIndex + 1) % filtered.length];
      setSelectedId(next.id);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const prev =
        filtered[(currentIndex - 1 + filtered.length) % filtered.length];
      setSelectedId(prev.id);
    } else if (event.key === "Enter" && selectedId) {
      setVerifiedIds((prev) => ({ ...prev, [selectedId]: true }));
    }
  };

  return (
    <section className="relative bg-site-ivory-warm py-24 lg:py-36 border-b border-site-rule">
      <div className="mx-auto max-w-360 px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end mb-14">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.03em] text-site-ink">
              Less waiting.
              <br />
              <span className="text-site-forest">More working.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-site-ink-muted max-w-md lg:ml-auto">
              Every daily interaction—searching rosters, filtering trades,
              navigating with a keyboard and approving documents—is built to
              feel immediate.
            </p>
          </div>
        </div>

        {/* Miniature interactive marketing demo */}
        <div
          onKeyDown={handleKeyDown}
          className="border border-site-rule bg-site-white"
        >
          {/* Controls bar */}
          <div className="flex flex-col gap-4 border-b border-site-rule p-5 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-site-ink-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by firm, trade or city"
                aria-label="Search sample subcontractors"
                className="w-full border border-site-rule bg-site-ivory py-2 pl-9 pr-3 text-sm text-site-ink placeholder:text-site-ink-muted/70 focus-visible:outline-2 focus-visible:outline-site-forest"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {TRADE_FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTrade(item)}
                  className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                    trade === item
                      ? "bg-site-forest text-site-ivory border-site-forest"
                      : "bg-site-ivory text-site-ink-muted border-site-rule hover:text-site-ink"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive compact table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-150">
              <thead>
                <tr className="border-b border-site-rule bg-site-ivory/60 text-xs text-site-ink-muted">
                  <th className="py-3 px-5 font-medium">
                    <button
                      type="button"
                      onClick={() => setSortAsc((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 hover:text-site-ink cursor-pointer"
                    >
                      <span>Subcontractor</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="py-3 px-5 font-medium">Trade</th>
                  <th className="py-3 px-5 font-medium">Region</th>
                  <th className="py-3 px-5 font-medium">Availability</th>
                  <th className="py-3 px-5 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-10 px-5 text-center text-sm text-site-ink-muted"
                    >
                      No subcontractors match this filter.
                    </td>
                  </tr>
                ) : (
                  filtered.map((row) => {
                    const isSelected = row.id === selectedId;
                    const isVerified =
                      row.status === "Verified" || verifiedIds[row.id];
                    return (
                      <tr
                        key={row.id}
                        tabIndex={0}
                        onClick={() => setSelectedId(row.id)}
                        className={`border-b border-site-rule last:border-b-0 transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-site-sage-soft/45"
                            : "hover:bg-site-ivory/70"
                        }`}
                      >
                        <td className="py-3.5 px-5 text-sm font-medium text-site-ink">
                          {row.firm}
                        </td>
                        <td className="py-3.5 px-5 text-sm text-site-ink-muted">
                          {row.trade}
                        </td>
                        <td className="py-3.5 px-5 text-sm text-site-ink-muted">
                          {row.city}
                        </td>
                        <td className="py-3.5 px-5 text-sm text-site-ink">
                          {row.availability}
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          {isVerified ? (
                            <span className="inline-flex items-center gap-1 bg-site-sage-soft px-2.5 py-1 text-xs font-medium text-site-forest">
                              <Check className="h-3 w-3" />
                              Verified
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setVerifiedIds((prev) => ({
                                  ...prev,
                                  [row.id]: true,
                                }));
                              }}
                              className="inline-flex items-center gap-1 border border-site-forest px-2.5 py-1 text-xs font-medium text-site-forest hover:bg-site-forest hover:text-site-ivory transition-colors cursor-pointer"
                            >
                              <Clock className="h-3 w-3" />
                              Approve
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-site-rule bg-site-ivory px-5 py-3 text-xs text-site-ink-muted">
            <span>
              Interactive marketing preview using synthetic records.
            </span>
            <span className="font-mono">
              ↑ ↓ navigate · Enter approve
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
