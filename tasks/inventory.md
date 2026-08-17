# Capture Kit — living inventory

**Source of truth for shipped vs pending.** Update this file in the same commit as every implementation slice.  
Roadmap OPEN index remains [`figma-docs/10-roadmap-and-open-decisions.md`](../figma-docs/10-roadmap-and-open-decisions.md). Phase board: [`phases.md`](phases.md).

Last updated: 2026-08-17 (Phase 4 complete)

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
| Marketing color | Teal/ink; no purple clone of capturekit.dev |
| Agent icons | Inline SVG `currentColor`; no `filter: invert` |
| Agent install | Cursor `cursor.com/link/prompt` + Claude `claude-cli://` + `npx @canvaskit/cli skill install` |
| Crawl policy | Advisory `robots.txt` / `llms.txt` — honor system, not DRM |
| Hotkey (#4) | **Closed by ship:** default `Alt+Shift+C` |
| Vite vs Next (#5) | **Closed by ship:** both `@canvaskit/vite-plugin` and `@canvaskit/next` |
| Extension conversion (#1) | **Strategy A primary; Strategy B = fetch+inline fallback** (still Figma CDN) |
| Vault place (#7) | Paste-next + guided paste-all + experimental Compose & copy once |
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

---

## Pending — Phase 4 batch

- [x] Regression gate REG-*
- [x] Compose-one-clipboard
- [x] `@canvaskit/storybook`
- [x] Strategy B fallback (A-primary)
- [x] Guided auto-walk
- [x] Document deferred items; merge

---

## Pending — deferred / HITL / blocked (known, not forgotten)

| Item | Disposition |
|------|-------------|
| HITL J8 — Figma paste editability | Human confirm in Figma |
| HITL J-compose — multi-frame editability of composed paste | Human confirm in Figma |
| Live `npm publish` / package rename | HITL after brand (#2) |
| Figma OAuth app registration | HITL / docs OPEN |
| Chrome Web Store + privacy policy | Deferred |
| Journey Manager host (#6) | OPEN — panel vs companion |
| Figma plugin OS canvas DnD | **Deferred — product constraint** (paste-centric) |
| Cloud / team vault | **Deferred — local-first** |
| AI redesign layer | **Out of scope** |
| Unattended Accessibility paste-all | **Deferred — fragile** |
| Invented Figma MCP blob import | **Never** |
| Webpack / Astro plugins | OPEN in docs |
| Capture FAB visual redesign | Deferred |
| True alternate serializer (non–capture.js) | Research deferred; B today = CDN inject via fetch |

---

## Packages

| Package | Role | Publish-ready |
|---------|------|---------------|
| `@canvaskit/core` | Shared primitives | yes |
| `@canvaskit/capture` | npm FAB kit | yes |
| `@canvaskit/vite-plugin` | Vite inject | yes |
| `@canvaskit/react` | React helpers | yes |
| `@canvaskit/next` | Next helpers | yes |
| `@canvaskit/cli` | CLI | yes |
| `@canvaskit/storybook` | Storybook addon | yes |
| `@canvaskit/extension` | Chrome MV3 | private |
| `@canvaskit/web` | Marketing | private |

---

## Surfaces

- Marketing: `apps/web` — landing, playground, agent buttons, Chrome CTA, llms/robots
- Skills: `skills/cursor`, `skills/claude` (+ CLI bundle)
- Extension: `packages/extension/dist` load-unpacked
- Storybook: `@canvaskit/storybook/preview` decorators
