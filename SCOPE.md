# 🚀 Limen — Scope & Game Plan

> Reference document. Mirrors the *"Project Accelerator — Game Plan"* board (workspace **Workspace cedric**).

---

## 🎯 Goal

Shorten the **full project cycle: design → client validation → deployment**, to deliver something functional in **days / weeks** when a project lands.

This is **not** about removing development, nor about building a "perfect" foundation for its own sake. The foundation is a **means**: it must save more and more time on every project.

### Lever #1: client validation
The slowest link isn't the build, it's the **client validation loop** (back-and-forth, fuzzy feedback, ping-pong). That was the initial blind spot — it's now at the center of the setup.

---

## 🌟 Target vision (the dream)

**Pick a template → see a live demo of each template → generate a project that contains ONLY what's useful** (no dead code), already dockerized and ready to run.

That's the north star. It isn't built first: it's the **culmination** once we have the templates, the reusable bricks, Docker and the modular architecture. Each pilot project gets us closer to that dream.

```
[Template gallery] → [Clickable live demo] → [Template + bricks selection] → [Custom dockerized project generation]
```

---

## 🧭 Guiding principles

1. **Build the foundation through a real project**, never in a vacuum. Extract the reusable parts from a pilot, then widen the scope on the next project.
2. **Prioritize what removes the longest, most repeated wait**, not what makes the foundation the most complete.
3. **Build vs buy**: we *buy/use* the commodity (Figma, Git, hosting, CI), we *build in-house* only what differentiates us — the thin layer between tools (theme ↔ design system ↔ client preview). We don't rebuild Figma.
4. **Decide early what's expensive to fix**: theming, i18n, multi-site, accessibility are architectural choices → settled in Sprint 1.
5. **Capitalize after every project**: that's what makes the cycle shorter over time.
6. **Everything dockerized**: reproducible environment, dev/prod parity, one `docker-compose up` to start (dev or new project).
7. **Reversibility (anti lock-in)**: toggleable bricks and tools behind abstractions, so we can change our mind on an approach without rewriting everything.

---

## 🌍 Cross-cutting constraints (foundational)

The company relies heavily on adaptability. These constraints must be **built into the foundation from the start** (retrofitting = very expensive):

- **Multi-language (i18n)** — adding a language = config, not redevelopment.
- **Multi-theme / white-label** — one foundation, several client brandings.
- **Multi-site / multi-tenant** — a new site = new config, not a new project.
- **Accessibility (WCAG / RGAA)** — legal compliance (FR) + commercial argument, built from the design system on.

Dedicated board labels: `🌍 Multi (language/theme/site)` and `♿ Accessibility (a11y)`.

---

## 🧰 Stack & candidate tools

> The board lists **capabilities** (CMS, design, i18n…), not products. **On the design side, Penpot is the pick** (replaces Figma); on the CMS/back side, Payload is the front-runner, to confirm on the pilot.

### Penpot — design / prototyping *(picked, replaces Figma)*
Open-source, **self-hostable**, token-oriented / CSS-native, with built-in prototyping. It's the middle path to the *"in-house tool or Figma?"* question: neither Figma lock-in, nor a from-scratch rebuild.
→ Cards served: *Design System*, *Mockup templates*, *Design→Dev handoff*, *Clickable prototype*.

### Payload — headless CMS / back *(strong candidate)*
Code-first (TypeScript), auto-generated admin, **native multi-tenant** and **i18n localization**, self-hostable. Directly fits our multi-site / multi-language constraints.
→ Cards served: *Stack & conventions*, *i18n architecture*, *Multi-site / multi-tenant*, *Backend modules*, content editing.

> **Principle**: we standardize on tools that serve multi-language/theme/site + a11y, not on a brand. A reversible decision, validated on the pilot project.

---

## 🗂️ Board structure = the loop

```
🎨 Fast design → ⚙️ Build & integration → 💬 Client validation → 🚀 Deployment → 🔁 Capitalize & foundation → 💡 Backlog
```

Priority is materialized by the **🔥 Sprint 1** label (the work that shortens the loop right now).

