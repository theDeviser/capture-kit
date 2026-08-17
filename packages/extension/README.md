# `@canvaskit/extension`

Chrome MV3 extension — capture any open tab into editable Figma layers.

- **Owning PRD:** [figma-docs/03-browser-extension.md](../../figma-docs/03-browser-extension.md)
- **Status:** Phase 2 **scaffold** (Strategy A inject)

## Load unpacked (dev)

```bash
pnpm --filter @canvaskit/extension build
```

Chrome → `chrome://extensions` → Developer mode → **Load unpacked** → select `packages/extension/dist`.

## Current scope

- Popup: Entire screen / Select element (select still uses Figma toolbar flow)
- Injects hosted `capture.js` (never vendored)
- Permissions: `activeTab`, `scripting`, `clipboardWrite`, localhost + mcp.figma.com

## Next

- Element picker parity with npm kit
- Journey Manager host decision ([figma-docs/10](../../figma-docs/10-roadmap-and-open-decisions.md) #6)
- Web Store listing + privacy policy
- Docs “Add to Chrome” deep-link
