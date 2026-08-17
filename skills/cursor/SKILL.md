---
name: capture-kit
description: Wire Capture Kit so the user can capture live web UI into editable Figma layers via clipboard paste.
---

# Capture Kit (Cursor)

Help the developer install and verify **Capture Kit** (`@canvaskit/capture`) in their frontend app.

## Preferred install

```bash
npx --yes @canvaskit/cli skill install --cursor --project
```

This writes `.cursor/skills/capture-kit/SKILL.md`. Then install the kit:

```bash
npm i -D @canvaskit/capture
# or: pnpm add -D @canvaskit/capture
```

## Steps

1. Add `@canvaskit/capture` as a **devDependency**.
2. In the app entry used for local development, add:

```ts
import "@canvaskit/capture/auto";
```

   Or call `initCapture()` from `@canvaskit/capture` (use `force: true` only on demos / non-allowlisted hosts).

3. Confirm the floating capture control appears on an allowlisted host (`localhost`, `127.0.0.1`, `*.local`, private LAN).
4. Capture **Entire screen** or **Select element**, then tell the user to paste into Figma with ⌘V / Ctrl+V.
5. Do **not** vendor Figma `capture.js`; the kit loads it from Figma’s CDN.
6. Production should remain a no-op unless `force` or `CANVAS_CAPTURE=1`.
7. For batch / Mode B file capture, use `@canvaskit/cli` (`canvaskit file`, `canvaskit batch`) after `canvaskit auth`.

## Out of scope

- Inventing Figma MCP APIs that import clipboard blobs
- Claiming Capture Kit owns DOM → Figma conversion
