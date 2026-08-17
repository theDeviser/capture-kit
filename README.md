# Canvas Capture Kit

Public orchestration kit to move **live web UI → editable Figma layers** via Figma Code to Canvas. We wrap capture flows (npm, extension, CLI/skills, docs) — we do **not** own DOM→Figma conversion.

**Working package name:** `@canvaskit/capture` (proposed — brand OPEN in docs).

## Current phase

**Phase 0 — Foundations** (**complete**): `@canvaskit/core` + `@canvaskit/capture` + `apps/web`.  
Temporary package name `@canvaskit/capture` — provide the final npm name when ready to publish (do not publish until then).

See [`tasks/phases.md`](tasks/phases.md) and [`figma-docs/10-roadmap-and-open-decisions.md`](figma-docs/10-roadmap-and-open-decisions.md).

### Commands

```bash
pnpm install
pnpm test
pnpm build
pnpm dev:web
```

## Product docs

| Doc | Topic |
|-----|--------|
| [figma-docs/00](figma-docs/00-vision-and-scope.md) | Vision & scope |
| [figma-docs/01](figma-docs/01-core-capture-engine.md) | Core capture engine |
| [figma-docs/07](figma-docs/07-architecture-and-api-contracts.md) | Modes A/B/C & contracts |
| [figma-docs/10](figma-docs/10-roadmap-and-open-decisions.md) | Roadmap |
| [figma-docs/11](figma-docs/11-journey-clipboard-vault.md) | Journey Clipboard Vault (proposed) |

## Agent operating system

- [`workflow-orchestration.md`](workflow-orchestration.md) — when to use full vs light orchestration
- [`.cursor/rules/`](.cursor/rules/) — always-on product & phase rules
- [`tasks/`](tasks/) — todo, lessons, phase board

## Monorepo layout (scaffold only)

```
packages/core|react|vite-plugin|next|cli|extension/
apps/web/
skills/cursor|claude/
figma-docs/
```

Each package/app README states purpose and owning PRD. **No application code yet.**

## Human-in-the-loop

See HITL checklist in the bootstrap plan / `workflow-orchestration.md`. Secrets stay in your environment — never commit `.env*`.
