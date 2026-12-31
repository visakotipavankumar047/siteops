"use client";

import { useState } from "react";
import { Check, Download, RotateCcw, ShieldAlert } from "lucide-react";
import { FilterSelect } from "@/components/ui/FilterSelect";
import {
  DEFAULT_WEIGHTS,
  useSettingsStore,
  type MatchingWeights,
} from "@/store/settings-store";
import { DEFAULT_COMPLIANCE_RULES } from "@/data/compliance";
import { generateProjects, exportProjectsListCsv } from "@/data/projects";
import { generateSubcontractors, exportSubcontractorsCsv } from "@/data/subcontractors";

const SECTIONS = [
  "My Profile",
  "Workspace",
  "Team & Members",
  "Roles & Permissions",
  "Marketplace Preferences",
  "Compliance Rules",
  "Notifications",
  "Appearance",
  "Language & Region",
  "Integrations",
  "Security",
  "Data Management",
] as const;

type SectionKey = (typeof SECTIONS)[number];

const DEMO_MEMBERS = [
  { name: "Elena Hartman", email: "elena@siteops-demo.com", role: "Workspace Administrator", dept: "Operations", status: "Active", lastActive: "Today" },
  { name: "Lukas Weber", email: "lukas@siteops-demo.com", role: "Operations Manager", dept: "Matching", status: "Active", lastActive: "2 hrs ago" },
  { name: "Miriam Schulz", email: "miriam@siteops-demo.com", role: "Compliance Reviewer", dept: "Compliance", status: "Active", lastActive: "Yesterday" },
  { name: "Felix Hoffmann", email: "felix@siteops-demo.com", role: "Project Manager", dept: "Delivery", status: "Invited", lastActive: "—" },
];

const ROLES = [
  "Workspace Administrator",
  "Operations Manager",
  "Project Manager",
  "Compliance Reviewer",
  "Viewer",
];

const PERMISSIONS = [
  "View and manage projects",
  "Manage subcontractors",
  "Confirm assignments",
  "Review documents",
  "Approve onboarding",
  "Access analytics",
  "Manage workspace settings",
];

const INTEGRATIONS = [
  { name: "Cloud Storage", desc: "Connect S3 or SharePoint for document archival.", status: "Demo placeholder" },
  { name: "Email Delivery", desc: "Automated onboarding and compliance reminders.", status: "Backend required" },
  { name: "Construction ERP", desc: "Sync project cost codes and schedules.", status: "Unavailable" },
  { name: "Calendar Sync", desc: "Publish mobilization milestones to team calendars.", status: "Demo placeholder" },
  { name: "Document Verification", desc: "Automated registry and insurance checks.", status: "Backend required" },
];

