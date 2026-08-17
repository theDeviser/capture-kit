# Design slots & UX audit (Phase 5)

Audit date: 2026-08-17. Reference IA: [wisprflow.ai](https://wisprflow.ai/) (motion density + section rhythm — **not** a visual clone). Theme target: Figma Design UI language (canvas gray + `#0D99FF` accent), Capture Kit brand hero-first.

## Wispr Flow IA patterns (adopt)

| Pattern | Wispr | Capture Kit mapping |
|---------|-------|---------------------|
| Floating nav + sticky primary CTA | Pill nav, “Download for free” | Brand · anchors · Start capturing |
| Hero budget | Brand eyebrow + one headline + one sentence + one CTA + product visual | Capture Kit · headline · lede · CTA group · full-bleed journey/Figma mock |
| Before → after proof | Raw speech morph → polished text | Live UI / screenshot illusion → editable Figma layers |
| How-it-works triad | Speak · Edit · Anywhere | Install · Capture · Place |
| Capability / surfaces strip | Apps & platforms mid-page | npm · Chrome · CLI · Mac companion |
| Trust / privacy | Dedicated privacy band + Learn more | Responsible use + Privacy stub |
| FAQ accordion | “Good questions.” | Paste / journey / ownership FAQ |
| End CTA band | Start flowing + platforms | Start capturing + surfaces again |
| Motion | Scroll reveals, morph demos, sticky CTA | framer-motion: hero entrance, section reveal, CTA hover (2–3 intentional) |

## Pre-redesign gaps (`apps/web` before Phase 5)

- Hero was split copy + inset mock (not full-bleed product plane).
- No dedicated before/after proof section.
- Product surfaces (npm / extension / CLI / Mac) buried or missing as a first-class strip.
- Cream/teal palette ≠ Figma canvas chrome; FAQ missing; privacy only a short trust blurb.
- Scroll reveal via IntersectionObserver only — low motion density vs Wispr.
- Changelog mid-funnel competed with conversion CTA.

## Component inventory (post-redesign)

| Slot | Component / section | Asset drop zone |
|------|---------------------|-----------------|
| Nav | `SiteNav` | Logo mark SVG (`/public/brand/mark.svg`) |
| Hero | brand + H1 + lede + CTAs + `HeroCanvas` | Full-bleed product screenshot or Lottie of paste flow |
| Proof | before/after split | Real Figma layers screenshot vs flat PNG |
| How | triad cards | Optional step icons (Lucide OK until custom) |
| Surfaces | four surface tiles | App icons: npm, Chrome, terminal, Mac |
| Journey | vault explainer | Journey panel UI still / GIF |
| Install | framework tabs | Keep code blocks; optional stack logos |
| Agents | `AgentInstallButtons` | Cursor / Claude marks (shipped SVGs) |
| Chrome | load-unpacked guide | Extension store badge (later) |
| Trust / Privacy | section + `/privacy` | Link to `figma-docs/09` |
| FAQ | accordion | — |
| Footer CTA | Start capturing + platforms | — |
| Demo FAB | `@canvaskit/capture` force | Keep `data-h2d-ignore` |
| Footer | proprietary + llms/robots | — |

## Asset backlog (drop when ready)

1. **Hero mock** — replace CSS `HeroCanvas` with real Capture Kit → Figma paste still.
2. **Proof pair** — authenticated Figma file screenshot (editable layers) vs bitmap.
3. **Logo system** — wordmark + monogram for nav / Mac app / extension.
4. **Surface icons** — custom Mac companion icon.
5. **Motion later** — Lottie/Rive for clipboard → canvas morph (optional).

## Motion budget (locked)

1. Hero: opacity + y entrance (stagger brand → H1 → CTA → visual).
2. Sections: `whileInView` fade/slide once (threshold ~0.15).
3. Primary buttons: subtle scale/background on hover — no glow spam.
