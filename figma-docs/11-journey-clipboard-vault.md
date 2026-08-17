# 11 — Journey Clipboard Vault

> **STATUS: Proposed additive scope.** Not defined in [FIGMA_CAPTURE_WRAPPER_PRD.md](../FIGMA_CAPTURE_WRAPPER_PRD.md) as of the split docs (00–10). Treat all product requirements below as **NEW** until accepted into the roadmap ([10-roadmap-and-open-decisions.md](10-roadmap-and-open-decisions.md)).

**Source:** Discovery brief — Journey Clipboard Vault (scope change); related existing JTBD: master §9.6 / Phase 4 “multi-step flow capture” in [01-core-capture-engine.md](01-core-capture-engine.md) and [10-roadmap-and-open-decisions.md](10-roadmap-and-open-decisions.md)  
**Product:** Canvas Capture Kit  
**Working name:** Journey Clipboard Vault · Capture Journey Manager

## Scope

This document owns the **Journey Clipboard Vault**: multi-payload memory for Mode A captures, journey model (ordered steps), Journey Manager review UX, place-into-Figma via paste / paste-all, local retention / PII constraints, and (stretch) Kit-owned agent tools that drive the vault.

It does **not** own:

- Single-capture Strategy A/B load behavior ([01-core-capture-engine.md](01-core-capture-engine.md))
- Mode B MCP file submit / poll contract ([07-architecture-and-api-contracts.md](07-architecture-and-api-contracts.md))
- npm package entries, extension MV3 shell, or marketing IA beyond journey CTAs ([02](02-npm-kit.md)–[05](05-marketing-docs-site.md))
- AI redesign ([06-ai-redesign-layer.md](06-ai-redesign-layer.md)) — **not** MVP
- Invented Figma MCP APIs that ingest stored clipboard blobs — **out of scope forever for this feature**

## Depends on

- [00-vision-and-scope.md](00-vision-and-scope.md) — orchestration thesis; we do not own conversion  
- [01-core-capture-engine.md](01-core-capture-engine.md) — Strategy A capture; never vendor `capture.js`  
- [07-architecture-and-api-contracts.md](07-architecture-and-api-contracts.md) — Mode A/B/C; history schema to extend  
- [09-legal-trust-responsible-use.md](09-legal-trust-responsible-use.md) — permission to capture; local-first privacy  
- [10-roadmap-and-open-decisions.md](10-roadmap-and-open-decisions.md) — phase placement (proposed Phase 0.5)

Surfaces that **feed** or **surface** the vault: [02-npm-kit.md](02-npm-kit.md), [03-browser-extension.md](03-browser-extension.md), [04-cli-and-agent-skills.md](04-cli-and-agent-skills.md).

---

## Problem (NEW)

Mode A writes the **system clipboard** on every successful capture. A product journey (signup, checkout, settings, onboarding) is many screens/states. Users can capture one frame at a time into Figma, but mid-journey they lose prior clipboard payloads unless they paste immediately after each capture. That breaks flow.

Mode B (MCP file capture) can land frames in a Figma file automatically but hits **MCP / seat limits** (painful on free; better but not infinite on enterprise). Teams need a path that keeps **editable** Figma layers for a **whole journey** without burning MCP on every screen.

---

## What we are / are not (NEW)

### We are

- A **purpose-built Capture Journey Manager** that stores Figma’s **original clipboard payloads** (the proprietary paste blob Strategy A / `capture.js` produces) plus capture metadata  
- An **extension of Mode A** (multi-payload memory), not a replacement for Mode B  
- Local-first storage with explicit retention / clear controls  
- Paste-centric **place into Figma**: replay payloads onto the system clipboard for paste into a focused Figma file  

### We are not

- A generic OS clipboard manager (Paste / Maccy–style) — those often flatten MIME types and destroy Figma editability  
- A promise of **drag-and-drop vault items onto the Figma canvas** as native editable frames (OS DnD ≠ Code to Canvas; true drop-to-canvas likely needs a **Figma plugin + our format** — stretch)  
- A Figma MCP feature that **imports** vault blobs into a file  
- Ownership of DOM → Figma conversion; we still never vendor `capture.js`  
- [06-ai-redesign-layer.md](06-ai-redesign-layer.md)

---

## Relationship to existing modes (NEW)

| Existing | Relationship |
|----------|----------------|
| **Mode A** | Vault is an **extension of Mode A** (multi-payload memory + delayed paste) |
| **Mode B** | Remains alternate for users with MCP quota / CI auto-file import |
| **Mode C** | Today = metadata only → vault **extends** history with **payload refs**, **or** becomes **Mode D “Journey”** — **OPEN — not yet specified** |
| Phase 4 “multi-step flow capture” | Closely related JTBD; this doc is the concrete productization (manual capture-to-journey first; guided auto-walk remains stretch) |

---

## Job story & positioning (NEW)