---

## 📋 Cards by stage

### 🎨 Fast design

- **🎨 Reusable Design System & UI Kit** · `Sprint 1` `Multi` `a11y`
  Tokens (colors/type/spacing) + versioned components in Penpot **and** code. Single design↔dev source.
  → Tokens · Penpot component library · Front-end components · Usage docs
- **🖌️ Penpot mockup templates by project type** · `Sprint 1` `Multi`
  Penpot starters (showcase, e-commerce, app, landing) already aligned with the design system.
  → Project typologies · Starter mockup per typology · Link to tokens/components

### ⚙️ Fast build & integration

- **🎯 Define the standard stack & conventions**
  Reference stack (front, back, CMS), conventions, repo structure.
  → Front stack · Back/API/CMS · Linter+formatter+Git conventions · Document the choices
- **📦 Project template / starter kit repo** · `Sprint 1` `Multi`
  Ready-to-clone repo: structure, config, baseline CI, env, README. Bootstrap in minutes.
  → Directory layout · Env & secrets config · README/quickstart · Init script
- **🧩 Front-end component library** · `Multi` `a11y`
  Ready-to-use UI components connected to the design system.
  → Base components · Layout · Visual catalog (Storybook) · Versioning & publishing
- **🔄 Standardized Design → Dev handoff** · `Sprint 1`
  Specs, token export, shared naming, Penpot↔code mapping. Fewer round-trips.
  → Naming convention · Auto token export · Handoff checklist
- **🧱 Standardized integration system** · `Multi` `a11y`
  Integration from the design system, responsive + a11y by default.
  → Grid & breakpoints · Responsive patterns · a11y baseline · Content/CMS handling
- **🎨 Theming & multi-theme (white-label)** · `Sprint 1` `Multi`
  Theme-driven tokens: one foundation, several brandings, without duplicating code.
  → Per-theme tokens · Default theme + client overrides · Light/dark · Runtime switch · Per-brand logos
- **🌐 Multi-language architecture (i18n)** · `Sprint 1` `Multi`
  i18n designed into the architecture: externalized strings, locales, formats, RTL.
  → String externalization · Locales & fallback · Date/number/currency formats · RTL · Translation workflow
- **🏢 Multi-site / multi-tenant architecture** · `Sprint 1` `Multi`
  One foundation serving several sites: per-site config, domains, data isolation.
  → Multi-tenant strategy · Per-site config & content · Domains/SSL · Multi-site deployment · Data isolation
- **♿ Accessibility (WCAG / RGAA)** · `Sprint 1` `a11y`
  a11y built into the foundation from the design system on, not as a final fix.
  → Contrasts & sizes (tokens) · Keyboard nav & focus · HTML semantics & ARIA · Automated audit (axe/Lighthouse) in CI · RGAA checklist · Screen-reader testing
- **🐳 Dockerize the whole environment** · `Sprint 1` `Docker`
  App, back/CMS (Payload), Penpot, services — all in containers. `docker-compose up` = operational. Dev/prod parity.
  → Full dev docker-compose · Image per service · Penpot & Payload dockerized · One-command startup · Dev/staging/prod parity
- **🔌 Modular & reversible architecture (anti lock-in)** · `Sprint 1`
  Toggleable bricks, tools behind abstractions. Change your mind without rewriting everything.
  → Toggleable bricks · Abstractions to swap a tool · Documented approach boundaries · Centralized config · Versioned foundation

### 💬 Client validation

- **🌐 Auto preview / staging per project (live URL)** · `Sprint 1` `Client relations`
  An up-to-date URL on every push: the client sees the real thing and validates on something concrete. **Lever #1.**
  → Auto-deploy on push · Shareable URL · Frictionless client access · Demo data
- **🖱️ Clickable prototype for validation** · `Sprint 1` `Client relations`
  Mockup turned into a clickable flow: the client validates an experience, not a picture.
  → Pick the tool · Clickable key flows · Guided validation session
