# 02 — npm kit

**Source:** [FIGMA_CAPTURE_WRAPPER_PRD.md](../FIGMA_CAPTURE_WRAPPER_PRD.md) §§4.2 (npm-relevant beat-ons), 5.2, 8.2, 9.2, 9.6 (Storybook), 12, §13 Phases 0–1

## Scope

This document owns the **in-app npm package** surface: package entries (`/auto`, main API, React/Vite/Next helpers, CDN), framework support matrix, manual developer onboarding, and npm-specific requirements (plugins, hotkey, SPA rebind, prod safety). It does **not** own shared core primitives ([01-core-capture-engine.md](01-core-capture-engine.md)), Mode A/B/C or history schema ([07-architecture-and-api-contracts.md](07-architecture-and-api-contracts.md)), the Chrome extension ([03-browser-extension.md](03-browser-extension.md)), CLI/skills ([04-cli-and-agent-skills.md](04-cli-and-agent-skills.md)), or the marketing site ([05-marketing-docs-site.md](05-marketing-docs-site.md)).

## Depends on

- [00-vision-and-scope.md](00-vision-and-scope.md)  
- [01-core-capture-engine.md](01-core-capture-engine.md)  
- [07-architecture-and-api-contracts.md](07-architecture-and-api-contracts.md)  

---

## Goal

One install works for React, Next.js (App + Pages), Vite, Remix, Astro, Vue, SvelteKit, CRA, plain HTML.

**Framework note:** Capture targets the **rendered DOM**, not JSX source. Any stack that paints HTML in Chromium is supported. No React-specific conversion required for MVP (optional Fiber labels = stretch — see [01](01-core-capture-engine.md)).

---

## Package entries

| Entry | Purpose |
|-------|---------|
| `@canvaskit/capture/auto` | Side-effect mount on allowlisted hosts |
| `@canvaskit/capture` | `initCapture()`, `captureNow()`, `destroy()` |
| `@canvaskit/capture/react` | `<CaptureProvider />` / `useCapture()` |
| `@canvaskit/capture/vite` | Dev-only plugin injects auto import |
| `@canvaskit/capture/next` | `withCanvasCapture(nextConfig)` or instrumentation hook |
| CDN ESM | `https://esm.sh/@canvaskit/capture` for no-bundler HTML |

Working package name `@canvaskit/capture` is **proposed** — see [09-legal-trust-responsible-use.md](09-legal-trust-responsible-use.md).

**Dev-only safety:** Default allowlist; tree-shake / no-op when `NODE_ENV === 'production'` unless `force` or `CANVAS_CAPTURE=1`.

Exact TypeScript signatures for `initCapture` / options object: **OPEN — not yet specified**.

---

## Requirements derived from competitive “beat on” (master §4.2)

These are product requirements already stated against the closest peer:

| Requirement | npm implication |
|-------------|-----------------|
| Wider hostname gate | Use core allowlist: `localhost`, `127.0.0.1`, `*.local`, private LAN, configurable allowlist, `force` / env flag |
| Manual import only (peer gap) | Ship Vite / Next / Webpack / Astro plugins + `import '@canvaskit/capture/auto'` |
| Hotkey fights copy (peer gap) | Configurable hotkey; default that doesn’t steal Ctrl/Cmd+C |
| SPA blindness (peer gap) | Re-bind on `pushState` / Next App Router navigations |
| Provenance | Capture history via shared Mode C — see [07](07-architecture-and-api-contracts.md) |

Webpack / Astro plugin checklist items beyond Vite/Next: named in §4.2; dedicated checklist rows in §9.2 only list Vite + Next + React — treat Webpack/Astro as required by §4.2 with implementation detail **OPEN — not yet specified**.

---

## Functional requirements — npm kit (P0)

- [ ] `/auto` entry  
- [ ] `initCapture` / `captureNow` / cleanup  
- [ ] Vite plugin  
- [ ] Next.js integration helper  
- [ ] React optional helper  
- [ ] ESM + TypeScript types  
- [ ] Zero runtime deps (peer: none)  

