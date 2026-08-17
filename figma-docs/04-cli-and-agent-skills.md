# 04 — CLI and agent skills

**Source:** [FIGMA_CAPTURE_WRAPPER_PRD.md](../FIGMA_CAPTURE_WRAPPER_PRD.md) §§5.4, 8.1 (skill side), 8.4, 9.4, §11.3 Pattern 5, §13 Phase 3

## Scope

This document owns the **CLI + AI agent skills** surface: multi-page/batch capture, MCP file import commands, Cursor/Claude skill installers, and batch/CI onboarding. It does **not** own the pasteable marketing agent *prompt* copy ([05-marketing-docs-site.md](05-marketing-docs-site.md)), the in-app npm button ([02-npm-kit.md](02-npm-kit.md)), or the Figma hash/MCP contract details ([07-architecture-and-api-contracts.md](07-architecture-and-api-contracts.md)).

## Depends on

- [00-vision-and-scope.md](00-vision-and-scope.md)  
- [01-core-capture-engine.md](01-core-capture-engine.md)  
- [07-architecture-and-api-contracts.md](07-architecture-and-api-contracts.md) — Mode B, history path `~/.canvaskit/history.json`  

---

## Goal

Automate multi-page capture and MCP file import.

| Command (illustrative) | Behavior |
|------------------------|----------|
| `npx @canvaskit/capture open <url>` | Headed browser, clipboard mode + toolbar |
| `npx @canvaskit/capture file <url> --file <fileKey>` | MCP Mode B (like [figma-capture](https://www.npmjs.com/package/figma-capture)) |
| `npx @canvaskit/capture batch --manifest routes.json` | Many routes, unique captureIds |
| `npx @canvaskit/capture skill install` | Drop Cursor / Claude skill markdown |

Full CLI flag schemas, exit codes, and auth subcommand flags: **OPEN — not yet specified** (master shows illustrative commands only; Path 4 also names `npx @canvaskit/capture auth`).

---

## Functional requirements — CLI / skills (P1)

- [ ] `open` clipboard flow  
- [ ] `file` MCP flow with poll  
- [ ] `batch` + resume  
- [ ] Cursor + Claude skill installers  

Mode B constraints (`captureId` single-use, MCP OAuth, Full seat for non-draft files): [07-architecture-and-api-contracts.md](07-architecture-and-api-contracts.md).

NFR: Node ≥ 18 for CLI — [07](07-architecture-and-api-contracts.md).

---

## Onboarding

### Path 1 — Coding agent (skill / CLI side)

User opens Cursor / Claude on their app repo. The **pasteable prompt text** is owned by [05-marketing-docs-site.md](05-marketing-docs-site.md). Skills teach agents when to use CLI vs npm wiring.

**Pattern 5 — Agent** (master §11.3): Skill instructs: start dev server → open URL with kit or CLI → clipboard or poll MCP.

### Path 4 — Batch / CI

1. `npx @canvaskit/capture auth` (MCP once)  
2. Provide `fileKey` + route list or sitemap  
3. Frames land in shared Figma file; history JSON artifact uploaded  

Sitemap / routes ingestion called out in Phase 3. Manifest file format beyond “routes.json” / sitemap: **OPEN — not yet specified**.

---

## Integration patterns (CLI-relevant)

- **Pattern 3 — External / CSP site:** Extension or **Playwright CLI**: strip/bypass CSP → inject → capture.  
- **Pattern 4 — Authenticated:** CLI session cookies / storageState (see web-to-figma headless patterns — prior art reference in master).  

Exact cookie/storageState CLI API: **OPEN — not yet specified**.

---

## Phased scope

| Phase | In scope for CLI / skills | Definition of done |
|-------|---------------------------|--------------------|
| **Phase 3 — Agents & batch** | CLI `open` / `file` / `batch`; Cursor + Claude skills; MCP auth helper docs; sitemap / routes ingestion | User can auth once, capture a URL to clipboard or a Figma file, batch multiple routes with unique captureIds and resume, and install Cursor/Claude skills that drive the CLI |
| **Phase 3 + vault (NEW)** | Optional Kit `journey.*` tools ([11](11-journey-clipboard-vault.md)) | Agents can drive vault list/add/place **without** claiming Figma MCP imports clipboard blobs; Mode B unchanged |

CLI is **P1** in functional priority (master §9.4), scheduled in **Phase 3** (master §13).

---

## Open questions

- Auth flow details for `capture auth` (OAuth app vs reuse client tokens): **OPEN — not yet specified**.  
- Batch resume artifact format and concurrency limits: **OPEN — not yet specified**.  
- Whether CLI lives in same npm package as UI or `@canvaskit/capture` vs separate bin package: tied to publish-scope decision — [10-roadmap-and-open-decisions.md](10-roadmap-and-open-decisions.md) §17 #3.  
- Skill file locations (user vs project): **defaults:** `--project` → `.cursor/skills` / `.claude/skills`; `--global` → `~/` equivalents.  
- Kit journey agent tools vs Mode B file path: do not invent Figma MCP vault-blob import — [11](11-journey-clipboard-vault.md).

**Phase 3 implementation note:** `@canvaskit/cli` ships `auth` (token file / env), `skill install`, `open`, `file`, `batch` (manifest / sitemap / routes + resume). Full Figma OAuth client registration remains deferred.