- **📋 Framing client validation cycles** · `Sprint 1` `Client relations`
  Frame it from the quote: number of rounds, feedback format, decision-maker, deadlines. Kills the ping-pong.
  → Included rounds (quote) · Feedback format · Client-side decision-maker · Deadlines & milestones
- **✍️ Structured client feedback collection** · `Client relations`
  Centralized feedback, ideally annotated on the preview.
  → Annotation tool · Feedback template · Triage (bug / enhancement / out of scope)

### 🚀 Deployment

- **🚀 Reusable CI/CD pipeline** · `Sprint 1` `Multi` `a11y`
  Reusable pipeline templates (build, test, lint, deploy).
  → Build & tests · Lint & quality · Staging deploy · Prod deploy
- **☁️ Infrastructure as Code & preconfigured environments** · `Multi`
  Reproducible staging/prod environments, provisioned in a few commands.
  → IaC templates · Secrets & env · Automated domains & SSL
- **✅ Go-live checklist + automation** · `a11y`
  Go-live checklist + automation (perf, SEO, security, monitoring) + rollback.
  → Go-live checklist · Perf/SEO tests · Monitoring & logs · Rollback plan
- **🧪 Reusable test & quality suite**
  Typical tests (e2e, a11y, perf) packaged and pluggable into each project.

### 🔁 Capitalize & foundation

- **🗂️ Catalog of functional bricks**
  Inventory of recurring features to industrialize. The foundation's roadmap.
  → List the needs · Prioritize · Format of a reusable module
- **📚 Documentation & brick wiki**
  Centralized docs: how to use each brick/starter/component.
  → Docs hub · Per-brick docs · Getting-started guides by role
- **♻️ Post-project capitalization process**
  Ritual: what do we promote into the foundation after each project? **The engine of the time savings.**
  → Retro template · "To industrialize" criteria · Foundation update routine
- **📐 Project kickoff framework (kickoff & estimation)**
  Kickoff + estimation based on existing bricks + starter choice.
  → Kickoff template · Per-brick estimation grid · Starter decision tree
- **📊 Time-savings measurement**
  Track the time actually saved project after project to prioritize what's next.
  → Indicators · Baseline (before the foundation) · Per-project tracking
- **🖥️ Template gallery + live demo per template**
  Gallery with one clickable live demo per template. We choose with full knowledge, the client visualizes. Showcase of the foundation + entry point to the dream.
  → Template catalog · Deployed live demo per template · Selection/comparison page · Link to generation
- **🪄 Custom project generator (CLI)** · `Docker` · 🌟 *target*
  Template + useful bricks → a project that contains ONLY the useful, dockerized, ready to run. The culmination of the foundation (not first).
  → Template + bricks selection · Generation with no dead code · Output: ready-to-run dockerized project

### 💡 Backlog / later

> To build **when a project calls for it** — slower ROI, don't do it upfront.

- **⚙️ Reusable backend / API modules** — auth, upload, emailing, payment, integration docs.
- **🤖 Internal AI assistants (code/content generation)** — cross-cutting accelerator to explore.

#### Idea to arbitrate (not a card yet)
- **🎨 Theme / token configurator (internal tool)** — a small in-house UI: a client's colors/logo/type → generates the tokens + live preview. Tackles white-label + validation in one shot. A strong Sprint 1 candidate if we confirm the "thin in-house tool" approach.

---

## ▶️ Where to start

### This week
1. **Pick a real pilot project** (ideally with theme + i18n) — that's what gives birth to the foundation.
2. **Architecture workshop (½ day)**: settle and write down 4 decisions — **stack**, **theming**, **i18n**, target **a11y level**.

### The following 2 weeks (in parallel)
3. **Minimal starter kit** embodying those decisions (themable + i18n-ready + basic a11y).
4. **Auto preview (live URL on every push)** — plumbing independent of design, unblocks validation. Big effect, low risk.
5. **Framing client validation** — a simple template, almost free.

> Design system: only the **themable tokens needed for the pilot**, not a full library.

### In one sentence
**Pilot + architecture workshop → starter kit + auto preview → ship the pilot → promote the reusable parts into the foundation.**
2nd project: we reuse. 3rd project: we genuinely accelerate.
