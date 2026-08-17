# 12 — Privacy scrub engine (PII)

**Status:** Phase 6 — default-on local heuristics before Mode A capture.  
**Owners also:** [09-legal-trust-responsible-use.md](09-legal-trust-responsible-use.md), [11-journey-clipboard-vault.md](11-journey-clipboard-vault.md).

## Goal

Differentiate Capture Kit as **privacy-friendly by default**: when capturing a live screen that may contain credentials, emails, card numbers, or IDs, scrub sensitive DOM content **locally** before Figma `capture.js` serializes the page — so paste payloads and journey vault entries prefer masked presets.

## Non-goals

- Cloud / LLM scrubbing  
- SOC2 / HIPAA / “guaranteed PII-free” certification  
- Invented Figma MCP APIs  

## Contract

1. **Default on** via `CaptureOptions.piiScrub` (default `true`). Users may disable for raw capture.  
2. **Temporary mutate → capture → restore** on the live subtree (selector root or `document.body` for `*`).  
3. **Presets:** passwords → `••••••••`; email → `[email]`; tel → `[phone]`; card-like → `[card]`; generic ID/secret text → `[id]` / `[secret]`.  
4. **Heuristics (v1):**  
   - `input[type=password]`, autocomplete `cc-*` / `email` / `tel` / `one-time-code`  
   - `input`/`textarea` name/id/aria-label matching password|secret|token|ssn|cvv|…  
   - Text nodes matching card / SSN-like / common API-key patterns  
5. **Report:** `{ maskedFields, maskedTextNodes }` for status toast (“Masked N sensitive spots”).  
6. **Limits:** Heuristics miss novel UI; do not claim compliance. Document on `/privacy` and `/docs`.

## API (proposed)

```ts
scrubPiiInSubtree(root: Element): { restore: () => void; report: PiiScrubReport }
```

Called from `captureForClipboard` when `piiScrub !== false`.

## Journey previews

Thumbnail `previewDataUrl` is a **separate** canvas snapshot of the (already scrubbed) target — not a decode of Figma clipboard blobs.