**Job story:** When I’m reviewing a multi-step product flow, I want to collect many editable Figma frames without interrupting the flow or burning MCP, so I can paste a curated journey into our design file.

**Positioning shift:** From “capture this screen” → “capture and curate a product journey, then place it in Figma.”

**Differentiation:** Stronger vs `figma-capture-button` (no journey queue) and vs MCP-only CLIs (quota). Clipboard-first journey vault is a flagship differentiator — see also [08-competitive-landscape.md](08-competitive-landscape.md).

**Primary CTA language:** “Capture to journey” / “Place journey” — not “clipboard manager” in the consumer sense.

---

## User journey (NEW)

1. Start journey (“New journey: Checkout”)  
2. Use the app normally; after each important state → **Capture to journey** (entire screen or component)  
3. Optional: continue without opening Figma  
4. Open **Journey Manager** → review, rename, reorder, deselect / drop steps  
5. **Place in Figma** → guided **paste-next** or sequential **paste-all** into a focused target file  
6. Power users / agents: same via Kit tools; Mode B only when they want auto-file and have quota  

---

## Functional requirements (NEW)

### P0 — Thin MVP (after Phase 0 single-capture works)

- [ ] On successful Mode A / Strategy A capture, **intercept and store** the original Figma clipboard payload (not a screenshot substitute for editability)  
- [ ] Associate each payload with metadata: step order, label, URL, title, selector, viewport, timestamp, entire-screen vs component  
- [ ] **Journey** entity: name, ordered steps, soft cap (draft ~20 — **OPEN**)  
- [ ] Capture CTAs: **Add to journey** vs **Copy once** (surfaces: npm / extension at minimum)  
- [ ] **Journey Manager** UI: list / storyboard; rename; reorder; select subset; drop steps  
- [ ] **Place:** **Paste next** — write selected payload to system clipboard; user pastes into focused Figma (`⌘V` / `Ctrl+V`)  
- [ ] Optional in MVP: **Paste all** = sequential paste-next with clear guided prompts (not unattended OS automation required for P0)  
- [ ] Local-first vault storage; user can clear journey / vault  
- [ ] Kit UI marked `data-h2d-ignore` so Journey Manager chrome is excluded from captures ([01](01-core-capture-engine.md))  
- [ ] Empty / error states: vault full / soft cap; paste failed / format churn; Figma not focused — copy **OPEN — not yet specified**

### P1 — Surface wiring

- [ ] npm kit entry points into active journey ([02-npm-kit.md](02-npm-kit.md))  
- [ ] Extension panel (or equivalent) as Journey Manager host candidate ([03-browser-extension.md](03-browser-extension.md))  
- [ ] Marketing / docs: journey narrative + honest paste UX ([05-marketing-docs-site.md](05-marketing-docs-site.md))  

### P2+ — Stretch (explicit non-MVP)

- [x] Compose N payloads into **one** clipboard document (experimental; HITL J-compose)  
- [ ] Figma plugin + custom format for **true canvas DnD** — deferred (paste-centric product rule)  
- [ ] Cloud sync / team vault — deferred (local-first)  
- [ ] Unattended paste-all via OS Accessibility (fragile)  
- [ ] Parallel **thumbnail / screenshot** pipeline for review UI (blob ≠ preview)  
- [ ] Kit-owned agent / MCP-style tools: `journey.capture`, `journey.list`, `journey.place_all` (drive **our** vault — **not** Figma MCP blob import)  
- [x] Guided multi-step auto-walk (`canvaskit walk`) — Phase 4  

---

## Feasibility constraints (must not over-promise) (NEW)

1. **Editable** iff we store and replay Figma’s **original clipboard payload**, not screenshots.  
2. **DnD onto Figma canvas** as native editable frames is **not** assumed from OS drag-and-drop; Code to Canvas is **paste-centric**. DnD inside *our* review UI (reorder/select) is fine.  
3. Generic clipboard managers are the wrong abstraction.  
4. Previews/thumbnails require a **parallel screenshot** (or skip thumbs in thin MVP).  
5. Vault holds sensitive page content (**PII**) — local-first, clear retention; careful if agents can read it.  
6. Avoids MCP for capture → store → paste; does **not** remove paste size limits, file performance limits, or need for an editable Figma file.  
7. **Never** claim Figma MCP ingests vault blobs.  
8. Format churn: if Figma changes clipboard MIME/shape, detect paste failure and prompt re-capture — recovery UX **OPEN — not yet specified**.

---

## Architecture notes (NEW)

| Concern | Direction | Status |
|---------|-----------|--------|
| Capture process | In-page / extension content: run Strategy A, capture payload into vault | Depends on [01](01-core-capture-engine.md) / [07](07-architecture-and-api-contracts.md) |
| Vault storage schema | Payload blob + metadata + journey membership | **OPEN — not yet specified** |
| Place process | Needs a host that can write clipboard and coach paste into Figma (extension background, side panel, or companion desk app) | **OPEN — panel vs companion** |
| Mode C vs Mode D | Extend Mode C with payload refs **or** introduce Mode D Journey | **OPEN — not yet specified** |
| Monorepo home | e.g. `packages/core` vault primitives + surface UIs — exact layout | **OPEN — not yet specified** |

