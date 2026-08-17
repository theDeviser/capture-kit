# 07 — Architecture and API contracts

**Source:** [FIGMA_CAPTURE_WRAPPER_PRD.md](../FIGMA_CAPTURE_WRAPPER_PRD.md) §§4.3 (never-vendor rule), 6, 10, 11, 18 (hash notes)

## Scope

This document is the **shared reference** for capture modes (A/B/C), history JSON schema, Figma Strategy A hash/API contract, proposed monorepo layout, global integration patterns, and non-functional requirements. Surface docs should link here rather than restate contracts. It does **not** own surface-specific checklists ([02](02-npm-kit.md)–[05](05-marketing-docs-site.md)), competitive analysis ([08](08-competitive-landscape.md)), legal prose ([09](09-legal-trust-responsible-use.md)), or Journey Clipboard Vault product requirements ([11](11-journey-clipboard-vault.md)).

## Depends on

- [00-vision-and-scope.md](00-vision-and-scope.md)  
- [01-core-capture-engine.md](01-core-capture-engine.md) — Strategy A/B product rules  

---

## Capture modes

### Mode A — Clipboard (default for humans)

1. Load / inject capture runtime  
2. User picks **Entire screen** or **Select element**  
3. Payload on system clipboard  
4. User pastes (`⌘V` / `Ctrl+V`) into any Figma file  

**Requires:** Figma desktop or web for paste. **No** MCP OAuth for paste path when using Figma `capture.js` clipboard flow.

**NEW — Mode A journey extension:** Multi-payload memory (store original clipboard payloads, review, paste-next / paste-all later) is owned by [11-journey-clipboard-vault.md](11-journey-clipboard-vault.md). Single-slot Mode A above remains the Phase 0 default.

### Mode B — Send to Figma file (agents / power users)

1. Obtain `captureId` via MCP `generate_figma_design({ fileKey })`  
2. Hash or API includes `figmaendpoint`  
3. Auto-submit serialized DOM  
4. Poll until `status: completed` → open Figma URL  

