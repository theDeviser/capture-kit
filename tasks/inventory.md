# Capture Kit — living inventory

**Source of truth for shipped vs pending.** Update this file in the same commit as every implementation slice.  
Roadmap OPEN index remains [`figma-docs/10-roadmap-and-open-decisions.md`](../figma-docs/10-roadmap-and-open-decisions.md). Phase board: [`phases.md`](phases.md).

Last updated: 2026-08-17 (Phase 6 complete)

---

## Locked decisions (frozen)

| Decision | Choice |
|----------|--------|
| Package scope | Temporary `@canvaskit/*` until brand (#2); live npm publish deferred; packages publish-ready (`pnpm publish:dry`) |
| CLI package | Separate `@canvaskit/cli` (bin `canvaskit`), not folded into capture UI |
| Conversion engine | Orchestrate Figma Code to Canvas; **never vendor** `capture.js` |
| Mode B | File-submit + poll only; **no** invented MCP clipboard/kiwi blob import |
| Place path | **Paste-centric**; do not promise OS DnD onto Figma canvas as editable layers |
| AI redesign | **Not MVP** ([figma-docs/06](../figma-docs/06-ai-redesign-layer.md)) |
| Marketing type | Plus Jakarta Sans (not Inter / Syne / DM Sans) |
| Marketing color | **Figma canvas gray + `#0D99FF`** (Phase 5); no purple clone of Wispr/capturekit.dev |
| Agent icons | Official Cursor + Claude marks (monochrome `currentColor`); no `filter: invert` |
| Agent install | Cursor `cursor.com/link/prompt` + Claude `claude-cli://` + `npx @canvaskit/cli skill install` |
| Crawl policy | Advisory `robots.txt` / `llms.txt` — honor system, not DRM |
| Hotkey (#4) | **Closed by ship:** default `Alt+Shift+C` |
| Vite vs Next (#5) | **Closed by ship:** both `@canvaskit/vite-plugin` and `@canvaskit/next` |
| Webpack / Astro | **Closed by ship (thin):** `@canvaskit/webpack-plugin`, `@canvaskit/astro` |
| Extension conversion (#1) | **Strategy A primary; Strategy B = fetch+inline fallback** (still Figma CDN) |
| Vault place (#7) | Paste-next + guided paste-all + experimental Compose & copy once |
| Journey Manager host (#6) | **Panel now** (npm/extension); **Mac companion** = Phase 5 Tauri scaffold |
| PII scrub (#12) | **Default-on local heuristics** before Mode A; toggle off for raw; no cloud |
| Monorepo installer | pnpm; packages target **npm registry** (users may use npm or pnpm) |
| License | Proprietary / UNLICENSED |

---

## Shipped (by phase)

### Phase −1 — Bootstrap
- Docs `figma-docs/00–11`, agent OS, git, folder scaffold

### Phase 0 — Foundations
- `@canvaskit/core`, `@canvaskit/capture` (`/auto`, init, FAB)
- Allowlist, picker, history, marketing demo

### Phase 0.5 — Journey Clipboard Vault
- Store/replay Mode A payloads; Journey Manager; paste-next / guided paste-all
- Honest one-OS-clipboard UX
- Tests: J1–J7 pass; **J8 HITL pending**

### Phase 1 — Framework DX
- vite-plugin, next, react; Alt+Shift+C; 5 stack guides

### Phase 2 — Extension
- MV3 Strategy A; picker; `chrome.storage.local` history; Add to Chrome CTA

### Phase 3 — Agents & batch
- `@canvaskit/cli` open/file/batch/skill/auth
- Agent deeplinks; publish-ready; llms/robots

### Phase 4 — Fidelity & power
- Living inventory (this file)
- Compose-one-clipboard (`composeJourneyPayload` + Journey **Compose & copy once**)
- `@canvaskit/storybook` decorator / preview helpers
- Strategy B: fetch+inline CDN script when script-tag load fails
- Guided auto-walk: `canvaskit walk` → Mode A into page journey vault
- Tests: REG-*, compose, walk, loadScript B, storybook unit

### Phase 5 — Launch readiness
- Chrome audit + [`design-slots.md`](design-slots.md)
- Marketing redesign: Wispr IA × Figma canvas theme + Framer Motion; `/privacy` stub
- Thin `@canvaskit/webpack-plugin` + `@canvaskit/astro`
- Mac companion scaffold: `apps/desktop` (Vite UI + Tauri config stub)
- Decision #6 closed: panel host now + Mac coach scaffold

### Phase 6 — Trust, discoverability & capture UX
- Local PII scrub engine ([figma-docs/12](../figma-docs/12-privacy-scrub-engine.md)) — default-on in `captureForClipboard`
- `/docs` + SEO (sitemap, OG, JSON-LD, robots allow search engines)
- Landing declutter; metrics; MCP-vs-clipboard; privacy scrub band; quote cards
- Official Cursor + Claude simple-icons marks
- FAB chevron destination + journey `previewDataUrl` thumbs

---

## Pending — deferred / HITL / blocked (known, not forgotten)

| Item | Disposition |
|------|-------------|
| HITL J8 — Figma paste editability | Human confirm in Figma |
| HITL J-compose — multi-frame editability of composed paste | Human confirm in Figma |
| Live `npm publish` / package rename | HITL after brand (#2) |
| Figma OAuth app registration | HITL / docs OPEN |
| Chrome Web Store listing | Deferred (privacy stub shipped for prep) |
| Figma plugin OS canvas DnD | **Deferred — product constraint** (paste-centric) |
| Cloud / team vault | **Deferred — local-first** |
| AI redesign layer | **Out of scope** |
| Unattended Accessibility paste-all | **Deferred — fragile** |
| Invented Figma MCP blob import | **Never** |
| Capture FAB visual redesign | **Phase 6 shipped** (chevron dest + thumbs); further polish deferred |
| True alternate serializer (non–capture.js) | Research deferred; B today = CDN inject via fetch |
| Full Mac App Store / tray polish | Roadmap after Tauri + rustup on build machine |

---

## Packages

| Package | Role | Publish-ready |
|---------|------|---------------|
| `@canvaskit/core` | Shared primitives | yes |
| `@canvaskit/capture` | npm FAB kit | yes |
| `@canvaskit/vite-plugin` | Vite inject | yes |
| `@canvaskit/webpack-plugin` | Webpack inject (thin) | yes |
| `@canvaskit/astro` | Astro integration (thin) | yes |
| `@canvaskit/react` | React helpers | yes |
| `@canvaskit/next` | Next helpers | yes |
| `@canvaskit/cli` | CLI | yes |
| `@canvaskit/storybook` | Storybook addon | yes |
| `@canvaskit/extension` | Chrome MV3 | private |
| `@canvaskit/web` | Marketing | private |
| `@canvaskit/desktop` | Mac companion UI | private |

---

## Surfaces

- Marketing: `apps/web` — Wispr-IA landing, privacy, playground, agent buttons, Chrome CTA, llms/robots
- Skills: `skills/cursor`, `skills/claude` (+ CLI bundle)
- Extension: `packages/extension/dist` load-unpacked
- Storybook: `@canvaskit/storybook/preview` decorators
- Desktop: `apps/desktop` Journey coach (Vite; Tauri when Rust available)
