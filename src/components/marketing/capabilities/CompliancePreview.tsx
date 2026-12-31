import { ShieldCheck, AlertTriangle } from "lucide-react";

const DOCS = [
  { doc: "Commercial Liability Policy", firm: "Nordic Timber", expiry: "Valid · Nov 2027", ok: true },
  { doc: "Height Safety Certification", firm: "Keller Facade", expiry: "Valid · Aug 2027", ok: true },
  { doc: "Crane Operator License", firm: "Alpen Steel", expiry: "Renews in 14 days", ok: false },
  { doc: "ISO 45001 Safety Audit", firm: "Bauer Electrical", expiry: "Valid · Jan 2028", ok: true },
];

export function CompliancePreview() {
  return (
    <div className="border border-site-rule bg-site-white p-6 lg:p-8 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-site-rule pb-4 mb-5">
          <span className="text-sm font-semibold text-site-ink">
            Compliance register
          </span>
          <span className="font-mono text-xs text-site-ink-muted">
            05 / Verify
          </span>
        </div>

        <div className="border border-site-rule divide-y divide-site-rule">
          {DOCS.map((item) => (
            <div key={item.doc} className="p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                {item.ok ? (
                  <ShieldCheck className="h-4 w-4 text-site-forest shrink-0" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-site-danger shrink-0" />
                )}
                <div className="min-w-0">
                  <p className="text-sm font-medium text-site-ink truncate">
                    {item.doc}
                  </p>
                  <p className="text-xs text-site-ink-muted">{item.firm}</p>
                </div>
              </div>
              <span
                className={`text-xs font-medium shrink-0 px-2.5 py-1 ${
                  item.ok
                    ? "bg-site-sage-soft text-site-forest"
                    : "bg-site-danger-soft text-site-danger"
                }`}
              >
                {item.expiry}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-6 text-xs text-site-ink-muted border-t border-site-rule pt-4">
        Spot expiring credentials early before they block crew mobilization on site.
      </p>
    </div>
  );
}
