# Current todo — feature/journey-vault (Phase 0.5)

## Checklist

- [x] Core vault store + clipboard payload APIs + tests
- [x] Capture UI: Add to journey / Copy once + Journey Manager (paste-next, reorder, select, drop)
- [x] Marketing demo copy + changelog 0.2.0 (no GitHub)
- [x] `pnpm test` + `pnpm build` green
- [x] Chrome verify journeys (vault panel, paste-next, Copy once, agent buttons, FAB)
- [x] Mark Phase 0.5 complete; PR merge to main

## Chrome verify (2026-08-17)

- FAB: destination Add to journey / Copy once; Entire / Select / Journey / History
- Journey panel: rename, PII notice, Paste next / Paste all, step list with ↑↓ Drop
- Seeded 3 steps → Paste next → status “Clipboard ready: Cart”; Cart deselected
- Copy once selectable; Add to Cursor / Add to Claude Code still present; no GitHub links
- `data-h2d-ignore` present on kit chrome (32 nodes)
