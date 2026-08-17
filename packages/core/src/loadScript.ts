import { FIGMA_CAPTURE_SCRIPT_URL } from "./constants.js";

const SCRIPT_ATTR = "data-canvaskit-capture-script";

let loadPromise: Promise<void> | null = null;

function waitForCaptureApi(timeoutMs = 15000): Promise<void> {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const tick = () => {
      if (typeof window !== "undefined" && window.figma?.captureForDesign) {
        resolve();
        return;
      }
      if (Date.now() - start > timeoutMs) {
        reject(new Error("Timed out waiting for window.figma.captureForDesign"));
        return;
      }
      requestAnimationFrame(tick);
    };
    tick();
  });
}

/**
 * Load Figma's hosted capture.js once. Never vendors the script contents.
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

  loadPromise = new Promise<void>((resolve, reject) => {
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
      loadPromise = null;
      reject(new Error(`Failed to load capture script from ${url}`));
    };
    document.head.appendChild(script);
  });

  return loadPromise;
}

/** Test helper: reset singleton load state. */
export function resetLoadCaptureScriptState(): void {
  loadPromise = null;
}
