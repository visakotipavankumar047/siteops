<p align="center">
  <img src="./public/siteops-logo.png" alt="SiteOps Logo" width="260" />
</p>

<h1 align="center">SiteOps</h1>

<p align="center">
  <strong>Construction Marketplace Operations Platform</strong> — built for discovering, onboarding, verifying, matching, and managing specialist subcontractors inside one connected workspace.
</p>

<p align="center">
  <strong>Free to use:</strong> This UI/UX is completely free — anyone is welcome to use, learn from, adapt, and build on it.
</p>

> **Demo Notice:** This is a frontend-only engineering showcase powered by deterministic synthetic datasets (German commercial construction markets, `.example.invalid` emails). No real customer data, authentication backend, external email delivery, or production database is connected.

---

## Why SiteOps Stands Out

Most construction teams coordinate specialist trades through disconnected spreadsheets, email chains, and manual compliance tracking. SiteOps turns that fragmented workflow into a calm, architectural, high-performance workspace:

- **Swiss Editorial Craft** — Forest green (`#254D3B`), muted sage (`#86A78E`), warm ivory (`#F8F7F2`), and deep ink (`#171C19`), paired with **Figtree** and **Geist Mono** typography and crisp hairline rules.
- **Scale Without Jank** — Virtualized scrolling handles **10,000 subcontractors**, **5,000 activity events**, and **200 German construction projects** smoothly without flooding the DOM.
- **Explainable Deterministic Matching** — Real weighted scoring (`30%` trade, `25%` availability, `20%` location/distance, `15%` compliance, `10%` experience) with mandatory eligibility gates—zero black-box AI APIs.
- **Real Workflow Guardrails** — `@dnd-kit` 6-stage onboarding Kanban enforces transition rules (cannot verify with missing docs, cannot approve with an incomplete checklist, rejection requires a reason).
- **Zero Native `<select>` Clutter** — Every filter uses a custom accessible `FilterSelect` dropdown with keyboard navigation (`↑`/`↓`, `Enter`, `Space`, `Escape`).
- **Motion With Restraint** — GSAP + ScrollTrigger + Lenis drive the marketing homepage storytelling and subtle dashboard drawer transitions while respecting `prefers-reduced-motion`.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | **Next.js 16** (App Router, Turbopack, Cache Components, Partial Prerendering) |
| Language | **TypeScript 5** (strict mode) |
| Styling | **Tailwind CSS v4** with semantic `@theme inline` design tokens |
| Animation & Scroll | **GSAP 3**, `@gsap/react`, **ScrollTrigger**, **Lenis** |
| Data Tables | **TanStack Table v9** (sorting, pagination, column visibility) |
| Virtualization | **TanStack Virtual v3** (10k subcontractors, 5k activity logs, ranked matches) |
| Drag & Drop | **@dnd-kit/core** (6-stage onboarding Kanban with `DragOverlay`) |
| Charts | **Recharts 3** (sparklines, trend lines, grouped supply/demand, timelines) |
| Forms & Validation | **React Hook Form** + **Zod 4** |
| State Management | **Zustand 5** (persisted `localStorage` settings store) |
| Icons & Fonts | **Lucide React**, **Figtree** & **Geist Mono** via `next/font/google` |

---

## Application Routes

| Route | Purpose |
| --- | --- |
| `/` | Immersive marketing homepage (Lenis + GSAP ScrollTrigger storytelling) |
| `/login` · `/signup` | Split-screen demo auth pages with interactive GSAP quote panel |
| `/dashboard` | Operations Overview — KPIs, activity chart, priorities, projects table, matching funnel, trade availability, onboarding pipeline |
| `/dashboard/analytics` | Marketplace Intelligence — shared cross-filters, sparklines, trend toggles, funnel drill-down, regional breakdown, insights, CSV export |
| `/dashboard/subcontractors` | **10,000-record** virtualized directory with Table/Grid toggle, advanced filters, saved views, bulk actions, detail drawer, and validated Add form |
| `/dashboard/projects` · `/dashboard/projects/[id]` | **200-project** portfolio with Grid / Table / Gantt Timeline views, 4-step Create Project wizard, and tabbed detail page |
| `/dashboard/matching` | Three-panel deterministic matching engine with score breakdown, 3-candidate comparison modal, and validated worker assignment |
| `/dashboard/onboarding` | **500-application** `@dnd-kit` Kanban + synchronized List view with transition validation and verification checklist |
| `/dashboard/compliance` | Risk breakdown, 7d/30d/90d expiration timeline, compliance records table, request documents modal, and demo rules |
| `/dashboard/documents` | Category-filtered repository with List/Grid views, zoom/rotate preview inspector, version history, and simulated upload |
| `/dashboard/messages` | Three-panel operational messaging workspace with templates, attachments, drafts, and collapsible context panel |
| `/dashboard/activity` | **5,000-event** virtualized log + date-grouped timeline, before/after diff drawer, and formula-injection-safe CSV export |
| `/dashboard/settings` | 12-section workspace configuration backed by persisted Zustand store (including 100%-enforced matching weights) |
| `/dashboard/help` · `/dashboard/help/[slug]` | Searchable 25-article knowledge base, getting started checklist, FAQs, keyboard shortcuts, demo tickets, and changelog |

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the marketing homepage, or go directly to [http://localhost:3000/dashboard](http://localhost:3000/dashboard) to explore the operations workspace.

### Useful Scripts

```bash
npm run dev     # Start Next.js development server
npm run lint    # Run ESLint
npm run build   # Compile, type-check, and prerender all 20 routes
npm run start   # Serve the production build
```

---

## Architecture Highlights

- **Modular Components** — Each domain lives in its own folder under `src/components/marketing/`, `src/components/auth/`, and `src/components/dashboard/`.
- **Clean Data Separation** — Deterministic generators and pure filter/sort/export helpers live in `src/data/` and `src/lib/`.
- **Next.js 16 Ready** — Uses `preload` + `fetchPriority="high"` on the hero image, `<Suspense>` boundaries around `usePathname()` / `useSearchParams()` / async `params`, and zero hydration mismatches.
- **CSV Safety** — Activity log CSV exports neutralize formula-injection prefixes (`=`, `+`, `-`, `@`, tab, CR).
- **Accessibility** — Semantic landmarks, `:focus-visible` states, `aria-*` controls, Escape-to-close dialogs/drawers, icon + text status badges (never color alone), and `prefers-reduced-motion` guards.

---

## Free to Use

This UI/UX is **100% free** — anyone can use, fork, customize, or reuse the layouts, components, and design system for personal, portfolio, learning, or commercial projects. Attribution to SiteOps / this repository is appreciated but not required.

---

## Built For

Created for the **CoCrafter Frontend Engineering Challenge** to showcase product design, Swiss visual craft, scalable React architecture, and high-performance UI engineering.
