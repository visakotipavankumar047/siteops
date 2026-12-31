"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  BookOpen,
  HelpCircle,
  Keyboard,
  Bug,
  ArrowRight,
  ChevronDown,
  Check,
} from "lucide-react";
import {
  CHANGELOG_ITEMS,
  HELP_ARTICLES,
  HELP_CATEGORIES,
  HELP_FAQS,
  INITIAL_TICKETS,
  KEYBOARD_SHORTCUTS,
  type SupportTicket,
} from "@/data/help";
import { ReportIssueModal } from "./ReportIssueModal";

const CHECKLIST_ITEMS = [
  { id: "c1", label: "Explore the dashboard", href: "/dashboard" },
  { id: "c2", label: "Browse or add a subcontractor", href: "/dashboard/subcontractors" },
  { id: "c3", label: "Create a construction project", href: "/dashboard/projects" },
  { id: "c4", label: "Find a marketplace match", href: "/dashboard/matching" },
  { id: "c5", label: "Review onboarding pipeline", href: "/dashboard/onboarding" },
  { id: "c6", label: "Inspect compliance rules", href: "/dashboard/compliance" },
];

export function HelpCenter() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [completed, setCompleted] = useState<Record<string, boolean>>({ c1: true });
  const [tickets, setTickets] = useState<SupportTicket[]>(INITIAL_TICKETS);
  const [reportOpen, setReportOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HELP_ARTICLES.filter((a) => {
      if (selectedCategory !== "All" && a.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const completedCount = Object.values(completed).filter(Boolean).length;

  return (
    <div className="p-5 sm:p-6 lg:p-8 max-w-360 mx-auto space-y-8">
      {/* Header */}
      <header className="border-b border-site-rule pb-6 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-site-forest mb-1.5">
              Self-Service Documentation
            </p>
            <h1 className="text-[clamp(1.75rem,2.6vw,2.35rem)] font-medium tracking-[-0.03em] text-site-ink">
              How can we help?
            </h1>
            <p className="mt-1.5 text-sm text-site-ink-muted max-w-xl">
              Search workflow guides, operational documentation, keyboard shortcuts and troubleshooting steps.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setReportOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 bg-site-forest px-4 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
          >
            <Bug className="h-3.5 w-3.5" />
            <span>Report an Issue</span>
          </button>
        </div>

        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-site-ink-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles, workflows, matching weights, compliance..."
            aria-label="Search help articles"
            className="h-10 w-full border border-site-rule bg-site-white pl-10 pr-4 text-sm text-site-ink focus-visible:outline-2 focus-visible:outline-site-forest"
          />
        </div>
      </header>

      {notice && (
        <div role="status" className="border border-site-forest/30 bg-site-sage-soft px-4 py-2.5 text-xs font-medium text-site-forest">
          {notice}
        </div>
      )}

      {/* Quick access */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Getting Started", href: "#checklist", Icon: BookOpen },
          { label: "Knowledge Base", href: "#knowledge-base", Icon: BookOpen },
          { label: "FAQs", href: "#faqs", Icon: HelpCircle },
          { label: "Keyboard Shortcuts", href: "#shortcuts", Icon: Keyboard },
        ].map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            className="border border-site-rule bg-site-white px-4 py-3.5 flex items-center gap-2.5 text-xs font-medium text-site-ink hover:border-site-forest hover:text-site-forest transition-colors"
          >
            <Icon className="h-4 w-4 text-site-forest shrink-0" />
            <span>{label}</span>
          </a>
        ))}
      </section>

      {/* Interactive Getting Started Checklist */}
      <section id="checklist" className="border border-site-rule bg-site-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-site-rule pb-3">
          <div>
            <h2 className="text-sm font-semibold text-site-ink">
              Getting started checklist
            </h2>
            <p className="text-xs text-site-ink-muted">
              Track your walkthrough of core SiteOps workflows
            </p>
          </div>
          <span className="font-mono text-xs text-site-forest">
            {completedCount} / {CHECKLIST_ITEMS.length} complete
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {CHECKLIST_ITEMS.map((item) => {
            const done = Boolean(completed[item.id]);
            return (
              <div
                key={item.id}
                className="border border-site-rule bg-site-ivory px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
              >
                <button
                  type="button"
                  onClick={() =>
                    setCompleted((p) => ({ ...p, [item.id]: !p[item.id] }))
                  }
                  className="inline-flex items-center gap-2 text-left cursor-pointer"
                >
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                      done
                        ? "bg-site-forest border-site-forest text-site-ivory"
                        : "border-site-rule bg-site-white"
                    }`}
                  >
                    {done && <Check className="h-3 w-3" />}
                  </span>
                  <span className={done ? "line-through text-site-ink-muted" : "text-site-ink"}>
                    {item.label}
                  </span>
                </button>
                <Link href={item.href} className="text-site-forest hover:text-site-forest-deep shrink-0">
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Searchable Knowledge Base */}
      <section id="knowledge-base" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-site-ink">
            Knowledge base ({filteredArticles.length})
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {["All", ...HELP_CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 text-[11px] border cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-site-forest text-site-ivory border-site-forest"
                    : "bg-site-white text-site-ink-muted border-site-rule hover:text-site-ink"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="border border-site-rule bg-site-white py-12 text-center text-xs text-site-ink-muted">
            No articles match &ldquo;{query}&rdquo;. Try searching for &ldquo;matching&rdquo;, &ldquo;compliance&rdquo;, or &ldquo;onboarding&rdquo;.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/dashboard/help/${article.slug}`}
                className="group border border-site-rule bg-site-white p-4 flex flex-col justify-between hover:border-site-forest transition-colors"
              >
                <div>
                  <p className="font-mono text-[10px] text-site-forest mb-1.5">
                    {article.category} · {article.readTime}
                  </p>
                  <h3 className="text-sm font-semibold text-site-ink group-hover:text-site-forest">
                    {article.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-site-ink-muted leading-relaxed">
                    {article.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-site-forest">
                  <span>Read article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* FAQs + Keyboard shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <section id="faqs" className="lg:col-span-7 border border-site-rule bg-site-white">
          <div className="border-b border-site-rule px-5 py-4">
            <h2 className="text-sm font-semibold text-site-ink">
              Frequently asked questions
            </h2>
          </div>
          <div className="divide-y divide-site-rule">
            {HELP_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 text-xs font-medium text-site-ink hover:bg-site-ivory cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-site-ink-muted transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="px-5 pb-4 text-xs leading-relaxed text-site-ink-muted">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section id="shortcuts" className="lg:col-span-5 border border-site-rule bg-site-white">
          <div className="border-b border-site-rule px-5 py-4">
            <h2 className="text-sm font-semibold text-site-ink">
              Keyboard shortcuts
            </h2>
          </div>
          <ul className="divide-y divide-site-rule text-xs">
            {KEYBOARD_SHORTCUTS.map((sc) => (
              <li key={sc.keys} className="px-5 py-3 flex items-center justify-between gap-4">
                <span className="text-site-ink-muted">{sc.action}</span>
                <kbd className="font-mono text-[10px] border border-site-rule bg-site-ivory px-2 py-1 text-site-ink shrink-0">
                  {sc.keys}
                </kbd>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Support tickets + Changelog */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <section className="lg:col-span-7 border border-site-rule bg-site-white">
          <div className="border-b border-site-rule px-5 py-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-site-ink">
              Demo support tickets
            </h2>
            <span className="text-[10px] text-site-ink-muted">Local session only</span>
          </div>
          <div className="divide-y divide-site-rule text-xs">
            {tickets.map((t) => (
              <div key={t.id} className="px-5 py-3 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-medium text-site-ink truncate">{t.subject}</p>
                  <p className="font-mono text-[10px] text-site-ink-muted">
                    {t.id} · {t.category} · {t.page} · {t.createdAt}
                  </p>
                </div>
                <span className="px-2 py-0.5 bg-site-sage-soft text-site-forest text-[10px] font-medium shrink-0">
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 border border-site-rule bg-site-white p-5 space-y-3">
          <h2 className="text-sm font-semibold text-site-ink border-b border-site-rule pb-3">
            Changelog
          </h2>
          {CHANGELOG_ITEMS.map((item) => (
            <div key={item.version} className="text-xs space-y-1">
              <p className="font-mono text-[11px] text-site-forest">
                {item.version} · {item.date}
              </p>
              <p className="font-semibold text-site-ink">{item.title}</p>
              <p className="text-site-ink-muted leading-relaxed">{item.notes}</p>
            </div>
          ))}
        </section>
      </div>

      <ReportIssueModal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        onSubmit={(tkt) => {
          setTickets((prev) => [tkt, ...prev]);
          setNotice(`Created local demo ticket ${tkt.id}.`);
        }}
      />
    </div>
  );
}
