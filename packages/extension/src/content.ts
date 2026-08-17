/**
 * Content script — Strategy A: load hosted Figma capture.js, kit picker parity,
 * shared history shape via chrome.storage.local.
 */
import {
  HISTORY_STORAGE_KEY,
  createHistoryRecord,
  startElementPicker,
  type HistoryRecord,
} from "@canvaskit/core";

const FIGMA_CAPTURE_SCRIPT_URL =
  "https://mcp.figma.com/mcp/html-to-design/capture.js";

const HISTORY_CAP = 50;

async function ensureCaptureScript(): Promise<void> {
  if (window.figma?.captureForDesign) return;
  await new Promise<void>((resolve, reject) => {
    const existing = document.querySelector(
      "script[data-canvaskit-extension-capture]",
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
    script.onload = () => {
      const start = Date.now();
      const tick = () => {
        if (window.figma?.captureForDesign) resolve();
        else if (Date.now() - start > 15000)
          reject(new Error("Timed out waiting for capture.js"));
        else requestAnimationFrame(tick);
      };
      tick();
    };
    script.onerror = () => reject(new Error("Failed to load capture.js"));
    document.documentElement.appendChild(script);
  });
}

async function appendExtHistory(record: HistoryRecord): Promise<void> {
  const key = HISTORY_STORAGE_KEY;
  const stored = await chrome.storage.local.get(key);
  const prev = Array.isArray(stored[key])
    ? (stored[key] as HistoryRecord[])
    : [];
  const next = [...prev, record].slice(-HISTORY_CAP);
  await chrome.storage.local.set({ [key]: next });
}

async function runCapture(selector: string): Promise<void> {
  await ensureCaptureScript();
  const api = window.figma?.captureForDesign;
  if (!api) throw new Error("captureForDesign unavailable");

  const record = createHistoryRecord({
    selector,
    mode: "clipboard",
    note: "extension",
  });
  await appendExtHistory(record);

  // Fire-and-forget; Figma UI promise may hang until dismiss — same as kit.
  void Promise.resolve(
    api({
      captureId: `ext-${record.id}`,
      selector,
    }),
  );
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === "ck:list-history") {
    void chrome.storage.local.get(HISTORY_STORAGE_KEY).then((stored) => {
      const list = Array.isArray(stored[HISTORY_STORAGE_KEY])
        ? stored[HISTORY_STORAGE_KEY]
        : [];
      sendResponse({ ok: true, history: list });
    });
    return true;
  }

  if (message?.type !== "ck:capture") return false;

  void (async () => {
    try {
      let selector = "body";
      if (message.mode === "select") {
        const picked = await startElementPicker();
        selector = picked.selector;
      }
      await runCapture(selector);
      sendResponse({ ok: true, selector });
    } catch (e) {
      const code =
        e && typeof e === "object" && "code" in e
          ? String((e as { code: string }).code)
          : undefined;
      sendResponse({
        ok: false,
        error: e instanceof Error ? e.message : String(e),
        code,
      });
    }
  })();
  return true;
});

export {};
