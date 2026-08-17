# Capture Kit — Mac Journey companion

Tauri 2 scaffold for a **paste-centric** Journey Manager coach. Does **not** invent
OS drag-and-drop onto the Figma canvas.

## What ships in Phase 5

- React UI (`pnpm --filter @canvaskit/desktop dev`) — journey list, Paste next /
  Compose coach copy, localhost deep-link help
- Shared vault types via `@canvaskit/core` (browser `localStorage` when running
  the Vite shell)
- `src-tauri/` config stub for packaging as a native Mac window later

## Run (UI shell — no Rust required)

```bash
pnpm --filter @canvaskit/desktop dev
# → http://localhost:1420
```

```bash
pnpm --filter @canvaskit/desktop build
```

## Native window (requires Rust)

1. Install [rustup](https://rustup.rs/) and Xcode CLT on macOS
2. `cargo install tauri-cli --version "^2"`
3. Complete Tauri init if needed (`pnpm dlx @tauri-apps/cli@2 init` against this app)
4. `pnpm --filter @canvaskit/desktop exec tauri dev`

## Roadmap

- Map vault to `~/.canvaskit/journey-vault.json`
- Menu bar / tray for Paste next
- Optional sync with extension storage (local-first only)

## Non-goals

- Figma canvas DnD
- Cloud vault
- Mac App Store polish (this phase)