export function SettingsWorkspace() {
  const store = useSettingsStore();
  const [section, setSection] = useState<SectionKey>("My Profile");
  const [notice, setNotice] = useState<string | null>(null);
  const [rules, setRules] = useState(DEFAULT_COMPLIANCE_RULES);
  const [members, setMembers] = useState(DEMO_MEMBERS);
  const [inviteEmail, setInviteEmail] = useState("");
  const [weightsDraft, setWeightsDraft] = useState<MatchingWeights>(
    store.matching.weights
  );
  const [permMatrix, setPermMatrix] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    ROLES.forEach((role, rIdx) => {
      PERMISSIONS.forEach((perm, pIdx) => {
        init[`${role}:${perm}`] = rIdx === 0 || (rIdx === 1 && pIdx < 6) || (rIdx === 2 && pIdx < 3) || (rIdx === 3 && (pIdx === 3 || pIdx === 4)) || (rIdx === 4 && pIdx === 5);
      });
    });
    return init;
  });

  const flash = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice((p) => (p === msg ? null : p)), 3000);
  };

  const weightTotal =
    weightsDraft.trade +
    weightsDraft.availability +
    weightsDraft.location +
    weightsDraft.compliance +
    weightsDraft.experience;

  return (
    <div className="p-5 sm:p-6 lg:p-8 max-w-360 mx-auto space-y-5">
      <header className="border-b border-site-rule pb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-site-forest mb-1.5">
            Workspace Configuration
          </p>
          <h1 className="text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium tracking-[-0.03em] text-site-ink">
            Settings
          </h1>
          <p className="mt-1 text-sm text-site-ink-muted">
            Manage profile, workspace branding, matching weights, notifications and preferences.
          </p>
        </div>

        {notice && (
          <div role="status" className="inline-flex items-center gap-1.5 bg-site-sage-soft text-site-forest px-3 py-1.5 text-xs font-medium">
            <Check className="h-3.5 w-3.5" />
            <span>{notice}</span>
          </div>
        )}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Secondary Settings Sidebar */}
        <nav
          aria-label="Settings sections"
          className="lg:col-span-3 border border-site-rule bg-site-white divide-y divide-site-rule/60"
        >
          {SECTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSection(s)}
              aria-current={section === s ? "page" : undefined}
              className={`w-full text-left px-4 py-2.5 text-xs transition-colors cursor-pointer ${
                section === s
                  ? "bg-site-forest text-site-ivory font-medium"
                  : "text-site-ink-muted hover:bg-site-ivory hover:text-site-ink"
              }`}
            >
              {s}
            </button>
          ))}
        </nav>

        {/* Active Settings Content */}
        <section className="lg:col-span-9 border border-site-rule bg-site-white p-6 space-y-6">
          <div className="border-b border-site-rule pb-4">
            <h2 className="text-base font-semibold text-site-ink">{section}</h2>
          </div>

          {section === "My Profile" && (
            <div className="space-y-4 max-w-xl text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="font-medium text-site-ink block mb-1">Full name</span>
                  <input
                    value={store.profile.name}
                    onChange={(e) => store.updateProfile({ name: e.target.value })}
                    className="h-9 w-full border border-site-rule bg-site-ivory px-3"
                  />
                </label>
                <label className="block">
                  <span className="font-medium text-site-ink block mb-1">Email</span>
                  <input
                    type="email"
                    value={store.profile.email}
                    onChange={(e) => store.updateProfile({ email: e.target.value })}
                    className="h-9 w-full border border-site-rule bg-site-ivory px-3"
                  />
                </label>
                <label className="block">
                  <span className="font-medium text-site-ink block mb-1">Job title</span>
                  <input
                    value={store.profile.title}
                    onChange={(e) => store.updateProfile({ title: e.target.value })}
                    className="h-9 w-full border border-site-rule bg-site-ivory px-3"
                  />
                </label>
                <label className="block">
                  <span className="font-medium text-site-ink block mb-1">Phone</span>
                  <input
                    value={store.profile.phone}
                    onChange={(e) => store.updateProfile({ phone: e.target.value })}
                    className="h-9 w-full border border-site-rule bg-site-ivory px-3"
                  />
                </label>
              </div>
              <button
                type="button"
                onClick={() => flash("Profile preferences saved locally.")}
                className="bg-site-forest px-4 py-2 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          )}

          {section === "Workspace" && (
            <div className="space-y-4 max-w-xl text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="font-medium text-site-ink block mb-1">Organization name</span>
                  <input
                    value={store.workspace.name}
                    onChange={(e) => store.updateWorkspace({ name: e.target.value })}
                    className="h-9 w-full border border-site-rule bg-site-ivory px-3"
                  />
                </label>
                <label className="block">
                  <span className="font-medium text-site-ink block mb-1">Workspace ID</span>
                  <input
                    value={store.workspace.id}
                    readOnly
                    className="h-9 w-full border border-site-rule bg-site-ivory-warm px-3 font-mono text-site-ink-muted"
                  />
                </label>
                <label className="block">
                  <span className="font-medium text-site-ink block mb-1">Office location</span>
                  <input
                    value={store.workspace.office}
                    onChange={(e) => store.updateWorkspace({ office: e.target.value })}
                    className="h-9 w-full border border-site-rule bg-site-ivory px-3"
                  />
                </label>
                <label className="block">
                  <span className="font-medium text-site-ink block mb-1">Operating region</span>
                  <input
                    value={store.workspace.region}
                    onChange={(e) => store.updateWorkspace({ region: e.target.value })}
                    className="h-9 w-full border border-site-rule bg-site-ivory px-3"
                  />
                </label>
              </div>
              <label className="block">
                <span className="font-medium text-site-ink block mb-1">Description</span>
                <textarea
                  rows={2}
                  value={store.workspace.description}
                  onChange={(e) => store.updateWorkspace({ description: e.target.value })}
                  className="w-full border border-site-rule bg-site-ivory p-3"
                />
              </label>
              <button
                type="button"
                onClick={() => flash("Workspace details saved locally.")}
                className="bg-site-forest px-4 py-2 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          )}

          {section === "Team & Members" && (
            <div className="space-y-4 text-xs">
              <div className="flex flex-wrap gap-2">
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="colleague@company.example.invalid"
                  className="h-9 flex-1 min-w-52 border border-site-rule bg-site-ivory px-3"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!inviteEmail.trim()) return;
                    setMembers((p) => [
                      ...p,
                      {
                        name: inviteEmail.split("@")[0],
                        email: inviteEmail.trim(),
                        role: "Viewer",
                        dept: "Operations",
                        status: "Invited",
                        lastActive: "—",
                      },
                    ]);
                    setInviteEmail("");
                    flash("Simulated invitation recorded locally (no email sent).");
                  }}
                  className="bg-site-forest px-4 py-2 font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
                >
                  Invite Member
                </button>
              </div>

              <div className="overflow-x-auto border border-site-rule">
                <table className="w-full text-left border-collapse min-w-160">
                  <thead className="bg-site-ivory border-b border-site-rule text-[11px] text-site-ink-muted">
                    <tr>
                      <th className="px-4 py-2.5 font-medium">Name</th>
                      <th className="px-4 py-2.5 font-medium">Role</th>
                      <th className="px-4 py-2.5 font-medium">Department</th>
                      <th className="px-4 py-2.5 font-medium">Status</th>
                      <th className="px-4 py-2.5 font-medium">Last active</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-site-rule">
                    {members.map((m) => (
                      <tr key={m.email}>
                        <td className="px-4 py-2.5">
                          <p className="font-medium text-site-ink">{m.name}</p>
                          <p className="text-[10px] text-site-ink-muted">{m.email}</p>
                        </td>
                        <td className="px-4 py-2.5 text-site-ink-muted">{m.role}</td>
                        <td className="px-4 py-2.5 text-site-ink-muted">{m.dept}</td>
                        <td className="px-4 py-2.5">
                          <span className="px-2 py-0.5 bg-site-sage-soft text-site-forest text-[10px] font-medium">
                            {m.status}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 font-mono text-[11px] text-site-ink-muted">{m.lastActive}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {section === "Roles & Permissions" && (
            <div className="space-y-4 text-xs">
              <p className="text-site-ink-muted">
                Demonstration permission matrix only — not enforced by a backend server.
              </p>
              <div className="overflow-x-auto border border-site-rule">
                <table className="w-full text-left border-collapse min-w-180">
                  <thead className="bg-site-ivory border-b border-site-rule text-[11px] text-site-ink-muted">
                    <tr>
                      <th className="px-4 py-2.5 font-medium">Permission</th>
                      {ROLES.map((r) => (
                        <th key={r} className="px-3 py-2.5 font-medium text-center">{r}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-site-rule">
                    {PERMISSIONS.map((perm) => (
                      <tr key={perm}>
                        <td className="px-4 py-2.5 font-medium text-site-ink">{perm}</td>
                        {ROLES.map((role) => {
                          const key = `${role}:${perm}`;
                          return (
                            <td key={role} className="px-3 py-2.5 text-center">
                              <input
                                type="checkbox"
                                checked={Boolean(permMatrix[key])}
                                onChange={() =>
                                  setPermMatrix((p) => ({ ...p, [key]: !p[key] }))
                                }
                                aria-label={`${role} — ${perm}`}
                                className="accent-site-forest cursor-pointer"
                              />
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {section === "Marketplace Preferences" && (
            <div className="space-y-5 max-w-xl text-xs">
              <p className="text-site-ink-muted">
                Adjust deterministic matching weights. Total must equal 100%.
              </p>

              {(Object.keys(weightsDraft) as Array<keyof MatchingWeights>).map((key) => (
                <div key={key} className="space-y-1">
                  <div className="flex justify-between">
                    <span className="capitalize font-medium text-site-ink">{key}</span>
                    <span className="font-mono text-site-forest">{weightsDraft[key]}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={60}
                    step={5}
                    value={weightsDraft[key]}
                    onChange={(e) =>
                      setWeightsDraft((p) => ({ ...p, [key]: Number(e.target.value) }))
                    }
                    className="w-full accent-site-forest"
                  />
                </div>
              ))}

              <div className="flex items-center justify-between border-t border-site-rule pt-4">
                <span className={`font-mono font-semibold ${weightTotal === 100 ? "text-site-forest" : "text-site-danger"}`}>
                  Total: {weightTotal}%
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setWeightsDraft(DEFAULT_WEIGHTS);
                      store.updateMatching({ weights: DEFAULT_WEIGHTS });
                      flash("Reset matching weights to defaults.");
                    }}
                    className="inline-flex items-center gap-1 border border-site-rule px-3 py-2 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset</span>
                  </button>
                  <button
                    type="button"
                    disabled={weightTotal !== 100}
                    onClick={() => {
                      store.updateMatching({ weights: weightsDraft });
                      flash("Matching weights saved.");
                    }}
                    className="bg-site-forest px-4 py-2 font-medium text-site-ivory disabled:opacity-40 cursor-pointer"
                  >
                    Save Weights
                  </button>
                </div>
              </div>
            </div>
          )}

          {section === "Compliance Rules" && (
            <div className="space-y-3 text-xs">
              <p className="text-site-ink-muted">
                Configurable demonstration rules — not legal compliance advice.
              </p>
              <div className="divide-y divide-site-rule border border-site-rule">
                {rules.map((r) => (
                  <div key={r.id} className="px-4 py-3 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-site-ink">{r.docType}</p>
                      <p className="text-site-ink-muted">{r.trade} · {r.expiryWindowDays}d alert window</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={r.mandatory}
                      onChange={() =>
                        setRules((prev) =>
                          prev.map((x) =>
                            x.id === r.id ? { ...x, mandatory: !x.mandatory } : x
                          )
                        )
                      }
                      className="accent-site-forest cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {section === "Notifications" && (
            <div className="overflow-x-auto border border-site-rule text-xs">
              <table className="w-full text-left border-collapse min-w-120">
                <thead className="bg-site-ivory border-b border-site-rule text-[11px] text-site-ink-muted">
                  <tr>
                    <th className="px-4 py-2.5 font-medium">Event</th>
                    <th className="px-4 py-2.5 font-medium text-center">In-app</th>
                    <th className="px-4 py-2.5 font-medium text-center">Email (simulated)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-site-rule">
                  {Object.entries(store.notifications).map(([key, val]) => (
                    <tr key={key}>
                      <td className="px-4 py-2.5 text-site-ink">{key}</td>
                      <td className="px-4 py-2.5 text-center">
                        <input
                          type="checkbox"
                          checked={val.inApp}
                          onChange={() => store.toggleNotification(key, "inApp")}
                          className="accent-site-forest cursor-pointer"
                        />
                      </td>
                      <td className="px-4 py-2.5 text-center">
                        <input
                          type="checkbox"
                          checked={val.email}
                          onChange={() => store.toggleNotification(key, "email")}
                          className="accent-site-forest cursor-pointer"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {section === "Appearance" && (
            <div className="space-y-5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(["light", "dark", "system"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      store.updateAppearance({ theme: t });
                      flash(`Theme preference set to ${t} (saved locally).`);
                    }}
                    className={`border p-4 text-left capitalize cursor-pointer ${
                      store.appearance.theme === t
                        ? "border-site-forest bg-site-sage-soft/55"
                        : "border-site-rule bg-site-ivory"
                    }`}
                  >
                    <p className="font-semibold text-site-ink">{t} mode</p>
                    <p className="text-[11px] text-site-ink-muted mt-1">
                      Preview preference stored locally
                    </p>
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-4">
                <FilterSelect
                  label="Table density"
                  value={store.appearance.tableDensity}
                  minWidthClass="min-w-36"
                  options={[
                    { value: "compact", label: "Compact" },
                    { value: "comfortable", label: "Comfortable" },
                  ]}
                  onChange={(v) =>
                    store.updateAppearance({ tableDensity: v as "compact" | "comfortable" })
                  }
                />
                <FilterSelect
                  label="Default view"
                  value={store.appearance.defaultView}
                  minWidthClass="min-w-36"
                  options={[
                    { value: "table", label: "Table" },
                    { value: "grid", label: "Grid" },
                  ]}
                  onChange={(v) =>
                    store.updateAppearance({ defaultView: v as "table" | "grid" })
                  }
                />
              </div>
            </div>
          )}

          {section === "Language & Region" && (
            <div className="flex flex-wrap gap-4 text-xs">
              <FilterSelect
                label="Language"
                value={store.locale.language}
                minWidthClass="min-w-36"
                options={[
                  { value: "English", label: "English" },
                  { value: "German", label: "German (preview)" },
                ]}
                onChange={(v) => store.updateLocale({ language: v as "English" | "German" })}
              />
              <FilterSelect
                label="Date format"
                value={store.locale.dateFormat}
                minWidthClass="min-w-36"
                options={[
                  { value: "YYYY-MM-DD", label: "YYYY-MM-DD" },
                  { value: "DD.MM.YYYY", label: "DD.MM.YYYY" },
                ]}
                onChange={(v) =>
                  store.updateLocale({ dateFormat: v as "YYYY-MM-DD" | "DD.MM.YYYY" })
                }
              />
              <FilterSelect
                label="Currency"
                value={store.locale.currency}
                minWidthClass="min-w-28"
                options={[
                  { value: "EUR", label: "EUR (€)" },
                  { value: "USD", label: "USD ($)" },
                ]}
                onChange={(v) => store.updateLocale({ currency: v as "EUR" | "USD" })}
              />
            </div>
          )}

          {section === "Integrations" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {INTEGRATIONS.map((intg) => (
                <div key={intg.name} className="border border-site-rule bg-site-ivory p-4 flex flex-col justify-between">
                  <div>
                    <p className="font-semibold text-site-ink">{intg.name}</p>
                    <p className="text-site-ink-muted mt-1">{intg.desc}</p>
                  </div>
                  <span className="mt-3 self-start font-mono text-[10px] px-2 py-0.5 border border-site-rule bg-site-white text-site-ink-muted">
                    {intg.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          {section === "Security" && (
            <div className="space-y-4 text-xs">
              <div className="border border-site-rule bg-site-ivory p-4 flex items-start gap-2.5">
                <ShieldAlert className="h-4 w-4 text-site-forest shrink-0 mt-0.5" />
                <p className="text-site-ink-muted">
                  Password changes, 2FA, and active session revocation require backend authentication and are not stored in browser state.
                </p>
              </div>
              <div className="divide-y divide-site-rule border border-site-rule">
                <div className="px-4 py-3 flex justify-between">
                  <span className="font-medium text-site-ink">Current demo session</span>
                  <span className="font-mono text-site-ink-muted">Munich · Chrome · Active</span>
                </div>
                <div className="px-4 py-3 flex justify-between">
                  <span className="font-medium text-site-ink">Two-factor authentication</span>
                  <span className="text-site-ink-muted">Requires backend</span>
                </div>
              </div>
            </div>
          )}

          {section === "Data Management" && (
            <div className="space-y-4 text-xs">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    exportProjectsListCsv(generateProjects(200));
                    flash("Exported 200 demo projects.");
                  }}
                  className="inline-flex items-center gap-1.5 border border-site-rule bg-site-ivory px-3.5 py-2 font-medium text-site-ink hover:border-site-forest cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Export Projects CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    exportSubcontractorsCsv(generateSubcontractors(10000).slice(0, 500));
                    flash("Exported sample subcontractor records.");
                  }}
                  className="inline-flex items-center gap-1.5 border border-site-rule bg-site-ivory px-3.5 py-2 font-medium text-site-ink hover:border-site-forest cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Export Subcontractors CSV</span>
                </button>
              </div>

              <div className="border-t border-site-rule pt-4">
                <button
                  type="button"
                  onClick={() => {
                    store.resetAll();
                    setWeightsDraft(DEFAULT_WEIGHTS);
                    flash("Local workspace preferences reset to defaults.");
                  }}
                  className="border border-site-danger/40 px-4 py-2 font-medium text-site-danger hover:bg-site-danger-soft cursor-pointer"
                >
                  Reset demonstration preferences
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
