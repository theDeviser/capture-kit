# Executed test cases

| ID | Phase | Description | Method | Date | Result | Notes |
|----|-------|-------------|--------|------|--------|-------|
| P0-U1 | 0 | Core allowlist / prodGate / loadScript / history | unit | 2026-08-17 | pass | packages/core |
| P0-C1 | 0 | Marketing demo FAB mounts with force | Chrome | 2026-08-17 | pass | Phase 0 ship |
| PS1 | product | No GitHub / MIT on site; proprietary footer | Chrome | 2026-08-17 | pass | feature/product-surface |
| AB1 | agents | Add to Cursor modal + Claude deeplink path | Chrome | 2026-08-17 | pass | feature/agent-install-buttons |
| V0-U1 | 0.5 | Vault append / order / soft cap | unit | 2026-08-17 | pass | vault.test.ts |
| V0-C0 | 0.5 | Journey panel with **seeded** localStorage steps | Chrome | 2026-08-17 | **insufficient** | Did not run capture.js → clipboard → vault |
| J-U1 | 0.5 | Unsanitized read + Figma marker validation | unit | 2026-08-17 | pass | clipboardPayload.test.ts |
| J-U2 | 0.5 | captureForClipboard resolves on write; intercepts HTML | unit | 2026-08-17 | pass | capture.test.ts |
| J1 | 0.5 | Copy once Entire screen — no journey step | Chrome | 2026-08-17 | pass | status Copied; steps stayed 3 |
| J2 | 0.5 | Add to journey ×3 (real capture.js) | Chrome | 2026-08-17 | pass | Screen 1–3 |
| J3 | 0.5 | Vault HTML contains data-h2d | Chrome | 2026-08-17 | pass | ~151KB HTML each |
| J4 | 0.5 | Reorder / rename persist after reload | Chrome | 2026-08-17 | pass | Checkout flow; Screen 2/1/3 |
| J5 | 0.5 | Paste next restores data-h2d clipboard | Chrome | 2026-08-17 | pass | wroteHasH2d; Clipboard ready |
| J6 | 0.5 | Paste all guided coach | Chrome | 2026-08-17 | pass | All selected steps placed |
| J7 | 0.5 | Agent buttons + FAB; no GitHub | Chrome | 2026-08-17 | pass | 4 agent buttons |
| J8 | 0.5 | Paste restored step into Figma (editable) | HITL | 2026-08-17 | **pending** | Human must confirm in Figma |
| P1-U1 | 1 | Hotkey Alt+Shift+C; reject plain Cmd+C | unit | 2026-08-17 | pass | options.test.ts |
| P1-U2 | 1 | Vite plugin injects /auto in serve | unit | 2026-08-17 | pass | vite-plugin |
| P1-C1 | 1 | Install tabs = 5 stacks; FAB + journey dest; 0.3.0 | Chrome | 2026-08-17 | pass | Next/Vite/Remix/Vue/HTML |
| MKT-C1 | mkt | Landing v2: hero brand, no Sparkles, agent SVG icons | Chrome | 2026-08-17 | pass | brand + icons + FAB |
| MKT-C2 | mkt | `/playground` Checkout surface + FAB | Chrome | 2026-08-17 | pass | Screen B · journey dest |
| EXT-B1 | 2 | Extension dist builds (load unpacked) | build | 2026-08-17 | pass | packages/extension/dist |
| MKT-C3 | mkt | Fonts are Plus Jakarta Sans; no Syne/DM Sans | Chrome | 2026-08-17 | pass | body + hero-brand |
| MKT-C4 | mkt | Agent buttons: inline SVG, no invert; Cursor dark / Claude rust | Chrome | 2026-08-17 | pass | filter none; cream icons |
| MKT-C5 | mkt | Integrations show Next/Vite/React/Vue/Remix (+ Cursor/Claude/Figma) | Chrome | 2026-08-17 | pass | 8 chips with SVG |
| MKT-C6 | mkt | Homepage + `/playground` FAB still mount | Chrome | 2026-08-17 | pass | data-h2d-ignore + kit root |
| EXT-C1 | 2 | Extension build; picker + history in content; Entire screen path | build+code | 2026-08-17 | pass | dist + startElementPicker; load-unpacked HITL for live inject |
| P3-U1 | 3 | CLI skill install / batch resume / help | unit | 2026-08-17 | pass | packages/cli |
| P3-B1 | 3 | `pnpm publish:dry` for publishable packages | dry-run | 2026-08-17 | pass | no live publish |
| MKT-A1 | 3 | Add to Cursor opens cursor.com/link/prompt (not copy-only) | Chrome | 2026-08-17 | pass | window.open intercepted |
| MKT-A2 | 3 | llms.txt + robots.txt serve; footer soft crawl note | Chrome | 2026-08-17 | pass | advisory policy |
| MKT-A3 | 3 | Homepage FAB still mounts after Phase 3 | Chrome | 2026-08-17 | pass | data-h2d-ignore count 10 |
| REG-T1 | 4 | Full `pnpm test` green (core/capture/vite/cli) | unit | 2026-08-17 | pass | Phase 4 gate |
| REG-B1 | 4 | `pnpm build` + `pnpm publish:dry` | build | 2026-08-17 | pass | Phase 4 gate |
| REG-C1 | 4 | FAB + agent Cursor deeplink + llms/robots | Chrome | 2026-08-17 | pass | home regression |
| P4-U1 | 4 | composeJourneyPayload 0/1/N + marker | unit | 2026-08-17 | pass | compose.test.ts |
| P4-U2 | 4 | Strategy B fetch-inject after A error | unit | 2026-08-17 | pass | loadScript.test.ts |
| P4-U3 | 4 | Walk state machine | unit | 2026-08-17 | pass | walk.test.ts |
| P4-U4 | 4 | Storybook decorator mounts kit | unit | 2026-08-17 | pass | storybook |
| J-compose | 4 | Composed multi-step paste editable in Figma | HITL | 2026-08-17 | **pending** | Human confirm |
| UX-A1 | 5 | Wispr IA audit notes in design-slots.md | audit | 2026-08-17 | pass | hero/proof/how/surfaces/trust/FAQ/CTA |
| UX-A2 | 5 | Pre-redesign gap list vs pain points | audit | 2026-08-17 | pass | tasks/design-slots.md |
| UX-A3 | 5 | Design asset drop zones documented | audit | 2026-08-17 | pass | component inventory |
| UX-L1 | 5 | Landing: hero brand + one H1 + CTA + full-bleed visual | Chrome | 2026-08-17 | pass | Capture Kit hero + canvas mock |
| UX-L2 | 5 | Proof + how triad + surfaces + journey + FAQ | Chrome | 2026-08-17 | pass | snapshot sections present |
| UX-L3 | 5 | Desktop + mobile viewport screenshots | Chrome | 2026-08-17 | pass | 1280 + 390 widths |
| UX-L4 | 5 | FAB + agents + Chrome CTA + playground + llms/robots | Chrome | 2026-08-17 | pass | FAB + footer + 200 llms/robots |
| UX-L5 | 5 | `/privacy` stub page | Chrome | 2026-08-17 | pass | local-first + docs link |
| P5-U1 | 5 | Webpack + Astro thin packages tests/build | unit | 2026-08-17 | pass | vitest + tsup |
| P5-D1 | 5 | Mac companion desktop Vite UI builds | build | 2026-08-17 | pass | apps/desktop dist |
| P5-R1 | 5 | Full pnpm test + build + publish:dry | gate | 2026-08-17 | pass | Phase 5 |
| P5-C1 | 5 | CLI --help + skill install --help | smoke | 2026-08-17 | pass | node dist/index.js |
| P5-E1 | 5 | Extension dist still builds | build | 2026-08-17 | pass | packages/extension/dist |
| P6-U1 | 6 | piiScrub masks password/email/card + restores | unit | 2026-08-17 | pass | piiScrub.test.ts |
| P6-U2 | 6 | Full pnpm test green after Phase 6 | unit | 2026-08-17 | pass | includes scrub |
| P6-C1 | 6 | Hero declutter: demo + Docs only; no vendor line | Chrome | 2026-08-17 | pass | screenshot |
| P6-C2 | 6 | `/docs` + sitemap.xml + OG/JSON-LD | Chrome | 2026-08-17 | pass | 200 docs/sitemap |
| P6-C3 | 6 | Official Cursor/Claude icons (simple-icons paths) | code | 2026-08-17 | pass | icons.tsx + public/icons |
| P6-F1 | 6 | FAB chevron destination (not wide select) | Chrome | 2026-08-17 | pass | up-chevron on FAB |
| P6-B1 | 6 | pnpm build + publish:dry + extension | build | 2026-08-17 | pass | Phase 6 gate |
