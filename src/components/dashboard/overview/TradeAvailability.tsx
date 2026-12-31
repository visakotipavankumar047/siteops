import type { TradeAvailabilityRow } from "@/data/dashboard-overview";

interface TradeAvailabilityProps {
  trades: TradeAvailabilityRow[];
}

const TONE_CLASS: Record<TradeAvailabilityRow["capacityNote"], string> = {
  Constrained: "text-site-danger bg-site-danger-soft",
  Tight: "text-site-ink bg-site-ivory-warm border border-site-rule",
  Balanced: "text-site-forest bg-site-sage-soft/70",
  Available: "text-site-forest bg-site-sage-soft",
};

export function TradeAvailability({ trades }: TradeAvailabilityProps) {
  return (
    <section
      aria-labelledby="trades-heading"
      className="ov-item border border-site-rule bg-site-white p-5 flex flex-col justify-between h-full"
    >
      <div>
        <div className="border-b border-site-rule pb-4 mb-5">
          <h2 id="trades-heading" className="text-sm font-semibold text-site-ink">
            Subcontractor availability
          </h2>
          <p className="text-xs text-site-ink-muted mt-0.5">
            Available vs total verified firms by trade
          </p>
        </div>

        <ul className="space-y-3.5">
          {trades.map((row) => {
            const pct = Math.round((row.available / row.total) * 100);
            return (
              <li key={row.trade}>
                <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                  <span className="font-medium text-site-ink">{row.trade}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-site-ink-muted tabular-nums">
                      {row.available} / {row.total}
                    </span>
                    <span
                      className={`text-[10px] font-medium px-1.5 py-0.5 ${
                        TONE_CLASS[row.capacityNote]
                      }`}
                    >
                      {row.capacityNote}
                    </span>
                  </div>
                </div>
                <div className="h-2 w-full bg-site-ivory-warm border border-site-rule">
                  <div
                    className={`h-full ${
                      row.capacityNote === "Constrained"
                        ? "bg-site-danger/75"
                        : "bg-site-forest"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
