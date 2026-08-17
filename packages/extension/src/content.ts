/**
 * Content script scaffold — loads Figma capture.js (Strategy A) when messaged.
 * Full picker / journey UI wiring lands in later Phase 2 slices.
 */
const FIGMA_CAPTURE_SCRIPT_URL =
  "https://mcp.figma.com/mcp/html-to-design/capture.js";

async function ensureCaptureScript(): Promise<void> {
  if (window.figma?.captureForDesign) return;
  await new Promise<void>((resolve, reject) => {
    const existing = document.querySelector(
      'script[data-canvaskit-extension-capture]',
    );
    if (existing) {
      const start = Date.now();
      const tick = () => {
        if (window.figma?.captureForDesign) resolve();
        else if (Date.now() - start > 15000)
          reject(new Error("Timed out waiting for capture.js"));
        else requestAnimationFrame(tick);
      };
      tick();
      return;
    }
    const script = document.createElement("script");
    script.src = FIGMA_CAPTURE_SCRIPT_URL;
    script.async = true;
    script.dataset.canvaskitExtensionCapture = "1";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load capture.js"));
    document.documentElement.appendChild(script);
  });
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type !== "ck:capture") return false;
  void (async () => {
    try {
      await ensureCaptureScript();
      const api = window.figma?.captureForDesign;
      if (!api) throw new Error("captureForDesign unavailable");
      // Fire-and-forget; Figma UI promise may hang until dismiss — same as kit.
      void Promise.resolve(
        api({
          captureId: `ext-${crypto.randomUUID()}`,
          selector: message.mode === "entire" ? "body" : undefined,
        }),
      );
      sendResponse({ ok: true });
    } catch (e) {
      sendResponse({
        ok: false,
        error: e instanceof Error ? e.message : String(e),
      });
    }
  })();
  return true;
});

export {};

declare global {
  interface Window {
    figma?: {
      captureForDesign?: (opts: {
        captureId: string;
        selector?: string;
      }) => Promise<unknown> | unknown;
    };
  }
}
