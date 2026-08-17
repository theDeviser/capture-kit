# 00 — Vision and scope

**Source:** [FIGMA_CAPTURE_WRAPPER_PRD.md](../FIGMA_CAPTURE_WRAPPER_PRD.md) §§1–3, §7, §13 (out of scope), §19  
**Product (working):** Canvas Capture Kit  
**Codename / package (proposed):** `@canvaskit/capture` (npm) · Chrome extension “Canvas Capture”  
**Master PRD version:** 2.0 · **Last updated:** 2026-07-28

## Scope

This document owns the product vision: what Canvas Capture Kit is, the problem it solves, what the product family is and is not, who it is for (personas / jobs-to-be-done), v1 explicit non-goals, and the glossary. It does **not** own capture modes, API contracts, surface-specific requirements, competitive matrices, legal/naming detail, phase timelines, or Journey Clipboard Vault detail — those live in [01-core-capture-engine.md](01-core-capture-engine.md), [07-architecture-and-api-contracts.md](07-architecture-and-api-contracts.md), [02](02-npm-kit.md)–[05](05-marketing-docs-site.md), [08-competitive-landscape.md](08-competitive-landscape.md), [09-legal-trust-responsible-use.md](09-legal-trust-responsible-use.md), [10-roadmap-and-open-decisions.md](10-roadmap-and-open-decisions.md), and [11-journey-clipboard-vault.md](11-journey-clipboard-vault.md).

## Depends on

- None (entry document). Master source remains [../FIGMA_CAPTURE_WRAPPER_PRD.md](../FIGMA_CAPTURE_WRAPPER_PRD.md).

---

## Executive summary

**Canvas Capture Kit** is a **public, open-source orchestration product** that helps anyone move a **live rendered web UI** into **editable Figma layers** — from a local React/Next/Vite app, a staging URL, or any website they have permission to capture.

It does **not** invent DOM → Figma conversion. It wraps and unifies existing conversion paths:

| Engine | Owner | Used for |
|--------|--------|----------|
| Figma Code to Canvas (`capture.js` + MCP `generate_figma_design`) | Figma | Official clipboard + file submit |
| Optional third-party / own serializers (future) | Community / Kit | Fallback when Figma script is CSP-blocked |

**Product thesis:** One kit, three surfaces, every frontend stack —

1. **In-app npm package** — floating capture UI in any local (or opted-in) web app  
2. **Browser extension** — capture any open tab without editing site source  
3. **CLI + AI agent skills** — batch routes, CI, Cursor/Claude (“capture this page”)

Plus a **marketing / docs site** that demos the loop and gives one-click agent prompts.

---

## Problem statement

Design and engineering teams need editable Figma from **real UI**, not screenshots.

Today the market is fragmented:

| Need | Typical today | Pain |
|------|---------------|------|
| Capture localhost React/Next | Import a floating button package *or* ask an AI agent | Works, but limited gates, weak multi-framework DX |
| Capture staging / auth / any site | Chrome extension | Install friction; quality varies; some require Figma plugins |
| Capture whole product (many routes) | Manual clicks or CLI | MCP auth hard; agent vs human workflows split |
| Remember what was captured | None | No source URL, viewport, timestamp, or route history |
| Capture a multi-step **journey** (signup, checkout, …) without losing prior frames | Paste into Figma after every capture, or burn MCP Mode B per screen | System clipboard overwrite mid-flow; MCP / seat limits — see **NEW** [11-journey-clipboard-vault.md](11-journey-clipboard-vault.md) |

**We solve fragmentation** with one product family, shared capture core, and onboarding for humans *and* coding agents.

---

## What we are / are not

### We are

- An **orchestration layer**: inject/load capture, choose mode, UI chrome, history, batch, plugins, agent docs  
- **Framework-agnostic**: anything that renders in a browser (React, Next.js, Vue, Svelte, Angular, Astro, plain HTML, Web Components)  
- **Public OSS** (MIT) with optional paid add-ons later (not required for MVP)  
- Clear about attribution: conversion via **Figma Code to Canvas** (or documented alternative engines)