**Requires:** Figma MCP OAuth, Full seat for non-draft files ([Figma docs](https://developers.figma.com/docs/figma-mcp-server/code-to-canvas/)).  
**Constraint:** `captureId` is **single-use**; never reuse.

### Mode C — History / source recording (differentiator)

Every successful capture appends a local record:

```json
{
  "id": "uuid",
  "capturedAt": "ISO-8601",
  "pageUrl": "https://…",
  "pageTitle": "…",
  "selector": "*" | "css",
  "viewport": { "w": 1440, "h": 900, "dpr": 2 },
  "mode": "clipboard" | "file",
  "figmaUrl": "optional",
  "note": "optional user label",
  "frameworkHint": "next|vite|unknown"
}
```

Storage: `localStorage` / IndexedDB (npm + extension); `~/.canvaskit/history.json` (CLI).  
UI: “History” panel — re-open URL, copy provenance markdown for design tickets.

History panel UX wireframes and IndexedDB vs localStorage choice rules: **OPEN — not yet specified**.

**NEW — payload refs / Mode D:** Journey vault may extend Mode C records with references to stored clipboard payloads, **or** introduce a separate Mode D “Journey” — **OPEN — not yet specified**; product ownership in [11-journey-clipboard-vault.md](11-journey-clipboard-vault.md). Do **not** invent Figma MCP APIs that ingest vault blobs; Mode B remains the file-submit path.

---

## Hash / API contract (Figma Strategy A)

Documented publicly by Figma MCP / runtime observation:

| Parameter | Role |
|-----------|------|
| `figmacapture` | Session id (any string clipboard; MCP UUID for file) |
| `figmaendpoint` | If set → file submit mode |
| `figmadelay` | Ms wait before auto-capture |
| `figmaselector` | CSS subset; `*` ≈ picker UX |
| `window.figma.captureForDesign({ captureId, endpoint?, selector? })` | Programmatic API |

**Never** vendor Figma’s `capture.js`; always load from `https://mcp.figma.com/mcp/html-to-design/capture.js`.

### Hash examples (appendix)

Clipboard: `#figmacapture=<id>&figmadelay=2500`  

File: `#figmacapture=<uuid>&figmaendpoint=<urlencoded submit>&figmadelay=2500`  

---

## Package layout (proposed monorepo)

```
packages/
  core/           # loadScript, allowlist, history, picker primitives
  react/          # thin hooks
  vite-plugin/
  next/
  cli/
  extension/      # or apps/extension
apps/
  web/            # marketing + docs
skills/
  cursor/
  claude/
```

Whether extension lives under `packages/extension` vs `apps/extension`: left as in source (“or”). Final publish unit: see open decisions in [10](10-roadmap-and-open-decisions.md).

---

## Integration patterns (global)

**Pattern 1 — Bundled app (Vite/React/Next)**  
Dev plugin or `/auto` import → button on allowlisted host.

**Pattern 2 — Plain HTML**  
ESM import from CDN; no build step.

**Pattern 3 — External / CSP site**  
Extension or Playwright CLI: strip/bypass CSP → inject → capture.

**Pattern 4 — Authenticated**  
User logs in normally (extension tab) **or** CLI session cookies / storageState (see web-to-figma headless patterns).

**Pattern 5 — Agent**  
Skill instructs: start dev server → open URL with kit or CLI → clipboard or poll MCP.

---

## Non-functional requirements

| Area | Requirement |
|------|-------------|
| Bundle size (npm UI) | &lt; 15 KB gzipped target |
| Performance | Does not block app TTI; load `capture.js` on first open |
| Security | No telemetry by default; no credentials stored in npm package |
| Privacy | Extension privacy policy; history local-first; **NEW** journey vault payloads local-first (may contain PII) — [11](11-journey-clipboard-vault.md), [09](09-legal-trust-responsible-use.md) |
| License | Proprietary; attribute Figma Code to Canvas |
| Compatibility | Modern Chromium; Node ≥ 18 for CLI |
| Accessibility | Keyboard: open menu, pick mode, Esc cancel; focus trap in picker |

Legal attribution and trademark constraints: [09-legal-trust-responsible-use.md](09-legal-trust-responsible-use.md).

---

## Phased scope

| Phase | Architecture relevance | Definition of done |
|-------|------------------------|--------------------|
| **Phase 0** | Modes A + C; Strategy A contract; monorepo `core` + npm + `apps/web` skeleton as proposed | Clipboard mode and local history records match schema above; `capture.js` loaded from Figma URL only |
| **Phase 0.5 (NEW)** | Mode A journey vault contracts — see [11](11-journey-clipboard-vault.md) | Payload store + journey membership contract documented; no Figma MCP blob-ingest API |
| **Phase 2** | Shared history schema across npm + extension | Same Mode C fields usable in both storages named above |
| **Phase 3** | Mode B via CLI; `~/.canvaskit/history.json` | File mode poll-to-completed works with single-use captureIds |
| **Phase 4** | Strategy B as alternate engine (contract TBD) | **OPEN — not yet specified** beyond “serializer fallback or partner with open libs” |

---

## Open questions

- Polling interval / max attempts for Mode B: **OPEN — not yet specified**.  
- Provenance markdown template for design tickets: **OPEN — not yet specified**.  
- Telemetry “opt-in” for docs quiz metric vs “no telemetry by default”: **OPEN — not yet specified** (tension noted between §10 and §14).  
- Monorepo vs single package first: [10-roadmap-and-open-decisions.md](10-roadmap-and-open-decisions.md) §17 #3.  
- Mode C payload refs vs Mode D Journey for vault: **OPEN — not yet specified** ([11](11-journey-clipboard-vault.md)).  
- Vault storage schema: **OPEN — not yet specified** ([11](11-journey-clipboard-vault.md)).
