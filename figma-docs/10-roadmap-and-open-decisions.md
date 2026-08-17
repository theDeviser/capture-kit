# 10 — Roadmap and open decisions

**Source:** [FIGMA_CAPTURE_WRAPPER_PRD.md](../FIGMA_CAPTURE_WRAPPER_PRD.md) §§13–14, 17

## Scope

This document owns the **cross-surface phase index**, **success metrics**, and an **index of open decisions** (with pointers into surface docs). It does **not** replace each surface’s own “Phased scope” section — those remain authoritative for surface-level DoD. Master §13 phases remain the baseline; **NEW** Phase 0.5 (Journey Clipboard Vault) is proposed additive scope owned by [11-journey-clipboard-vault.md](11-journey-clipboard-vault.md).

## Depends on

- [00-vision-and-scope.md](00-vision-and-scope.md) — out-of-scope v1 list  
- Surface phased scopes: [01](01-core-capture-engine.md), [02](02-npm-kit.md), [03](03-browser-extension.md), [04](04-cli-and-agent-skills.md), [05](05-marketing-docs-site.md), [07](07-architecture-and-api-contracts.md)  
- [11-journey-clipboard-vault.md](11-journey-clipboard-vault.md) — **NEW** Journey Clipboard Vault (proposed Phase 0.5)  
- [06-ai-redesign-layer.md](06-ai-redesign-layer.md) — **not** committed MVP; future only  
- [08-competitive-landscape.md](08-competitive-landscape.md) — re-check before kickoffs  
- [09-legal-trust-responsible-use.md](09-legal-trust-responsible-use.md) — naming before publish  

---

## Success metrics

| Metric | Target (90 days post-launch) |
|--------|------------------------------|
| npm weekly downloads | Trend up; qualitative: “used in Next/Vite” issues |
| Time-to-first-paste (docs quiz / analytics opt-in) | Median &lt; 5 min |
| Extension installs | Secondary funnel |
| GitHub stars / quality issues | Responsive triage &lt; 7 days |
| Differentiation proof | Feature parity+ vs figma-capture-button on allowlist, plugins, history, hotkey |
| Journey adoption (NEW, draft) | % sessions with ≥3 vault items; paste-next success — [11](11-journey-clipboard-vault.md) |

Path 1 also states time-to-first-paste &lt; 5 minutes — [05-marketing-docs-site.md](05-marketing-docs-site.md).

---

## Phase timeline (cross-surface index)

### Phase 0 — Foundations (2–3 weeks)

Master bullets:

- `core` + npm package (`/auto`, `init`, `captureNow`)  
- Host allowlist + prod no-op  
- Element picker + entire screen  
- History (local)  
- Marketing site MVP + agent prompt  
- Public GitHub + npm publish under clear name  

| Surface doc | Phased scope |
|-------------|--------------|
| [01-core-capture-engine.md](01-core-capture-engine.md) | Core load/picker/allowlist/events |
| [02-npm-kit.md](02-npm-kit.md) | `/auto`, init, publish |
| [05-marketing-docs-site.md](05-marketing-docs-site.md) | Demo + agent prompt |
| [07-architecture-and-api-contracts.md](07-architecture-and-api-contracts.md) | Mode A + C contracts |
| [09-legal-trust-responsible-use.md](09-legal-trust-responsible-use.md) | Name + MIT + attribution |

### Phase 0.5 — Journey vertical slice (NEW — proposed)

**After** Phase 0 single-capture DoD. Owns doc: [11-journey-clipboard-vault.md](11-journey-clipboard-vault.md).

Proposed bullets:

- Vault store of Mode A Figma clipboard payloads (original paste blob, not screenshots for editability)  
- Journey Manager: rename / reorder / select / drop  
- Place via **paste-next** into focused Figma file (paste-all = sequential guided paste-next)  
- Local retention / clear; CTAs: Add to journey vs Copy once on at least one surface  
- Explicit non-goals: compose-one-clipboard, Figma plugin DnD, cloud sync, AI redesign, Figma MCP blob import  

| Surface doc | Phased scope |
|-------------|--------------|
| [11-journey-clipboard-vault.md](11-journey-clipboard-vault.md) | Vault MVP DoD |
| [01-core-capture-engine.md](01-core-capture-engine.md) / [07](07-architecture-and-api-contracts.md) | Clipboard intercept + Mode A/C extension hooks |
| [02-npm-kit.md](02-npm-kit.md) and/or [03-browser-extension.md](03-browser-extension.md) | Journey CTAs / Manager host |

### Phase 1 — Framework DX

Master bullets:

- Vite plugin  
- Next helper  
- React helper  
- Docs for 5 stacks  
- Configurable hotkeys / theme / position  

| Surface doc | Phased scope |
|-------------|--------------|
| [02-npm-kit.md](02-npm-kit.md) | Plugins, hotkey, SPA rebind |
| [05-marketing-docs-site.md](05-marketing-docs-site.md) | Five stack guides |

### Phase 2 — Anywhere capture

Master bullets:

- Chrome MV3 extension (Strategy A first)  
- Deep-link from docs “Add to Chrome”  
- Shared history schema  

| Surface doc | Phased scope |
|-------------|--------------|
| [03-browser-extension.md](03-browser-extension.md) | Extension P1 features |
| [01-core-capture-engine.md](01-core-capture-engine.md) / [07](07-architecture-and-api-contracts.md) | Shared history |
| [05-marketing-docs-site.md](05-marketing-docs-site.md) | Add to Chrome link |
| [09-legal-trust-responsible-use.md](09-legal-trust-responsible-use.md) | Privacy policy |

### Phase 3 — Agents & batch

Master bullets:

