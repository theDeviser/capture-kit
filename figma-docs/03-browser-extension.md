# 03 — Browser extension

**Source:** [FIGMA_CAPTURE_WRAPPER_PRD.md](../FIGMA_CAPTURE_WRAPPER_PRD.md) §§5.3, 9.3, §13 Phase 2, §4.3 (Strategy B for extension), §8.3, §11.3 Patterns 3–4

## Scope

This document owns the **Chrome (Chromium) extension** surface: capture any open tab without npm, toolbar/context-menu UX, permissions, Strategy A inject with Strategy B fallback when CSP blocks, and extension history. It does **not** own the npm kit ([02-npm-kit.md](02-npm-kit.md)), CLI ([04-cli-and-agent-skills.md](04-cli-and-agent-skills.md)), shared core implementation details beyond what the extension consumes ([01-core-capture-engine.md](01-core-capture-engine.md)), or Web Store legal copy beyond what’s listed here (see [09-legal-trust-responsible-use.md](09-legal-trust-responsible-use.md)).

## Depends on

- [00-vision-and-scope.md](00-vision-and-scope.md)  
- [01-core-capture-engine.md](01-core-capture-engine.md)  
- [07-architecture-and-api-contracts.md](07-architecture-and-api-contracts.md)  
- [09-legal-trust-responsible-use.md](09-legal-trust-responsible-use.md) — privacy policy / permissions  

---

## Goal

Capture **any open tab** (localhost, staging, production, authenticated) without npm.

- Context menu + toolbar: Entire screen / Select element / Copy URL provenance  
- Inject Strategy A when possible; Strategy B fallback when CSP blocks  
- Permissions: `activeTab`, `scripting`, `clipboardWrite`; host permissions only as needed for CORS image proxy  
- Privacy policy required for Web Store  

Related prior art (not product requirements): [H2D Capture](https://chromewebstore.google.com/detail/h2d-capture/cdnkhcphkjllegdamanngnhcgfnledcl), [html.to.design extension](https://html.to.design/docs/extension-tab/).

---

## Functional requirements — extension (P1)

- [ ] MV3 Chrome (+ Edge)  
- [ ] Entire screen / select element  
- [ ] Works on localhost and remote origins  
- [ ] Optional CORS bridge for images if using Strategy B  
- [ ] History synced per profile  

Shared error guidance when `capture.js` fails (suggest extension Strategy B): [01-core-capture-engine.md](01-core-capture-engine.md).

---

## Onboarding — Path 3 (no code)

1. Install from Chrome Web Store  
2. Open any allowed page  
3. Click extension → Entire screen / Select element → paste in Figma  

Docs deep-link “Add to Chrome” is part of Phase 2 and marketing coordination — see [05-marketing-docs-site.md](05-marketing-docs-site.md) Phase 2 cross-link via [10-roadmap-and-open-decisions.md](10-roadmap-and-open-decisions.md).

---

## Integration patterns (extension-relevant)

From master §11.3:

- **Pattern 3 — External / CSP site:** Extension or Playwright CLI: strip/bypass CSP → inject → capture.  
- **Pattern 4 — Authenticated:** User logs in normally (extension tab) **or** CLI session cookies / storageState.

CSP bypass is a local browser technique — document risk in [09-legal-trust-responsible-use.md](09-legal-trust-responsible-use.md).

---

## Conversion strategy note

**MVP overall:** Strategy A for npm + agent/CLI; **Strategy B researched for extension Phase 2 if CSP blocks A** (master §4.3).

Phase 2 roadmap text: “Chrome MV3 extension (**Strategy A first**)”.

---

## Phased scope

| Phase | In scope for extension | Definition of done |
|-------|------------------------|--------------------|
| **Phase 2 — Anywhere capture** | Chrome MV3 extension (Strategy A first); deep-link from docs “Add to Chrome”; shared history schema | User can install extension, capture entire screen or element on localhost and remote origins via Strategy A, paste into Figma; history works per profile; docs link to install |
| **Phase 0.5 / 2 (NEW)** | Journey Manager host candidate ([11](11-journey-clipboard-vault.md)) | Extension panel (or decided companion) can accumulate journey steps and paste-next — **OPEN** host decision in [10](10-roadmap-and-open-decisions.md) #6 |
| **Phase 4 — Fidelity & power** | Strategy B serializer fallback when CSP blocks A (per §4.3 / Phase 4) | When Strategy A cannot run due to CSP, Strategy B path (or partner lib) can still produce a clipboard paste — detail **OPEN** until decision #1 resolves |

Extension is **P1** in functional priority (master §9.3), scheduled in **Phase 2** (master §13).

---

## Open questions

- Primary conversion for extension: Strategy A only vs A+B in v1? (master §17 #1)  
- Exact “Copy URL provenance” output format: **OPEN — not yet specified**.  
- Firefox support: prior art exists; master checklist says Chrome (+ Edge) only — Firefox **OPEN — not yet specified**.  
- Manifest host-permission matrix for CORS proxy: **OPEN — not yet specified** (only “as needed” stated).  
- Journey Manager as extension side panel vs companion app: **OPEN — not yet specified** ([11](11-journey-clipboard-vault.md), [10](10-roadmap-and-open-decisions.md) #6).