NFR bundle size (&lt; 15 KB gzipped for npm UI) and related: [07-architecture-and-api-contracts.md](07-architecture-and-api-contracts.md).

---

## Framework support matrix

| Stack | How Kit attaches | Notes |
|-------|------------------|-------|
| Vite + React/Vue/Svelte | Plugin or `/auto` in `main.tsx` | Preferred |
| Next.js App Router | `instrumentation-client` / root layout dynamic import in `development` | Avoid SSR executing capture |
| Next.js Pages | `_app.tsx` dynamic import | |
| Remix / React Router | Root entry | |
| Astro | Client island or Vite plugin on app shell | |
| Storybook | Preview `decorators` or addon | Element picker critical |
| Create React App | `/auto` in `index.js` | |
| Angular | `main.ts` import | |
| Plain static HTML | CDN ESM | |
| Electron / Tauri webview | Treat as browser; allowlist `file` / custom hosts | |

**Invariant:** Kit never requires the app to be “HTML files only.” It requires a **browser document**.

Integration Pattern 1 (bundled app) and Pattern 2 (plain HTML): [07-architecture-and-api-contracts.md](07-architecture-and-api-contracts.md).

---

## Onboarding — Path 2 (manual developer)

1. `npm i -D @canvaskit/capture`  
2. Choose framework snippet from docs  
3. Run `npm run dev` → pink/brand button → capture → paste  

Agent-assisted install prompt is owned by [05-marketing-docs-site.md](05-marketing-docs-site.md). Shared error states: [01-core-capture-engine.md](01-core-capture-engine.md).

---

## Stretch (npm-adjacent)

- [ ] Storybook addon (master §9.6 / Phase 4)

**NEW — Journey Clipboard Vault:** CTAs **Add to journey** vs **Copy once**, and optional Journey Manager entry from the npm floating UI, are owned by [11-journey-clipboard-vault.md](11-journey-clipboard-vault.md) (proposed Phase 0.5 / Phase 1 wiring). Exact API **OPEN — not yet specified**.

---

## Phased scope

| Phase | In scope for npm | Definition of done |
|-------|------------------|--------------------|
| **Phase 0 — Foundations** | npm package (`/auto`, `init`, `captureNow`); public npm publish under clear name | DevDependency install + `/auto` or `initCapture` shows capture UI on allowlisted host; entire screen / select element works for clipboard paste |

**Publish status (2026-08):** Packages are **publish-ready** (`publishConfig`, READMEs, `pnpm publish:dry`) under temporary `@canvaskit/*`. Live `npm publish` remains deferred until brand/name (#2 / #3) is decided.
| **Phase 0.5 / 1 (NEW)** | Journey CTAs when vault ships ([11](11-journey-clipboard-vault.md)) | User can add captures to a named journey from npm UI (or deferred to extension — **OPEN**) |
| **Phase 1 — Framework DX** | Vite plugin; Next helper; React helper; docs for 5 stacks; configurable hotkeys / theme / position | Vite and Next helpers ship; React helper available; hotkey configurable and does not default to stealing Ctrl/Cmd+C; SPA rebind on `pushState` / App Router |
| **Phase 4** | Storybook addon | Storybook can attach kit via addon/decorators with element picker |

**Shipped (2026-08):** `@canvaskit/storybook` — `withCanvasCapture` / `@canvaskit/storybook/preview` decorators (`force` default). See [`tasks/inventory.md`](../tasks/inventory.md).

---

## Open questions

- Ship Next plugin before or after Vite plugin? (master §17 #5)  
- Hotkey default: none vs Alt/Option+Shift+C? (master §17 #4)  
- Publish scope: `@canvaskit/*` monorepo vs single package first? (master §17 #3) — also [10](10-roadmap-and-open-decisions.md)  
- Webpack / Astro plugin APIs: **OPEN — not yet specified** (required by §4.2, not detailed in §9.2)  
- Theme / position option schema: **OPEN — not yet specified** (Phase 1 names “configurable … theme / position” only)
