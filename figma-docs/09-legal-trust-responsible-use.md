# 09 — Legal, trust, and responsible use

**Source:** [FIGMA_CAPTURE_WRAPPER_PRD.md](../FIGMA_CAPTURE_WRAPPER_PRD.md) §§15–16; license/privacy echoes in §10 (NFR table owned by [07](07-architecture-and-api-contracts.md))

## Scope

This document owns **legal, trust, and responsible-use** constraints, plus **naming options** (trademark implications). It does **not** own the full NFR table ([07-architecture-and-api-contracts.md](07-architecture-and-api-contracts.md)), extension feature checklist ([03-browser-extension.md](03-browser-extension.md)), or marketing site IA ([05-marketing-docs-site.md](05-marketing-docs-site.md)) — those surfaces must comply with the rules here.

## Depends on

- [00-vision-and-scope.md](00-vision-and-scope.md) — “we are not” a Figma conversion replacement  
- [07-architecture-and-api-contracts.md](07-architecture-and-api-contracts.md) — license / privacy NFR lines  

---

## Legal, trust, responsible use

- Require users to capture only pages they own or may capture  
- Attribute **Figma Code to Canvas**; link [official docs](https://developers.figma.com/docs/figma-mcp-server/code-to-canvas/)  
- Do not claim ownership of Figma conversion  
- Extension: privacy policy; minimal permissions  
- CSP bypass (CLI/extension) is a local browser technique — document risk  
- Trademark: avoid implying official Figma affiliation in name/logo  
- **NEW — Journey vault:** Stored clipboard payloads may contain page content / PII — local-first, clear/retention controls, no payload telemetry by default; agent read policy **OPEN** — see [11-journey-clipboard-vault.md](11-journey-clipboard-vault.md)  
- **Phase 6 — Privacy scrub:** Default-on **local** heuristic scrub before Mode A capture ([12-privacy-scrub-engine.md](12-privacy-scrub-engine.md)). Not a compliance certification; users may disable for raw capture. No payload telemetry; no cloud scrubbing.

NFR cross-check ([07](07-architecture-and-api-contracts.md)): Proprietary license + attribute Figma Code to Canvas; no telemetry by default; no credentials in npm package; extension privacy policy; history local-first; journey vault local-first when [11](11-journey-clipboard-vault.md) ships.

Full privacy policy text and Web Store disclosure wording: **OPEN — not yet specified** (marketing `/privacy` stub + scrub disclosure shipped Phase 6).

---

## Naming options (decide before publish)

| Candidate | Pros | Cons |
|-----------|------|------|
| `@canvaskit/capture` | Clear, not “figma-*” collision | Needs brand site |
| `code-to-canvas` | Matches Figma vocabulary | May sound official |
| `h2d-kit` | Speaks to H2D users | Opaque to newcomers |

**Avoid:** `figma-capture` (taken by CLI), `figma-capture-button` (taken).

Brand name + domain decision also listed in master §17 #2 — [10-roadmap-and-open-decisions.md](10-roadmap-and-open-decisions.md) and [05-marketing-docs-site.md](05-marketing-docs-site.md).

---

## Phased scope

| Phase | Legal/trust relevance | Definition of done |
|-------|----------------------|--------------------|
| **Phase 0** | Proprietary license + Figma attribution; responsible-use notice on marketing site; name chosen that avoids taken `figma-capture*` and official-affiliation implication | Publishable under chosen name with attribution and responsible-use copy live |
| **Phase 2** | Extension privacy policy; minimal permissions documented | Web Store listing can ship with privacy policy and documented permission rationale |
| **Phase 3** | Document CSP-bypass risk for CLI | CLI docs include responsible-use / CSP bypass warning |

---

## Open questions

- Final brand name + domain? (master §17 #2)  
- Whether `code-to-canvas` is too close to Figma vocabulary for trademark comfort: **OPEN — not yet specified** (risk flagged via “May sound official”).  
- Counsel review before public launch: **OPEN — not yet specified**.
