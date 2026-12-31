const TRADE_ALLOCATION = [
  { trade: "Structural Steel", allocated: 88, label: "High demand" },
  { trade: "Mass Timber", allocated: 64, label: "Balanced" },
  { trade: "Electrical & HV", allocated: 92, label: "Tight capacity" },
  { trade: "Facade & Glazing", allocated: 58, label: "Open slots" },
];

export function AnalyticsPreview() {
  return (
    <div className="border border-site-rule bg-site-white p-6 lg:p-8 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-site-rule pb-4 mb-5">
          <span className="text-sm font-semibold text-site-ink">
            Capacity &amp; bottlenecks
          </span>
          <span className="font-mono text-xs text-site-ink-muted">
            06 / Signals
          </span>
        </div>

        <p className="text-xs text-site-ink-muted mb-5">
          Illustrative regional utilization snapshot
        </p>

        <div className="space-y-5">
          {TRADE_ALLOCATION.map((row) => (
            <div key={row.trade}>
              <div className="flex items-baseline justify-between text-xs mb-2">
                <span className="font-medium text-site-ink">
                  {row.trade}
                </span>
                <span className="text-site-ink-muted">{row.label}</span>
              </div>
              <div className="h-3 w-full bg-site-ivory-warm border border-site-rule">
                <div
                  className={`h-full ${
                    row.allocated > 85
                      ? "bg-site-forest"
                      : "bg-site-sage"
                  }`}
                  style={{ width: `${row.allocated}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-6 text-xs text-site-ink-muted border-t border-site-rule pt-4">
        See trade bottlenecks and verification lag across active projects at a glance.
      </p>
    </div>
  );
}
