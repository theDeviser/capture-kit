# `@canvaskit/cli`

CLI for Capture Kit — Mode A `open`, Mode B `file` / `batch`, skill installers, auth helper.

- **Owning PRD:** [figma-docs/04-cli-and-agent-skills.md](../../figma-docs/04-cli-and-agent-skills.md)
- **Status:** Phase 3

## Install

```bash
npm i -D @canvaskit/cli playwright
npx playwright install chromium
# or: pnpm add -D @canvaskit/cli playwright
```

```bash
npx canvaskit --help
```

pnpm is the monorepo installer; packages publish to the **npm registry** — end users can use npm or pnpm.

## Commands

| Command | Purpose |
|---------|---------|
| `canvaskit auth [--token]` | Store token at `~/.canvaskit/credentials.json` (or use `FIGMA_ACCESS_TOKEN`) |
| `canvaskit skill install [--cursor\|--claude\|--all] [--global\|--project]` | Write bundled `SKILL.md` |
| `canvaskit open <url>` | Headed Playwright Mode A (clipboard) |
| `canvaskit file <url> --file <fileKey>` | Mode B via Figma MCP `generate_figma_design` + poll |
| `canvaskit batch --file <key> --manifest routes.json` | Batch with resume (`~/.canvaskit/batch-state.json`) |
| `canvaskit batch --file <key> --sitemap <url>` | Sitemap ingestion |
| `canvaskit batch --file <key> --base-url <url> --routes /,/a` | Inline routes |
| `canvaskit walk --base-url <url> --routes /,/a` | Guided Mode A walk → page journey vault |

Never vendors Figma `capture.js` — always loads from Figma CDN. Strategy A = script tag; Strategy B (core) = fetch+inline if script tag fails.

## Auth notes

Full OAuth app registration is deferred. Use a token from an authenticated Figma MCP session (`FIGMA_ACCESS_TOKEN`) until product docs specify the OAuth client flow.

## Publish

Package is publish-ready (`publishConfig.access=public`). Live `npm publish` waits on brand/name decision — use `pnpm publish:dry` from the monorepo root.
