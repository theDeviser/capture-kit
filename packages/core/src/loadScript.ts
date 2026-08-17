import { FIGMA_CAPTURE_SCRIPT_URL } from "./constants.js";

const SCRIPT_ATTR = "data-canvaskit-capture-script";
const SCRIPT_ATTR_B = "data-canvaskit-capture-script-b";

let loadPromise: Promise<void> | null = null;

export type CaptureLoadStrategy = "A" | "B";

function waitForCaptureApi(timeoutMs = 15000): Promise<void> {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const tick = () => {
      if (typeof window !== "undefined" && window.figma?.captureForDesign) {
        resolve();
        return;
      }
      if (Date.now() - start > timeoutMs) {
        reject(
          Object.assign(
            new Error("Timed out waiting for window.figma.captureForDesign"),
            { code: "timeout" as const },
          ),
        );
        return;
      }
      requestAnimationFrame(tick);
    };
    tick();
  });
}

/** Strategy A: classic async script tag (primary). */
function loadViaScriptTag(url: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[${SCRIPT_ATTR}]`);
    if (existing) {
      waitForCaptureApi().then(resolve).catch(reject);
      return;
    }
    const script = document.createElement("script");
    script.src = url;
    script.async = true;
    script.setAttribute(SCRIPT_ATTR, "1");
    script.onload = () => {
      waitForCaptureApi().then(resolve).catch(reject);
    };
    script.onerror = () => {
      reject(
        Object.assign(
          new Error(
            `Strategy A failed: could not load capture.js from ${url} (CSP or network)`,
          ),
          { code: "strategy-a-blocked" as const },
        ),
      );
    };
    document.head.appendChild(script);
  });
}

/**
 * Strategy B fallback: fetch hosted capture.js and inject as text
 * (still never vendors — fetched at runtime from Figma CDN).
 * Helps when external script src is blocked but fetch is allowed.
 */
export async function loadViaFetchInject(url: string): Promise<void> {
  if (window.figma?.captureForDesign) return;
  const existing = document.querySelector(`script[${SCRIPT_ATTR_B}]`);
  if (existing) {
    await waitForCaptureApi();
    return;
  }
  let text: string;
  try {
    const res = await fetch(url, { mode: "cors", credentials: "omit" });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    text = await res.text();
  } catch (err) {
    throw Object.assign(
      new Error(
        `Strategy B failed: could not fetch capture.js (${err instanceof Error ? err.message : String(err)}). Use the Chrome extension or CLI open on an allowlisted page, or relax CSP for mcp.figma.com.`,
      ),
      { code: "strategy-b-exhausted" as const, cause: err },
    );
  }
  const script = document.createElement("script");
  script.setAttribute(SCRIPT_ATTR_B, "1");
  script.textContent = text;
  document.head.appendChild(script);
  await waitForCaptureApi();
}

/**
 * Load Figma's hosted capture.js once. Strategy A (script tag) first;
 * on failure, Strategy B (fetch + inline). Never vendors script contents.
 */
export function loadCaptureScript(
  url: string = FIGMA_CAPTURE_SCRIPT_URL,
): Promise<void> {
  if (typeof document === "undefined") {
    return Promise.reject(new Error("document is not available"));
  }
  if (window.figma?.captureForDesign) {
    return Promise.resolve();
  }
  if (loadPromise) return loadPromise;

  loadPromise = (async () => {
    try {
      await loadViaScriptTag(url);
      return;
    } catch (aErr) {
      try {
        await loadViaFetchInject(url);
        return;
      } catch (bErr) {
        loadPromise = null;
        throw Object.assign(
          new Error(
            `Capture script unavailable (Strategy A + B). ${bErr instanceof Error ? bErr.message : String(bErr)}`,
          ),
          {
            code: "strategy-b-exhausted" as const,
            cause: { a: aErr, b: bErr },
          },
        );
      }
    }
  })();

  return loadPromise;
}

/** Test helper: reset singleton load state. */
export function resetLoadCaptureScriptState(): void {
  loadPromise = null;
}
