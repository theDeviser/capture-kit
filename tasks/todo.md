# Current todo — Phase 0 Foundations

> Core + npm kit + marketing site. Temporary package name `@canvaskit/capture` until human provides final publish name. No `npm publish` yet.

## Checklist

- [x] pnpm workspaces + TypeScript / tsup / Vitest root
- [x] `packages/core` (allowlist, loadScript, capture, picker, history, events, prodGate) + tests
- [x] `packages/capture` UI + `/auto` + `initCapture` / `captureNow` / `destroy`
- [x] `apps/web` marketing MVP (force demo, tabs, agent prompt, legal)
- [x] `pnpm test` + `pnpm build` green
- [x] Chrome DevTools MCP visual verify (hero, demo, install tabs, floating toolbar, history panel)
- [x] Update phases; commit + push (no npm publish)

## Review

### Results

- **Tests:** 11 passed (core 10 + capture 1)
- **Build:** `@canvaskit/core`, `@canvaskit/capture`, `@canvaskit/web` OK
- **Chrome MCP:** `http://localhost:5173/` — Capture Kit brand hero, live demo, install tabs, agent prompt, Mode A/B copy, responsible use; floating toolbar (Entire screen / Select element / History) present with `data-h2d-ignore`
- **Manual HITL:** Paste one Mode A capture into Figma still required for end-to-end editability proof
- **npm publish:** deferred until final package name is provided

### Package rename note

Temporary id `@canvaskit/capture` / `@canvaskit/core`. Change `packages/*/package.json` `name` + [`packages/capture/src/packageName.ts`](../packages/capture/src/packageName.ts) when ready.
