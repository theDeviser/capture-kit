# Remaining work

Living backlog. Check off when merged; do not invent scope beyond [`figma-docs/`](../figma-docs/).

## Phase 0.5 — Journey Clipboard Vault

- [x] Unsanitized `clipboard.read` + Figma payload validation
- [x] Resolve Mode A when Figma clipboard.write completes (UI promise hang)
- [x] Intercept write payload for journey (no clipboard-read required)
- [x] Chrome J1–J7 real capture path
- [ ] HITL J8 — human confirms Figma paste editability
- [x] Mark Phase 0.5 complete in `phases.md` (agent DoD; J8 noted pending)

## Phase 1 — Framework DX

- [ ] Vite plugin (`@canvaskit/capture/vite` or `packages/vite-plugin`)
- [ ] Next helper (`packages/next`)
- [ ] React helper (`packages/react`)
- [ ] Configurable hotkey (default Alt+Shift+C; never Ctrl/Cmd+C)
- [ ] Theme / position options
- [ ] SPA rebind (`pushState` / `replaceState` / `popstate`)
- [ ] Docs site: 5 stack install guides

## Phase 2 — Anywhere capture

- [ ] Chrome MV3 extension (Strategy A)
- [ ] Deep-link “Add to Chrome” from docs
- [ ] Shared history schema with kit

## Phase 3 — Agents & batch

- [ ] CLI
- [ ] Agent skills polish / distribution
- [ ] Batch capture flows

## Phase 4 — Fidelity & power

- [ ] Guided auto-walk (stretch)
- [ ] Figma plugin DnD (stretch)

## Deferred / explicit non-goals (near-term)

- [ ] Capture FAB visual redesign
- [ ] `npm publish` / final package rename
- [ ] Mode B MCP server + true Cursor MCP install deeplink
- [ ] Compose N payloads into one clipboard
- [ ] Cloud / team vault
- [ ] AI redesign layer
- [ ] Invented Figma MCP blob import
