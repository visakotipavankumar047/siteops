const CRITERIA = [
  { label: "Trade", value: "High Voltage Electrical" },
  { label: "Region", value: "Within 60 km of Vienna" },
  { label: "Window", value: "May 12 – Jul 28" },
];

const MATCHES = [
  { name: "Bauer Electrical GmbH", fit: "Strong fit", tags: ["Licensed", "Available", "Commercial"] },
  { name: "Donau Power Systems", fit: "Strong fit", tags: ["Licensed", "32 km", "Hospitality"] },
  { name: "SüdTech Installations", fit: "Partial fit", tags: ["Reviewing date", "Commercial"] },
];

export function MatchingPreview() {
  return (
    <div className="border border-site-rule bg-site-white p-6 lg:p-8 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-site-rule pb-4 mb-5">
          <span className="text-sm font-semibold text-site-ink">
            Requirement matching
          </span>
          <span className="font-mono text-xs text-site-ink-muted">
            03 / Match
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-5">
          {CRITERIA.map((c) => (
            <div key={c.label} className="bg-site-ivory-warm border border-site-rule p-3">
              <p className="text-[11px] text-site-ink-muted">{c.label}</p>
              <p className="text-xs font-medium text-site-ink mt-0.5">{c.value}</p>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          {MATCHES.map((m) => (
            <div
              key={m.name}
              className="border border-site-rule p-4 flex items-center justify-between gap-4"
            >
              <div>
                <p className="text-sm font-medium text-site-ink">{m.name}</p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {m.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2 py-0.5 bg-site-ivory border border-site-rule text-site-ink-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <span
                className={`text-xs font-medium px-2.5 py-1 shrink-0 ${
                  m.fit === "Strong fit"
                    ? "bg-site-forest text-site-ivory"
                    : "bg-site-ivory-warm text-site-ink-muted"
                }`}
              >
                {m.fit}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-6 text-xs text-site-ink-muted border-t border-site-rule pt-4">
        Shortlist subcontractors against live project constraints instead of cold spreadsheets.
      </p>
    </div>
  );
}
