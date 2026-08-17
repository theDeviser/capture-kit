# Capture Kit

Turn live web UI into **editable Figma layers** — not screenshots.

Capture Kit orchestrates [Figma Code to Canvas](https://developers.figma.com/docs/figma-mcp-server/code-to-canvas/) so your team can capture a full screen or a single component from localhost, staging, or any allowlisted app, then paste into Figma as real design layers.

## Why teams use it

- **Editable frames** from the real product, not flat images  
- **In-app floating UI** for engineers; works with modern frontend stacks  
- **Clipboard path (Mode A)** — paste with ⌘V / Ctrl+V; no MCP required for human paste  
- **Local capture history** — URL, viewport, selector, timestamp for design tickets  
- **Dev-safe by default** — production no-op unless you explicitly enable capture  

## Install

Package name (current / temporary): `@canvaskit/capture`

This monorepo uses **pnpm** to build and link workspaces. Packages still publish to the **npm registry** — end users can install with either:

```bash
npm i -D @canvaskit/capture
# or
pnpm add -D @canvaskit/capture
```

CLI (Phase 3):

```bash
npm i -D @canvaskit/cli playwright
npx playwright install chromium
npx canvaskit --help
```

Publish is **deferred** until the final package name is decided. Maintainers: `pnpm publish:dry` from the repo root.

```ts
// Dev entry (Vite / React / Vue / etc.)
import "@canvaskit/capture/auto";
```

Or programmatically:

```ts
import { initCapture, destroy } from "@canvaskit/capture";

initCapture({
  // force: true,        // required on non-allowlisted hosts / demos
  // allowlist: ["*.acme.test"],
  position: "bottom-right",
});

// later
destroy();
```

Allowlisted by default: `localhost`, `127.0.0.1`, `*.local`, private LAN. Production builds are inactive unless `force: true` or `CANVAS_CAPTURE=1`.

## Capture → Figma

1. Open your app with the kit mounted  
2. Use the floating control: **Entire screen** or **Select element**  
3. Paste into an open Figma file (`⌘V` / `Ctrl+V`)  

Conversion is performed by Figma’s hosted Code to Canvas runtime. Capture Kit loads that script from Figma and never vendors `capture.js`.

## License

Proprietary software. Copyright © Capture Kit. All rights reserved.  
Unauthorized copying, distribution, or publication of this software is prohibited except as permitted under a written commercial license.

Figma® and Code to Canvas are trademarks of their respective owners. Capture Kit is not affiliated with or endorsed by Figma, Inc.

## Support

For licensing and product access, contact your Capture Kit account owner or the team that provisioned your workspace.
