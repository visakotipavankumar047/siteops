import { MapPin, Check } from "lucide-react";

const FIRMS = [
  {
    name: "Nordic Timber Systems",
    trade: "Mass Timber & Glulam",
    city: "Munich",
    availability: "Available May",
    crew: "18 specialists",
    verified: true,
  },
  {
    name: "Keller Facade Engineering",
    trade: "Curtain Wall & Glazing",
    city: "Zurich",
    availability: "Available Now",
    crew: "24 specialists",
    verified: true,
  },
  {
    name: "Alpen Steel Works",
    trade: "Structural Steel",
    city: "Vienna",
    availability: "Booked til Jun",
    crew: "32 specialists",
    verified: true,
  },
];

export function SubcontractorPreview() {
  return (
    <div className="border border-site-rule bg-site-white p-6 lg:p-8 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-site-rule pb-4 mb-5">
          <span className="text-sm font-semibold text-site-ink">
            Directory profiles
          </span>
          <span className="font-mono text-xs text-site-ink-muted">
            01 / Roster
          </span>
        </div>

        <div className="space-y-3">
          {FIRMS.map((firm) => (
            <div
              key={firm.name}
              className="border border-site-rule bg-site-ivory p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-site-ink">
                    {firm.name}
                  </p>
                  {firm.verified && (
                    <span className="inline-flex items-center gap-1 bg-site-sage-soft px-1.5 py-0.5 text-[11px] font-medium text-site-forest">
                      <Check className="h-3 w-3" />
                      Verified
                    </span>
                  )}
                </div>
                <p className="text-xs text-site-ink-muted mt-1">
                  {firm.trade} · {firm.crew}
                </p>
              </div>
              <div className="sm:text-right shrink-0">
                <p className="text-xs font-medium text-site-forest">
                  {firm.availability}
                </p>
                <p className="text-[11px] text-site-ink-muted inline-flex items-center gap-1 mt-0.5">
                  <MapPin className="h-3 w-3" />
                  {firm.city}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-6 text-xs text-site-ink-muted border-t border-site-rule pt-4">
        Compare trade certifications, crew capacity and regional availability side by side.
      </p>
    </div>
  );
}
