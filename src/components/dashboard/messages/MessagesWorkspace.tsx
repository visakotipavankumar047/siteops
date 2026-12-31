"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Send,
  Paperclip,
  PanelRightClose,
  PanelRightOpen,
  ArrowLeft,
  FileText,
  Plus,
} from "lucide-react";
import { FilterSelect } from "@/components/ui/FilterSelect";
import {
  INITIAL_CONVERSATIONS,
  MESSAGE_TEMPLATES,
  type ConversationCategory,
  type ConversationRecord,
} from "@/data/messages";

const CATEGORIES: Array<"All" | "Unread" | ConversationCategory> = [
  "All",
  "Unread",
  "Project coordination",
  "Document requests",
  "Onboarding",
  "Archived",
];

export function MessagesWorkspace() {
  const [conversations, setConversations] = useState<ConversationRecord[]>(
    INITIAL_CONVERSATIONS
  );
  const [selectedId, setSelectedId] = useState<string>(INITIAL_CONVERSATIONS[0].id);
  const [category, setCategory] = useState<"All" | "Unread" | ConversationCategory>("All");
  const [search, setSearch] = useState("");
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [attachment, setAttachment] = useState<string | null>(null);
  const [showContext, setShowContext] = useState(true);
  const [mobileView, setMobileView] = useState<"inbox" | "chat">("inbox");

  const activeConv = useMemo(
    () => conversations.find((c) => c.id === selectedId) ?? conversations[0],
    [conversations, selectedId]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return conversations.filter((c) => {
      if (category === "Unread" && c.unread === 0) return false;
      if (
        category !== "All" &&
        category !== "Unread" &&
        c.category !== category
      )
        return false;
      if (q) {
        const hay = `${c.companyName} ${c.subject} ${c.projectName} ${c.contactPerson}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [conversations, category, search]);

  const totalUnread = useMemo(
    () => conversations.reduce((s, c) => s + (c.unread > 0 ? 1 : 0), 0),
    [conversations]
  );

  const currentDraft = drafts[activeConv.id] ?? "";

  const selectConversation = (id: string) => {
    setSelectedId(id);
    setMobileView("chat");
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c))
    );
  };

  const handleSend = () => {
    const text = currentDraft.trim();
    if (!text && !attachment) return;

    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")}`;

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConv.id
          ? {
              ...c,
              lastTimestamp: hhmm,
              messages: [
                ...c.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: "ops",
                  author: "Elena Hartman",
                  text: text || `Attached ${attachment}`,
                  timestamp: hhmm,
                  dateLabel: "Today",
                  attachment: attachment ?? undefined,
                  delivery: "Sent",
                },
              ],
            }
          : c
      )
    );
    setDrafts((prev) => ({ ...prev, [activeConv.id]: "" }));
    setAttachment(null);
  };

  return (
    <div className="p-4 sm:p-6 max-w-360 mx-auto h-[calc(100svh-3.5rem)] lg:h-svh flex flex-col gap-4">
      <header className="shrink-0 flex flex-wrap items-center justify-between gap-3 border-b border-site-rule pb-4">
        <div>
          <p className="font-mono text-xs text-site-forest">
            Frontend Messaging Demo · {totalUnread} unread threads
          </p>
          <h1 className="mt-0.5 text-2xl font-medium tracking-tight text-site-ink">
            Messages
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowContext((v) => !v)}
            aria-label={showContext ? "Hide context panel" : "Show context panel"}
            className="hidden xl:inline-flex h-9 items-center gap-1.5 border border-site-rule bg-site-white px-3 text-xs font-medium text-site-ink hover:border-site-forest cursor-pointer"
          >
            {showContext ? (
              <PanelRightClose className="h-4 w-4" />
            ) : (
              <PanelRightOpen className="h-4 w-4" />
            )}
            <span>Details</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setDrafts((p) => ({
                ...p,
                [activeConv.id]: MESSAGE_TEMPLATES[0].text,
              }));
              setMobileView("chat");
            }}
            className="inline-flex h-9 items-center gap-1.5 bg-site-forest px-3.5 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Message</span>
          </button>
        </div>
      </header>

      {/* Three-panel workspace */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 border border-site-rule bg-site-white overflow-hidden">
        {/* LEFT: Inbox */}
        <aside
          className={`lg:col-span-4 xl:col-span-3 border-r border-site-rule flex flex-col min-h-0 ${
            mobileView === "chat" ? "hidden lg:flex" : "flex"
          }`}
        >
          <div className="p-3 border-b border-site-rule space-y-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-site-ink-muted" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search threads..."
                aria-label="Search conversations"
                className="h-8 w-full border border-site-rule bg-site-ivory pl-8 pr-2.5 text-xs"
              />
            </div>

            <div className="flex flex-wrap gap-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-2 py-0.5 text-[10px] font-medium border cursor-pointer ${
                    category === cat
                      ? "bg-site-forest text-site-ivory border-site-forest"
                      : "bg-site-ivory text-site-ink-muted border-site-rule"
                  }`}
                >
                  {cat === "Project coordination" ? "Projects" : cat === "Document requests" ? "Docs" : cat}
                </button>
              ))}
            </div>
          </div>

          <ul className="flex-1 overflow-y-auto divide-y divide-site-rule">
            {filtered.map((conv) => {
              const isSelected = conv.id === activeConv.id;
              const lastMsg = conv.messages[conv.messages.length - 1];
              return (
                <li key={conv.id}>
                  <button
                    type="button"
                    onClick={() => selectConversation(conv.id)}
                    className={`w-full text-left p-3.5 transition-colors cursor-pointer ${
                      isSelected ? "bg-site-sage-soft/55" : "hover:bg-site-ivory/70"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-site-ivory-warm border border-site-rule text-[10px] font-semibold text-site-forest">
                          {conv.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-site-ink truncate">
                            {conv.companyName}
                          </p>
                          <p className="text-[10px] text-site-ink-muted truncate">
                            {conv.subject}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className="font-mono text-[10px] text-site-ink-muted">
                          {conv.lastTimestamp}
                        </span>
                        {conv.unread > 0 && (
                          <span className="bg-site-forest text-site-ivory font-mono text-[10px] px-1.5 py-0.5 leading-none">
                            {conv.unread}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="mt-2 text-[11px] text-site-ink-muted truncate">
                      {lastMsg?.text}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* CENTER: Active thread + composer */}
        <section
          className={`${
            showContext ? "lg:col-span-8 xl:col-span-6" : "lg:col-span-8 xl:col-span-9"
          } flex flex-col min-h-0 ${
            mobileView === "inbox" ? "hidden lg:flex" : "flex"
          }`}
        >
          {/* Thread header */}
          <div className="shrink-0 border-b border-site-rule px-4 py-3 flex items-center justify-between gap-3 bg-site-ivory/60">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setMobileView("inbox")}
                aria-label="Back to inbox"
                className="lg:hidden p-1 text-site-ink-muted cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-site-ink truncate">
                  {activeConv.subject}
                </p>
                <p className="text-[11px] text-site-ink-muted truncate">
                  {activeConv.companyName} · {activeConv.contactPerson} ·{" "}
                  {activeConv.projectName}
                </p>
              </div>
            </div>
            <span className="text-[10px] font-medium px-2 py-0.5 bg-site-sage-soft text-site-forest shrink-0">
              {activeConv.category}
            </span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-site-ivory/35">
            {activeConv.messages.map((msg) => {
              const isOps = msg.sender === "ops";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isOps ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[82%] border px-3.5 py-2.5 text-xs leading-relaxed ${
                      isOps
                        ? "border-site-forest bg-site-forest text-site-ivory"
                        : "border-site-rule bg-site-white text-site-ink"
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.attachment && (
                      <p className="mt-1.5 inline-flex items-center gap-1 font-mono text-[10px] opacity-85">
                        <Paperclip className="h-3 w-3" />
                        {msg.attachment}
                      </p>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-site-ink-muted">
                    {msg.author} · {msg.timestamp}
                    {isOps && msg.delivery ? ` · ${msg.delivery}` : ""}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Composer */}
          <div className="shrink-0 border-t border-site-rule p-3 space-y-2 bg-site-white">
            <div className="flex flex-wrap items-center gap-2">
              <FilterSelect
                label="Template"
                value={MESSAGE_TEMPLATES[0].id}
                minWidthClass="min-w-48"
                options={MESSAGE_TEMPLATES.map((t) => ({
                  value: t.id,
                  label: t.label,
                }))}
                onChange={(id) => {
                  const tpl = MESSAGE_TEMPLATES.find((t) => t.id === id);
                  if (tpl) {
                    setDrafts((p) => ({ ...p, [activeConv.id]: tpl.text }));
                  }
                }}
              />
              <label className="inline-flex items-center gap-1 border border-site-rule px-2.5 py-1.5 text-xs text-site-ink-muted hover:text-site-ink cursor-pointer">
                <Paperclip className="h-3.5 w-3.5" />
                <span>Attach</span>
                <input
                  type="file"
                  className="sr-only"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) setAttachment(f.name);
                  }}
                />
              </label>
              {attachment && (
                <span className="font-mono text-[10px] bg-site-sage-soft text-site-forest px-2 py-1">
                  {attachment}
                </span>
              )}
            </div>

            <div className="flex gap-2 items-end">
              <textarea
                rows={2}
                value={currentDraft}
                onChange={(e) =>
                  setDrafts((p) => ({ ...p, [activeConv.id]: e.target.value }))
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Write a message (Enter to send, Shift+Enter for newline)..."
                className="flex-1 resize-none border border-site-rule bg-site-ivory p-2.5 text-xs text-site-ink focus-visible:outline-2 focus-visible:outline-site-forest"
              />
              <button
                type="button"
                onClick={handleSend}
                aria-label="Send message"
                className="h-10 px-4 inline-flex items-center gap-1.5 bg-site-forest text-site-ivory text-xs font-medium hover:bg-site-forest-deep cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send</span>
              </button>
            </div>
          </div>
        </section>

        {/* RIGHT: Collapsible Context Panel */}
        {showContext && (
          <aside className="hidden xl:flex xl:col-span-3 border-l border-site-rule flex-col p-4 overflow-y-auto space-y-5 text-xs bg-site-ivory/40">
            <div>
              <p className="font-semibold text-site-ink">{activeConv.companyName}</p>
              <p className="text-site-ink-muted mt-0.5">
                {activeConv.contactPerson} · {activeConv.trade}
              </p>
              <div className="mt-2 flex gap-2">
                <span className="px-2 py-0.5 bg-site-sage-soft text-site-forest text-[10px] font-medium">
                  {activeConv.verificationStatus}
                </span>
                <span className="font-mono text-[10px] text-site-ink-muted py-0.5">
                  {activeConv.availableWorkers} avail
                </span>
              </div>
            </div>

            <div className="border-t border-site-rule pt-4 space-y-1.5">
              <p className="font-semibold text-site-ink">Associated project</p>
              <p className="text-site-ink-muted">{activeConv.projectName}</p>
              <div className="flex flex-col gap-1 pt-1">
                <Link
                  href={`/dashboard/projects/${activeConv.projectId}`}
                  className="font-medium text-site-forest hover:text-site-forest-deep"
                >
                  Open project →
                </Link>
                <Link
                  href="/dashboard/subcontractors"
                  className="font-medium text-site-forest hover:text-site-forest-deep"
                >
                  View subcontractor →
                </Link>
              </div>
            </div>

            <div className="border-t border-site-rule pt-4 space-y-2">
              <p className="font-semibold text-site-ink">Shared documents</p>
              {activeConv.sharedDocs.map((doc) => (
                <p key={doc} className="flex items-center gap-1.5 font-mono text-[10px] text-site-ink-muted">
                  <FileText className="h-3 w-3 text-site-forest shrink-0" />
                  <span className="truncate">{doc}</span>
                </p>
              ))}
            </div>

            <div className="border-t border-site-rule pt-4 space-y-1.5">
              <p className="font-semibold text-site-ink">Recent activity</p>
              {activeConv.recentActivity.map((act) => (
                <p key={act} className="text-site-ink-muted leading-snug">
                  • {act}
                </p>
              ))}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
