import { Check, Circle, Clock } from "lucide-react";

const STEPS = [
  {
    title: "Company registration & trade scope",
    owner: "Subcontractor submitted",
    status: "done",
  },
  {
    title: "General liability & workers insurance",
    owner: "Document uploaded",
    status: "done",
  },
  {
    title: "Safety policy & site induction review",
    owner: "Awaiting ops sign-off",
    status: "active",
  },
  {
    title: "Approved for marketplace assignment",
    owner: "Unlocks project matching",
    status: "pending",
  },
];

export function OnboardingPreview() {
  return (
    <div className="border border-site-rule bg-site-white p-6 lg:p-8 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-site-rule pb-4 mb-5">
          <div>
            <span className="text-sm font-semibold text-site-ink block">
              Onboarding dossier
            </span>
            <span className="text-xs text-site-ink-muted">
              Rheinland Glazing Co.
            </span>
          </div>
          <span className="font-mono text-xs text-site-ink-muted">
            04 / Intake
          </span>
        </div>

        <ol className="divide-y divide-site-rule border border-site-rule">
          {STEPS.map((step) => (
            <li
              key={step.title}
              className={`flex items-start gap-4 p-4 ${
                step.status === "active" ? "bg-site-sage-soft/55" : "bg-site-white"
              }`}
            >
              <span className="mt-0.5 shrink-0">
                {step.status === "done" && (
                  <span className="flex h-5 w-5 items-center justify-center bg-site-forest text-site-ivory">
                    <Check className="h-3 w-3" />
                  </span>
                )}
                {step.status === "active" && (
                  <span className="flex h-5 w-5 items-center justify-center border border-site-forest text-site-forest">
                    <Clock className="h-3 w-3" />
                  </span>
                )}
                {step.status === "pending" && (
                  <span className="flex h-5 w-5 items-center justify-center text-site-ink-muted/50">
                    <Circle className="h-3.5 w-3.5" />
                  </span>
                )}
              </span>
              <div>
                <p className="text-sm font-medium text-site-ink">
                  {step.title}
                </p>
                <p className="text-xs text-site-ink-muted mt-0.5">
                  {step.owner}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-6 text-xs text-site-ink-muted border-t border-site-rule pt-4">
        Every firm moves through one repeatable intake workflow from registration to approval.
      </p>
    </div>
  );
}
