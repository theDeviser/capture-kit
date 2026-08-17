# `@canvaskit/extension`

Chrome MV3 extension — capture any open tab into editable Figma layers.

- **Owning PRD:** [figma-docs/03-browser-extension.md](../../figma-docs/03-browser-extension.md)
- **Status:** Phase 2 deepen (Strategy A + picker + shared history)

## Load unpacked (dev)

```bash
pnpm --filter @canvaskit/extension build
```

Chrome → `chrome://extensions` → Developer mode → **Load unpacked** → select `packages/extension/dist`.

Marketing site CTA **Add to Chrome** points here until a Chrome Web Store URL exists.

## Current scope

- Popup: Entire screen / Select element (kit-style element picker on the page)
- Injects hosted `capture.js` (never vendored)
- Recent captures in `chrome.storage.local` using the same `HistoryRecord` shape / key as `@canvaskit/core` (`canvaskit:capture-history`)
- Permissions: `activeTab`, `scripting`, `clipboardWrite`, `storage`, localhost + mcp.figma.com

## Next

- Journey Manager host decision ([figma-docs/10](../../figma-docs/10-roadmap-and-open-decisions.md) #6)
- Web Store listing + privacy policy
- Optional sync of extension history with page-local kit history
