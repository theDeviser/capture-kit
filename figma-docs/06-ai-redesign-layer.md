# 06 — AI redesign layer

> **STATUS: Future phase, not committed MVP scope. Requires separate validation before implementation begins.**

**Source:** Master PRD does **not** define an “AI redesign-generation layer.” Adjacent stretch only: [FIGMA_CAPTURE_WRAPPER_PRD.md](../FIGMA_CAPTURE_WRAPPER_PRD.md) §§9.6, 13 Phase 4. User framing for this split named a possible future layer; that framing is **not** committed product scope.

## Scope

This document is a **placeholder** for a possible future layer that would go beyond capture orchestration (e.g. generating redesigns from captured UI). It explicitly does **not** add requirements to MVP, Phase 0–3, or other surface docs. It must **not** be cited by [01](01-core-capture-engine.md)–[05](05-marketing-docs-site.md) as if committed. Capture, clipboard, MCP file import, npm, extension, CLI, and marketing remain fully specified without this file.

## Depends on

- [00-vision-and-scope.md](00-vision-and-scope.md) — orchestration thesis; “we are not” a replacement for Figma conversion  
- [10-roadmap-and-open-decisions.md](10-roadmap-and-open-decisions.md) — Phase 4 stretch index  

---

## What the master PRD actually says (adjacent only)

These Phase 4 / §9.6 stretch items exist in the source PRD and are **related but not equivalent** to an AI redesign-generation product:

- [ ] Design-token / variable binding hints post-paste  
- [ ] Team cloud history (SaaS)  
- [ ] Figma plugin companion (only if clipboard/MCP insufficient)  

Figma’s own Code to Canvas loop (capture → review on canvas → agent implements from a Figma link) is described in external Figma docs linked from the master PRD; that is **Figma/MCP behavior**, not a Kit “AI redesign layer.”

---

## AI redesign-generation layer

**OPEN — not yet specified.**

The master PRD does not define:

- Problem statement or JTBD for “AI redesign”  
- Inputs/outputs (e.g. capture → generated variants)  
- Models, prompts, or evaluation  
- Which surface would host it (site, Figma plugin, CLI)  
- Pricing, privacy, or data retention  

Do not implement or imply this layer in other docs until a validated addendum exists.

---

## Phased scope

| Phase | Relevance | Definition of done |
|-------|-----------|--------------------|
| Phase 0–3 | **Out of scope** | No AI redesign work tracked here |
| Phase 4 (stretch in master) | Only the adjacent checklist items above, if prioritized | Those items shipped under their owning surfaces — **not** an AI redesign product |
| Post–Phase 4 | Possible redesign layer | **OPEN — not yet specified**; requires separate validation before implementation begins |

---

## Open questions

- Is an AI redesign-generation layer in scope for Canvas Capture Kit at all? **OPEN — not yet specified.**  
- If pursued, does it conflict with “we are not a replacement for Figma’s conversion engine”? **OPEN — not yet specified.**  
- Relationship to design-token / variable binding hints (§9.6): same initiative or separate? **OPEN — not yet specified.**