### We are not

- A replacement for Figma’s conversion engine  
- A scraper for sites users don’t own / lack permission to capture  
- Locked to static HTML prototypes or one demo repo  
- A Figma plugin (clipboard paste / MCP file import is enough for MVP)

---

## Target users & jobs-to-be-done

| Persona | Job | Primary surface |
|---------|-----|-----------------|
| Frontend engineer | Ship UI → designer review without screenshot | npm `/auto` + Vite plugin |
| Product designer | Capture staging / prod states into Figma | Extension |
| Design systems | Capture component states from Storybook | npm on Storybook + element picker |
| AI agent (Cursor/Claude) | “Capture dashboard to Figma” | Skill + CLI / MCP |
| Founder / indie | Demo marketing site → try → install | Docs site |
| Designer / PM reviewing a **flow** | Collect many editable frames, then place a curated journey without MCP-per-screen | Journey Manager + Mode A vault — **NEW** [11](11-journey-clipboard-vault.md) |

Surface detail: [02-npm-kit.md](02-npm-kit.md), [03-browser-extension.md](03-browser-extension.md), [04-cli-and-agent-skills.md](04-cli-and-agent-skills.md), [05-marketing-docs-site.md](05-marketing-docs-site.md).

---

## Explicitly out of scope (v1)

From master PRD §13:

- Replacing Figma as conversion vendor  
- Scraping third-party sites as a service  
- Guaranteeing pixel-perfect parity with every CSS feature  
- Mobile native apps (non-web)  

---

## Glossary

| Term | Definition |
|------|------------|
| **Code to Canvas** | Figma feature: live UI → editable layers |
| **Orchestration** | Inject, mode select, UI, history, batch, plugins — not conversion |
| **Strategy A / B** | Figma-hosted script vs local DOM→clipboard serializer |
| **Allowlist** | Hosts where npm kit may run |
| **Provenance / history** | Recorded metadata of what was captured |
| **MCP** | Model Context Protocol; agents call Figma tools |
| **Journey / Vault** | **NEW** — ordered multi-step Mode A payload store + review/place UX; see [11-journey-clipboard-vault.md](11-journey-clipboard-vault.md) |

---

## Phased scope

This vision doc does not ship code. Phases that *realize* the thesis are indexed in [10-roadmap-and-open-decisions.md](10-roadmap-and-open-decisions.md).

| Phase | Relevance to vision | Definition of done (doc-level) |
|-------|---------------------|--------------------------------|
| Phase 0–3 | Surfaces named in the product thesis exist as scoped docs and ship per roadmap | Thesis surfaces (npm, extension, CLI+skills, marketing) each have an owning doc and phase DoD elsewhere |
| Phase 0.5 (proposed, NEW) | Journey Clipboard Vault — multi-screen Mode A memory without MCP-per-frame | Owns doc [11](11-journey-clipboard-vault.md); indexed in [10](10-roadmap-and-open-decisions.md) |
| Phase 4 / future | Optional serializers and power features remain secondary to orchestration thesis | Not treated as replacing Figma conversion (see out of scope); guided auto-walk multi-step remains stretch vs vault MVP in [11](11-journey-clipboard-vault.md) |

---

## Open questions

- Whether a future “AI redesign-generation layer” is part of the product family at all — **OPEN — not yet specified** in the master PRD (see [06-ai-redesign-layer.md](06-ai-redesign-layer.md); do not treat as committed MVP scope).
- Final public brand name and package scope — see [09-legal-trust-responsible-use.md](09-legal-trust-responsible-use.md) and [10-roadmap-and-open-decisions.md](10-roadmap-and-open-decisions.md) (master §16–§17).
- Whether Journey Clipboard Vault is accepted as Phase 0.5 product scope — **NEW**; see [11-journey-clipboard-vault.md](11-journey-clipboard-vault.md) and [10](10-roadmap-and-open-decisions.md).