**Never** vendor Figma’s `capture.js`; always load from `https://mcp.figma.com/mcp/html-to-design/capture.js` ([07](07-architecture-and-api-contracts.md)).

---

## Privacy & trust (NEW)

- Vault may contain PII from captured pages — document in [09-legal-trust-responsible-use.md](09-legal-trust-responsible-use.md) when accepted  
- **Phase 6:** Default-on local PII scrub before capture ([12-privacy-scrub-engine.md](12-privacy-scrub-engine.md)); journey steps may store optional `previewDataUrl` thumbnails (canvas snapshot, not kiwi decode)  
- Default: local-only; no telemetry of payloads  
- Clear journey / clear all; retention TTL **OPEN — not yet specified**  
- If agent tools can read vault: explicit user consent / redaction policy **OPEN — not yet specified**  
- Responsible use: capture only pages the user owns or may capture ([09](09-legal-trust-responsible-use.md))  

---

## Use cases → requirements (NEW)

| Use case | Must-have |
|----------|-----------|
| Design review of multi-step flows (signup, KYC, checkout, empty→filled) | Vault + order + paste-next/all + rename |
| Design systems: component variants as a curated set | Element picker → journey; select subset; place strip |
| PM / founder: demo journey for stakeholders | Named journey; review; place into one file |
| QA / bug reports: broken states as editable frames | Local vault; retention; editable ≠ screenshot |
| Agent-assisted: capture routes into a journey | Kit `journey.*` tools (P2); human or guided paste |
| Free-seat / low MCP quota users | Zero MCP on store→paste path |
| Storybook / localhost packs | npm “Add to journey”; named pack |

---

## Success metrics (draft, NEW)

| Metric | Intent |
|--------|--------|
| % sessions with ≥3 vault items | Journey used beyond single capture |
| Time from journey start → all selected frames in Figma | End-to-end place friction |
| MCP calls avoided vs Mode B baseline (qualitative / sampled) | Quota relief story |
| Paste-next / paste-all success rate | Reliability of place path |

Exact instrumentation (and tension with “no telemetry by default” in [07](07-architecture-and-api-contracts.md)): **OPEN — not yet specified**.

---

## Phased scope

| Phase | In scope for Journey Vault | Definition of done |
|-------|----------------------------|--------------------|
| **Phase 0 — Foundations** | Out of scope for vault MVP; single Mode A + Mode C metadata must work first | Per [10](10-roadmap-and-open-decisions.md) / [07](07-architecture-and-api-contracts.md) |
| **Phase 0.5 — Journey vertical slice (NEW)** | Vault store of Mode A payloads; Journey Manager review; paste-next; local clear; Add to journey vs Copy once on at least one surface (npm **or** extension) | User can capture ≥3 steps into a named journey without opening Figma between captures, review/reorder/deselect, and place via paste-next into a focused Figma file as editable layers |
| **Phase 1 — Framework DX** | Journey CTAs / hotkey affordances in npm plugins | Journey entry points available where `/auto` / plugins mount |
| **Phase 2 — Anywhere capture** | Extension as strong Journey Manager host | Capture any tab → vault; place from extension panel (or decided companion) |
| **Phase 3 — Agents & batch** | Optional Kit journey tools; Mode B remains separate | Agents can list/add/place via Kit tools without claiming Figma MCP blob import |
| **Phase 4 — Fidelity & power** | Guided auto-walk multi-step; plugin DnD; compose-one-clipboard; cloud — stretch only | **OPEN** per stretch list above |

Recommended sequencing: **do not** wait until Phase 4 for vault; ship thin MVP as **Phase 0.5** after Phase 0 single-capture DoD. See [10-roadmap-and-open-decisions.md](10-roadmap-and-open-decisions.md).

---

## Open questions

- Journey Manager host for MVP: in-browser / extension **panel only** vs **companion** desk app (Electron/Tauri)? **OPEN — not yet specified**  
- Place v1: **paste-next only** vs sequential **paste-all** automation? **OPEN — not yet specified** (recommend paste-next for P0)  
- Mode C payload refs vs new **Mode D Journey**? **OPEN — not yet specified**  
- Soft cap value and overflow UX (~20 draft)? **OPEN — not yet specified**  
- Vault storage schema, encryption at rest, IndexedDB vs extension storage vs file? **OPEN — not yet specified**  
- Thumbnail pipeline in MVP vs title-only list? **OPEN — not yet specified**  
- Retention TTL and agent read policy? **OPEN — not yet specified**  
- Exact empty/error copy and event names for journey success/fail? **OPEN — not yet specified**  
