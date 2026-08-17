# 08 — Competitive landscape

**Last verified:** 2026-07-28 (from master PRD “Last updated”)

> Re-check this document before each phase kickoff. The competitive set (npm buttons, CLIs, Chrome extensions, commercial importers) has already changed since earlier drafts of the capture-wrapper PRD and will keep moving.

**Source:** [FIGMA_CAPTURE_WRAPPER_PRD.md](../FIGMA_CAPTURE_WRAPPER_PRD.md) §§4.1–4.2, 18

## Scope

This document owns the **researched competitive matrix**, positioning vs the closest peer (`figma-capture-button`), and the research link appendix. It does **not** own product requirements (those are normative in [01](01-core-capture-engine.md)–[05](05-marketing-docs-site.md) and [07](07-architecture-and-api-contracts.md)); beat-on rows here are competitive observations that the master PRD already turned into requirements elsewhere.

## Depends on

- [00-vision-and-scope.md](00-vision-and-scope.md) — what we are / are not  

---

## Matrix

| Product | Surface | Conversion | Scope | Strengths | Gaps |
|---------|---------|------------|-------|-----------|------|
| [figma-capture-button](https://github.com/Anna-Arteeva/figma-capture-button) + [lets-vibe.com/figma-capture](https://lets-vibe.com/figma-capture) | npm (`import '/auto'`) | Figma `capture.js` | **localhost / 127.0.0.1 only** (unless `force`) | 1-line install; draggable button; element picker; inert in prod; marketing site + agent prompt | No LAN/`.local`/staging by default; no Vite/Next plugin; no extension; no MCP file mode; no history; Ctrl+C steals copy |
| [figma-capture](https://github.com/nhdms/figma-capture) CLI | npm CLI | Figma MCP + Playwright | Any URL (CSP stripped) | Batch, sitemap, Next `export-pages`, Claude skill, CI-friendly | Needs MCP OAuth + `fileKey`; not an in-app button; clipboard UX secondary |
| [web-to-figma](https://github.com/joesteinkamp/web-to-figma) (Steinkamp) | Local server + Playwright | Figma MCP | Any URL | Agent-driven browse + capture; headless/auth session APIs | Claude-centric; not a drop-in npm UI |
| [H2D Capture](https://chromewebstore.google.com/detail/h2d-capture/cdnkhcphkjllegdamanngnhcgfnledcl) ([source](https://github.com/cranch42/h2d-capture)) | Chrome/Firefox extension | **Own** DOM→clipboard serializer | Any webpage | No Figma script dependency; CORS image bridge; React Fiber annotations; full-page scroll | Extension-only; not npm for apps; separate fidelity model |
| [html.to.design](https://html.to.design/home/) | Extension + Figma plugin + SaaS | Proprietary | Any site / URL / AI tools | Mature commercial UX; .h2d files; AI tool capture | Paid/plugin friction; closed |
| [@figit/dom-to-figma](https://github.com/figitdesign/web-to-figma) / [@magicpatterns/html-to-figma](https://www.npmjs.com/package/@magicpatterns/html-to-figma) | Libraries | Own clipboard kiwi payload | In-page API | Embeddable converters | No full product UX / batch / agents |
| Figma MCP agents ([docs](https://developers.figma.com/docs/figma-mcp-server/code-to-canvas/)) | Cursor, Claude, VS Code, … | Official | Local + Playwright for live sites | First-party; file or clipboard | Needs MCP client; inconsistent agent behavior |

---

## Positioning vs closest peer (`figma-capture-button`)

**Match:** In-app floating UI, Figma `capture.js`, clipboard paste, localhost-safe default, marketing site with agent prompt.

**Beat on:**

| Gap in competitor | Our requirement |
|-------------------|-----------------|
| Hostname gate too narrow | Allow `localhost`, `127.0.0.1`, `*.local`, private LAN ranges, configurable allowlist, `force` / env flag |
| Manual import only | Vite / Next / Webpack / Astro plugins + `import '@canvaskit/capture/auto'` |
| No capture of “any website” | Sibling **Chrome extension** sharing core UX |
| No MCP file destination | Optional **Send to Figma file** via MCP / CLI |
| No provenance | **Capture history**: URL, title, viewport, selector, timestamp, stack note |
| Hotkey fights copy | Configurable hotkey; default that doesn’t steal Ctrl/Cmd+C |
| SPA blindness | Re-bind on `pushState` / Next App Router navigations |
| Single surface | npm + extension + CLI + agent skill + docs site as one brand |
| No multi-step journey queue (NEW) | **Journey Clipboard Vault** — store Mode A payloads, review, paste-next without MCP-per-frame ([11](11-journey-clipboard-vault.md)) |
| MCP-only CLIs burn quota per frame (NEW) | Mode A vault path for free/low-quota users; Mode B remains optional |

Normative ownership of those requirements: [01](01-core-capture-engine.md), [02](02-npm-kit.md), [03](03-browser-extension.md), [04](04-cli-and-agent-skills.md), [05](05-marketing-docs-site.md), [07](07-architecture-and-api-contracts.md), [11](11-journey-clipboard-vault.md).

---

## Research links (appendix)

### Official

- [Figma Code to canvas](https://developers.figma.com/docs/figma-mcp-server/code-to-canvas/)  
- Capture script: `https://mcp.figma.com/mcp/html-to-design/capture.js`  

### npm / in-app

- [figma-capture-button](https://github.com/Anna-Arteeva/figma-capture-button) · demo [lets-vibe.com/figma-capture](https://lets-vibe.com/figma-capture)  
- [figma-capture CLI](https://github.com/nhdms/figma-capture) · [npm](https://www.npmjs.com/package/figma-capture)  
- [@magicpatterns/html-to-figma](https://www.npmjs.com/package/@magicpatterns/html-to-figma)  
- [@figit/dom-to-figma](https://github.com/figitdesign/web-to-figma)  

### Extensions

- [H2D Capture (Chrome Web Store)](https://chromewebstore.google.com/detail/h2d-capture/cdnkhcphkjllegdamanngnhcgfnledcl) · [source](https://github.com/cranch42/h2d-capture)  
- [html.to.design](https://html.to.design/home/) · [extension docs](https://html.to.design/docs/extension-tab/)  

### Agent orchestration

- [joesteinkamp/web-to-figma](https://github.com/joesteinkamp/web-to-figma)  

---

## Phased scope

| Phase | Competitive relevance | Definition of done |
|-------|----------------------|--------------------|
| Before each phase kickoff | Re-verify matrix vs live npm/Chrome/Figma docs | “Last verified” date updated; net-new competitors noted |
| Phase 0–1 | Differentiation vs `figma-capture-button` (allowlist, plugins, history, hotkey) | Matches §14 differentiation proof — see [10](10-roadmap-and-open-decisions.md) |
| Phase 2–3 | Differentiation vs extensions / CLIs | Extension + CLI present as one brand per beat-on table |

---

## Open questions

- Cadence/owner for competitive re-checks: **OPEN — not yet specified**.  
- Whether commercial html.to.design pricing tiers need ongoing tracking: **OPEN — not yet specified**.
