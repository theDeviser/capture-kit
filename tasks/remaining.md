# Remaining work

Living backlog. Check off when merged; do not invent scope beyond [`figma-docs/`](../figma-docs/).  
**Full shipped + pending map:** [`inventory.md`](inventory.md) (edit after every implementation).

## Phase 0.5 — Journey Clipboard Vault

- [x] Store/replay Mode A payloads + Journey Manager + paste-next / guided paste-all
- [x] Chrome J1–J7 real capture path
- [ ] HITL J8 — human confirms Figma paste editability
- [x] Honest UX: one OS clipboard slot; Paste next → Figma ⌘V → repeat
- [x] Compose N steps into one clipboard (experimental) — Phase 4 shipped
- [ ] **Backlog:** Unattended paste-all / Accessibility automation

## Phase 1 — Framework DX

- [x] Vite / Next / React helpers, hotkey, SPA rebind, 5 stack guides

## Marketing / docs (current)

- [x] Landing redesign v2
- [x] Phase 5 Wispr-IA × Figma theme + Framer Motion
- [x] `/playground` multi-page demo
- [x] `/privacy` stub (Web Store prep)
- [x] Cursor + Claude SVG agent icons
- [x] Plus Jakarta Sans; design-slots audit

## Phase 2 — Anywhere capture

- [x] Chrome MV3 extension scaffold (Strategy A inject)
- [x] Element picker parity with npm kit
- [x] Shared history schema (`HistoryRecord` / `canvaskit:capture-history` in `chrome.storage.local`)
- [x] Marketing “Add to Chrome” CTA (load-unpacked until Web Store URL)
- [x] Journey Manager host decision — **panel now**; Mac companion Phase 5 scaffold
- [ ] Web Store listing (privacy stub exists)

## Phase 3 — Agents & batch

- [x] `@canvaskit/cli` — `open` / `file` / `batch` / `skill install` / `auth`
- [x] Cursor + Claude skill installers + marketing deeplinks
- [x] Routes / sitemap / manifest batch + resume state
- [x] Publish-ready packages (`pnpm publish:dry`); live publish deferred (name TBD)
- [x] `llms.txt` / `robots.txt` (advisory)
- [ ] Full Figma OAuth app registration (HITL / docs OPEN)
- [ ] Live `npm publish` after brand decision

## Phase 4 — Fidelity & power

- [x] Compose N payloads into one clipboard (experimental UI + core)
- [x] Storybook addon (`@canvaskit/storybook`)
- [x] Strategy B fallback (CDN fetch+inline when script tag blocked)
- [x] Guided auto-walk (`canvaskit walk` → journey vault)
- [x] Living inventory [`inventory.md`](inventory.md)
- [ ] Figma plugin OS canvas DnD — deferred (paste-centric)
- [ ] Cloud / team vault — deferred (local-first)

## Phase 5 — Launch readiness

- [x] Design-slots + UX audit
- [x] Landing redesign + Chrome verify
- [x] Webpack + Astro thin packages
- [x] Mac companion scaffold (`apps/desktop`)
- [ ] Full Tauri native build (needs rustup on machine)
- [x] Inventory + test-cases + phases updated

## Phase 6 — Trust, discoverability & capture UX

- [x] Local PII scrub (default-on) + docs 12
- [x] `/docs` + SEO
- [x] Landing declutter / metrics / MCP / privacy cards / icons
- [x] FAB chevron + journey thumbnails
- [x] Verify + merge

## Deferred / explicit non-goals (near-term)

- [ ] Capture FAB further polish (Phase 6 chevron+thumbs shipped)
- [ ] `npm publish` / final package rename (note: capturekit.dev is a different Screenshot API product) — packages are **publish-ready**; dry-run via `pnpm publish:dry`
- [ ] Mode B MCP server + true Cursor MCP install deeplink
- [ ] Cloud / team vault
- [ ] AI redesign layer
- [ ] Invented Figma MCP blob import
- [x] Webpack / Astro thin plugins (Phase 5)
