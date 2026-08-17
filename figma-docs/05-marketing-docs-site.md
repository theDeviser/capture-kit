# 05 — Marketing / docs site

**Source:** [FIGMA_CAPTURE_WRAPPER_PRD.md](../FIGMA_CAPTURE_WRAPPER_PRD.md) §§5.5, 8.1 (prompt + time-to-first-paste), 9.5, §13 Phase 0 (marketing bullets), §14 (related metric)

## Scope

This document owns the **marketing and docs site**: visitor conversion, live demo, pasteable agent prompt, framework install tabs, responsible-use notice on the site, and public badges/changelog. It does **not** own npm implementation ([02-npm-kit.md](02-npm-kit.md)), CLI skill binary behavior ([04-cli-and-agent-skills.md](04-cli-and-agent-skills.md)), or the full legal policy text ([09-legal-trust-responsible-use.md](09-legal-trust-responsible-use.md)) — the site must *surface* responsible-use notice and link to legal as needed.

## Depends on

- [00-vision-and-scope.md](00-vision-and-scope.md)  
- [02-npm-kit.md](02-npm-kit.md) — install stories the docs describe  
- [09-legal-trust-responsible-use.md](09-legal-trust-responsible-use.md) — naming / attribution for public copy  

---

## Goal

Convert visitors → install in &lt;60s; give agents a pasteable prompt.

Must include (parity+ vs [lets-vibe figma-capture](https://lets-vibe.com/figma-capture)):

- Hero + live interactive demo (force-enabled capture on the marketing page itself)  
- Copy-paste **agent prompt** for Cursor / Claude / Copilot  
- Framework tabs: Next, Vite React, Vue, plain HTML  
- Comparison: clipboard vs Send to Figma file  
- Responsible-use notice  
- Changelog + GitHub stars / npm version badges  

**NEW — Journey narrative (when [11](11-journey-clipboard-vault.md) ships):** Supporting story for capturing a whole journey without clipboard overwrite / without MCP; honest paste-next / paste-all UX (not DnD-into-Figma). Exact copy **OPEN — not yet specified**.

Monorepo location proposed: `apps/web/` — [07-architecture-and-api-contracts.md](07-architecture-and-api-contracts.md).

---

## Functional requirements — marketing site (P0 alongside npm)

- [ ] Live demo with `force: true`  
- [ ] Agent prompt block  
- [ ] Framework install tabs  
- [ ] Privacy / permission copy  

---

## Agent prompt (Path 1 — owned here)

From master §8.1:

```text
Install @canvaskit/capture as a devDependency.
Add the Vite plugin (or Next helper) so it only runs in development,
OR add: import '@canvaskit/capture/auto' to the app entry.
Confirm the capture button appears on localhost and can capture
entire screen or a selected element for paste into Figma.
```

3. Agent installs + wires; user captures + pastes  

**Success metric:** Time-to-first-paste &lt; 5 minutes.

Related 90-day metric (master §14): Time-to-first-paste (docs quiz / analytics opt-in) median &lt; 5 min — full metrics table in [10-roadmap-and-open-decisions.md](10-roadmap-and-open-decisions.md).

---

## Phase 2 docs coordination

Phase 2 includes deep-link from docs **“Add to Chrome”** (extension). That link lives on this site once the extension ships — requirement sourced from master §13 Phase 2; extension ownership remains [03-browser-extension.md](03-browser-extension.md).

---

## Phased scope

| Phase | In scope for marketing/docs | Definition of done |
|-------|----------------------------|--------------------|
| **Phase 0 — Foundations** | Marketing site MVP + agent prompt; public GitHub presence complementary to npm publish | Live demo with `force: true`, agent prompt block, framework tabs (Next, Vite React, Vue, plain HTML), clipboard vs file comparison, responsible-use notice, changelog/badges |
| **Phase 1 — Framework DX** | Docs for 5 stacks (with npm Phase 1) | Five stack install guides published on the docs site |
| **Phase 2** | “Add to Chrome” deep-link | Docs link to Web Store / install instructions when extension is available |

---

## Open questions

- Brand name + domain for marketing site? (master §17 #2)  
- Analytics for time-to-first-paste “docs quiz / analytics opt-in”: **OPEN — not yet specified** (metric named; instrumentation not).  
- Exact visual brand (“pink/brand button” referenced in npm onboarding): **OPEN — not yet specified**.
