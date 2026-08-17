# Phase status board

Canonical phase bullets: [`figma-docs/10-roadmap-and-open-decisions.md`](../figma-docs/10-roadmap-and-open-decisions.md).  
Journey vault: [`figma-docs/11-journey-clipboard-vault.md`](../figma-docs/11-journey-clipboard-vault.md).  
**Living shipped/pending inventory:** [`inventory.md`](inventory.md) — update after every slice.

| Phase | Name | Status | Notes |
|-------|------|--------|-------|
| **−1** | Bootstrap (docs, agent OS, git, folder scaffold) | **complete** | Pushed to `origin/main` |
| **0** | Foundations (core + npm + marketing site) | **complete** | Temp name `@canvaskit/capture`; npm publish deferred |
| **0.5** | Journey Clipboard Vault MVP | **complete** | store/replay OK; one-shot multi-paste = backlog; HITL J8 pending |
| **1** | Framework DX | **complete** | vite-plugin, next, react; Alt+Shift+C; 5 stacks |
| **2** | Anywhere capture (extension) | **complete** | Picker + history + Add to Chrome CTA |
| **3** | Agents & batch (CLI + skills) | **complete** | CLI + deeplinks + publish-ready; OAuth app HITL |
| **4** | Fidelity & power | **complete** | Compose + Storybook + B fallback + walk; DnD/cloud deferred |
| **5** | Launch readiness | **complete** | Wispr-IA landing + Figma theme; privacy stub; Webpack/Astro; Mac companion scaffold |
| **6** | Trust, discoverability & capture UX | **complete** | PII scrub; /docs + SEO; landing declutter; FAB previews + icons |

## Orchestration intensity

- Phase **−1** / docs: light mode — see [`workflow-orchestration.md`](../workflow-orchestration.md).
- Phase **0+**: full mode — tests, verification, Chrome DevTools MCP for UI.
