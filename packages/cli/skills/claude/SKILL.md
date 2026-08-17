---
name: capture-kit
description: Wire Capture Kit so the user can capture live web UI into editable Figma layers via clipboard paste.
---

# Capture Kit (Claude Code)

Help the developer install and verify **Capture Kit** (`@canvaskit/capture`) in their frontend app.

## Preferred install

```bash
npx --yes @canvaskit/cli skill install --claude --global
```

This writes `~/.claude/skills/capture-kit/SKILL.md`. Then install the kit:

```bash
npm i -D @canvaskit/capture
# or: pnpm add -D @canvaskit/capture
```

## Steps

1. Add `@canvaskit/capture` as a **devDependency**.
2. In the local-dev app entry, add:

```ts
import "@canvaskit/capture/auto";
```

   Or:

```ts
import { initCapture } from "@canvaskit/capture";
initCapture();
```

3. Confirm the floating capture control on `localhost` (or another allowlisted host).
4. Capture entire screen or a selected element; user pastes into Figma (`⌘V` / `Ctrl+V`).
5. Never vendor Figma’s `capture.js`; never invent MCP blob-import APIs.
6. For CLI Mode B / batch: `npx canvaskit auth` then `npx canvaskit file <url> --file <fileKey>`.

## Safety

- Prefer development-only imports.
- Production no-op unless explicitly forced.
