# 🧱 Limen

The foundation kit that ships projects in days, not months.
**Born dockerized, modular, themable, i18n-ready and a11y-first.**

> *Limen* (Latin): the threshold a project crosses to go live — from brief to production.
> See the full scope in [`SCOPE.md`](./SCOPE.md).

## Stack
- **Front + back**: Next.js (App Router) with **Payload v3** embedded in the same app.
- **Design**: Penpot (self-host) → tokens → `packages/ui`.
- **Database**: PostgreSQL.
- **Everything in containers**: see `docker/`.

## Getting started
```bash
cp .env.example .env      # adjust the secrets (PAYLOAD_SECRET, DB_*)
make up                   # build + start app + db
make importmap            # generate the Payload admin import map (first run)
# front  → http://localhost:3000
# admin  → http://localhost:3000/admin  (the first account created = administrator)
make penpot               # (optional) start Penpot self-host
```

> First run: open `/admin`, create the admin account, you're set.
> The admin and collections are **driven by `limen.config.ts`** (enabled bricks).

## Structure
```
limen/
  limen.config.ts     ← modular core: sites, languages, themes, enabled bricks
  app/                ← Next.js + Payload (same container)
  packages/
    ui/               ← design system: themable tokens + a11y components
    bricks/           ← toggleable bricks (auth, media, …)
  config/i18n.ts      ← languages & fallback
  docker/             ← Dockerfile + docker-compose.yml (all Docker here)
  Makefile            ← shortcuts (make up / down / logs …)
```

## Principles embodied here
- **Modularity / anti lock-in** → `limen.config.ts` enables only the useful bricks; each brick sits behind a stable interface (`packages/bricks/registry.ts`), so it's swappable.
- **Multi-theme / white-label** → tokens as CSS variables, one theme = one file (`packages/ui/tokens/themes/`), switched at runtime via `data-theme`.
- **Multi-language (i18n)** → `config/i18n.ts` + Payload's native localization.
- **Multi-site** → the `sites` array in `limen.config.ts`.
- **a11y** → accessible components by default, contrasts checked in the themes.
- **Docker** → dev/prod parity, one-command startup.

> Files marked `TODO (pilot)` are points to complete on the first real project — this is intentional: the core is built **through** a real project.