- CLI `open` / `file` / `batch`  
- Cursor + Claude skills  
- MCP auth helper docs  
- Sitemap / routes ingestion  

| Surface doc | Phased scope |
|-------------|--------------|
| [04-cli-and-agent-skills.md](04-cli-and-agent-skills.md) | CLI + skills DoD |
| [07-architecture-and-api-contracts.md](07-architecture-and-api-contracts.md) | Mode B |

### Phase 4 — Fidelity & power

Master bullets:

- Strategy B serializer fallback (or partner with open libs)  
- Flow capture (multi-step)  
- Storybook addon  
- Optional team cloud  

| Surface doc | Phased scope |
|-------------|--------------|
| [01-core-capture-engine.md](01-core-capture-engine.md) | Strategy B / multi-step **guided** auto-walk / Fiber annotations |
| [11-journey-clipboard-vault.md](11-journey-clipboard-vault.md) | Manual journey vault already targeted in Phase 0.5; Phase 4 stretch = plugin DnD, compose-one-clipboard, cloud, guided auto-walk |
| [02-npm-kit.md](02-npm-kit.md) | Storybook addon |
| [03-browser-extension.md](03-browser-extension.md) | Strategy B fallback |
| [06-ai-redesign-layer.md](06-ai-redesign-layer.md) | Adjacent stretch only; **not** an AI redesign product |

### Explicitly out of scope (v1)

See [00-vision-and-scope.md](00-vision-and-scope.md).

---

## Decisions freeze

Living list of **locked product decisions**, **shipped features**, and **pending / deferred work** lives in [`tasks/inventory.md`](../tasks/inventory.md). Update that file after every implementation slice. This doc keeps the roadmap OPEN index below; do not fork a second full checklist here.

Closed by shipping (also recorded in inventory):

- §17 #4 hotkey → `Alt+Shift+C`
- §17 #5 → both Vite plugin and Next helpers shipped
- §17 #3 working default → `@canvaskit/*` monorepo + `@canvaskit/cli`; live publish deferred
- §17 #1 working default → Strategy A primary; B = Phase 4 fallback only

---

## Open decisions (index)

From master §17:

| # | Decision | Primary owner doc |
|---|----------|-------------------|
| 1 | Primary conversion for extension: Strategy A only vs A+B in v1? | [03-browser-extension.md](03-browser-extension.md) |
| 2 | Brand name + domain for marketing site? | [05-marketing-docs-site.md](05-marketing-docs-site.md), [09-legal-trust-responsible-use.md](09-legal-trust-responsible-use.md) |
| 3 | Publish scope: `@canvaskit/*` monorepo vs single package first? | This doc + [02](02-npm-kit.md) / [07](07-architecture-and-api-contracts.md) — **working default:** monorepo packages publish-ready; CLI is `@canvaskit/cli`; live publish deferred |
| 4 | Hotkey default: none vs Alt/Option+Shift+C? | [02-npm-kit.md](02-npm-kit.md) |
| 5 | Ship Next plugin before or after Vite plugin? | [02-npm-kit.md](02-npm-kit.md) |

### NEW — Journey Clipboard Vault (not in master §17)

| # | Decision | Primary owner doc |
|---|----------|-------------------|
| 6 | Journey Manager host for MVP: panel only vs companion desk app? | **Working default (Phase 5):** npm/extension **panel now**; Mac companion = Tauri scaffold (`apps/desktop`). Owner: [11](11-journey-clipboard-vault.md), [03](03-browser-extension.md), [02](02-npm-kit.md) |
| 7 | Place v1: paste-next only vs paste-all automation? | [11-journey-clipboard-vault.md](11-journey-clipboard-vault.md) |
| 8 | Mode C payload refs vs Mode D Journey? | [07](07-architecture-and-api-contracts.md), [11](11-journey-clipboard-vault.md) |

### Additional gaps noticed while splitting (not resolved in master)

- Allowlist / `initCapture` option schema: **OPEN — not yet specified** ([01](01-core-capture-engine.md), [02](02-npm-kit.md))  
- Event payload shapes: **OPEN — not yet specified** ([01](01-core-capture-engine.md))  
- CLI auth/batch/manifest schemas: **defaults shipped in Phase 3** (`~/.canvaskit/credentials.json`, `batch-state.json`, `{ routes: [{ url }] }`); OAuth app registration still **OPEN** ([04](04-cli-and-agent-skills.md))  
- Mode B poll limits: **OPEN — not yet specified** ([07](07-architecture-and-api-contracts.md))  
- AI redesign-generation layer: **OPEN — not yet specified**; not MVP ([06](06-ai-redesign-layer.md))  
- Telemetry vs “no telemetry by default” for time-to-first-paste metric: **OPEN — not yet specified** ([07](07-architecture-and-api-contracts.md), [05](05-marketing-docs-site.md))  
- Vault storage schema / soft cap / retention: **OPEN — not yet specified** ([11](11-journey-clipboard-vault.md))  
- Whether Phase 0.5 is accepted into the committed roadmap: **OPEN — not yet specified** ([11](11-journey-clipboard-vault.md))  

---

## Phased scope (this index doc)

| Phase | Index-doc responsibility | Definition of done |
|-------|--------------------------|--------------------|
| Before each phase | Confirm open decisions blocking that phase; refresh [08](08-competitive-landscape.md) | Blocking §17 items for the phase are decided or explicitly deferred with owner |
| 90 days post-launch | Track §14 metrics | Metrics reviewed against targets |

---

## Open questions

- Order of resolving §17 decisions before Phase 0 publish (name before npm): **OPEN — not yet specified** (logical dependency exists; sequence not mandated).  
- Whether Phase 0 “2–3 weeks” is a hard schedule or estimate only: **OPEN — not yet specified**.
