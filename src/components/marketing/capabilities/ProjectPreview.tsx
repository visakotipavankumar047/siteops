const PHASES = [
  { name: "Site Enabling", span: "col-start-1 col-span-3", tone: "bg-site-sage" },
  { name: "Structural Steel", span: "col-start-2 col-span-5", tone: "bg-site-forest" },
  { name: "Facade & Envelope", span: "col-start-4 col-span-5", tone: "bg-site-ink" },
  { name: "MEP Commissioning", span: "col-start-7 col-span-4", tone: "bg-site-forest/75" },
];

export function ProjectPreview() {
  return (
    <div className="border border-site-rule bg-site-white p-6 lg:p-8 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-site-rule pb-4 mb-5">
          <div>
            <span className="text-sm font-semibold text-site-ink block">
              Northbridge Timber Wing
            </span>
            <span className="text-xs text-site-ink-muted">
              Workforce schedule &amp; trade handoffs
            </span>
          </div>
          <span className="font-mono text-xs text-site-ink-muted">
            02 / Timeline
          </span>
        </div>

        <div className="grid grid-cols-10 text-[11px] font-mono text-site-ink-muted pb-2 border-b border-site-rule">
          <span className="col-span-2">W12</span>
          <span className="col-span-2">W14</span>
          <span className="col-span-2">W16</span>
          <span className="col-span-2">W18</span>
          <span className="col-span-2 text-right">W20</span>
        </div>

        <div className="mt-5 space-y-5">
          {PHASES.map((phase) => (
            <div key={phase.name} className="space-y-1.5">
              <div className="flex justify-between text-xs font-medium text-site-ink">
                <span>{phase.name}</span>
              </div>
              <div className="grid grid-cols-10 bg-site-ivory h-8 border border-site-rule p-1">
                <div className={`${phase.span} ${phase.tone} h-full`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-6 text-xs text-site-ink-muted border-t border-site-rule pt-4">
        Align subcontractor mobilizations directly against project deadlines and dependencies.
      </p>
    </div>
  );
}
