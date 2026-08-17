# 01 — Core capture engine

**Source:** [FIGMA_CAPTURE_WRAPPER_PRD.md](../FIGMA_CAPTURE_WRAPPER_PRD.md) §§4.3, 5.1, 8.5, 9.1, 9.6 (engine-level stretch), §13 Phase 0 (core bullets)

## Scope

This document owns the **shared capture core**: conversion strategies A/B, load/`captureForDesign` behavior, entire-screen and element-picker UX primitives, allowlist/prod no-op gates, `data-h2d-ignore`, delay, Figma toolbar suppress, shared events, and shared empty/error product states. It does **not** own npm entries, extension MV3 shell, CLI commands, marketing site, Mode A/B/C narrative detail or history JSON schema (see [07-architecture-and-api-contracts.md](07-architecture-and-api-contracts.md)), or competitive positioning (see [08-competitive-landscape.md](08-competitive-landscape.md)).

## Depends on

- [00-vision-and-scope.md](00-vision-and-scope.md) — orchestration vs conversion  
- [07-architecture-and-api-contracts.md](07-architecture-and-api-contracts.md) — hash/API contract, Mode A/B/C, history schema, NFRs  

---

## Role in the product

From the surface map (master §5.1), all surfaces sit on a **shared core**:

- loadScript · modes · picker · history · ignore attrs · events  

Surfaces that consume this core: [02-npm-kit.md](02-npm-kit.md), [03-browser-extension.md](03-browser-extension.md), [04-cli-and-agent-skills.md](04-cli-and-agent-skills.md).

---

## Conversion strategies

```
Strategy A — Figma-hosted (primary for npm localhost)
  load capture.js → window.figma.captureForDesign() → clipboard or MCP submit

Strategy B — Local serializer (primary for many extensions; optional Kit fallback)
  walk DOM → style diff → kiwi / text/html clipboard → paste in Figma
```

**MVP:** Strategy A for npm + agent/CLI; Strategy B researched for extension Phase 2 if CSP blocks A.

**Never** vendor Figma’s `capture.js`; always load from `https://mcp.figma.com/mcp/html-to-design/capture.js`.

Hash / programmatic API details: [07-architecture-and-api-contracts.md](07-architecture-and-api-contracts.md).

---

## Functional requirements — shared core (P0)

- [ ] Load Figma `capture.js` once; await `window.figma.captureForDesign`  
- [ ] Entire viewport / document capture  
- [ ] Element picker with hover highlight  
- [ ] Mark kit UI with `data-h2d-ignore` (exclude from capture)  
- [ ] Configurable delay before capture  
- [ ] Suppress or keep Figma’s native toolbar (`suppressFigmaUi`)  
- [ ] Events: `canvas-capture:success` / `error` / `history`  
- [ ] Allowlist host matcher (not only localhost)  
- [ ] Production no-op by default  

Allowlist expectation (from positioning requirements, master §4.2): allow `localhost`, `127.0.0.1`, `*.local`, private LAN ranges, configurable allowlist, `force` / env flag — surface wiring of env flags is owned by npm/CLI docs; the **matcher capability** is core.

---

## Empty / error states (shared product UX)

| State | Message / action |
|-------|------------------|
| Not on allowlisted host | Explain gate; link to config / extension |
| `capture.js` failed to load | Network / CSP help; suggest extension Strategy B |
| Clipboard permission denied | Ask for gesture / permissions |
| MCP 409 already submitted | Generate new captureId |
| Huge page timeout | Suggest element capture / increase delay |

Exact copy strings, error codes, and config schema for allowlist: **OPEN — not yet specified**.

---

## Stretch (engine-adjacent, P2+ — not MVP)

From master §9.6 / Phase 4, engine-level stretch only:

- [ ] Capture multi-step flows (guided click path → N frames)  
- [ ] React Fiber / Vue component name annotations  

**NEW — related productization:** Manual multi-step **journey** capture (store Mode A payloads, review, paste-next) is owned by [11-journey-clipboard-vault.md](11-journey-clipboard-vault.md) as proposed **Phase 0.5**, not only Phase 4 guided auto-walk. This file retains the guided auto-walk stretch; do not treat AI redesign ([06](06-ai-redesign-layer.md)) as part of journey.

Other §9.6 items (Storybook addon, design-token hints, team cloud, Figma plugin) are owned elsewhere or future — see [02-npm-kit.md](02-npm-kit.md), [06-ai-redesign-layer.md](06-ai-redesign-layer.md), [10-roadmap-and-open-decisions.md](10-roadmap-and-open-decisions.md), [11-journey-clipboard-vault.md](11-journey-clipboard-vault.md).

---

## Phased scope

| Phase | In scope for core | Definition of done |
|-------|-------------------|--------------------|
| **Phase 0 — Foundations** | `core` package primitives; host allowlist + prod no-op; element picker + entire screen; history (local) as core capability | Shared core can load Strategy A, capture entire screen or a selected element, apply allowlist/prod no-op, emit success/error/history events, and exclude kit UI via `data-h2d-ignore` |
| **Phase 2 — Anywhere capture** | Shared history schema (with extension) | History record shape is shared across npm + extension per [07](07-architecture-and-api-contracts.md) |
| **Phase 4 — Fidelity & power** | Strategy B serializer fallback (or partner with open libs); multi-step flow capture | Strategy B path researched/implemented as fallback when CSP blocks A; multi-step **guided** flow capture available as stretch; journey vault MVP owned by [11](11-journey-clipboard-vault.md) Phase 0.5 |

Phase 1 (framework DX) and Phase 3 (CLI/skills) do not add new core conversion strategies beyond what Phase 0 defines.

---

## Open questions

- Exact allowlist config schema (`force`, `CANVAS_CAPTURE=1`, LAN CIDR lists): **OPEN — not yet specified**.
- Event payload shapes for `canvas-capture:success` / `error` / `history`: **OPEN — not yet specified**.
- Default and max `figmadelay` / timeout values for huge pages: **OPEN — not yet specified** (error table says “increase delay” only).
- Strategy B ownership (in-house vs partner libs) for Phase 4: **OPEN — not yet specified** (also extension decision in [03](03-browser-extension.md) / [10](10-roadmap-and-open-decisions.md)).
