# 🧩 Bricks

Reusable features, **toggleable per project** via `limen.config.ts`.

## Contract
Each brick default-exports an object that satisfies `Brick` (see `registry.ts`):
- `name` — identifier (typed in `limen.config.ts`).
- `collections?` — Payload collections (localized / i18n-ready).
- `register?()` — optional routes, handlers, front-end components.

## Rules
1. **Self-contained**: a brick does not depend directly on another brick.
2. **Behind a stable interface**: the implementation is swappable (anti lock-in).
3. **Loaded on demand**: only enabled bricks enter the bundle.

## Adding a brick
1. Create `packages/bricks/<name>/index.ts` exporting a `Brick`.
2. Register it in `registry.ts`.
3. Add `<name>` to the `BrickName` type and enable it in `limen.config.ts`.

> Lifecycle: a brick is born on a real project, then **promoted into the core**
> (see the *Post-project capitalization* card).
