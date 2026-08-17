import { emitError, emitHistory, emitSuccess } from "./events.js";
import {
  appendHistory,
  createHistoryRecord,
} from "./history.js";
import { loadCaptureScript } from "./loadScript.js";
import type { CaptureOptions } from "./types.js";

function randomCaptureId(): string {
  return `ck-${crypto.randomUUID()}`;
}

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

/**
 * Mode A: run Figma captureForDesign into the system clipboard.
 */
export async function captureForClipboard(
  options: CaptureOptions = {},
): Promise<{ captureId: string; selector: string }> {
  const captureId = options.captureId ?? randomCaptureId();
  const selector = options.selector ?? "*";
  const delay = options.delay ?? 0;

  try {
    await loadCaptureScript();
  } catch (cause) {
    const detail = {
      code: "script-load-failed" as const,
      message:
        "Failed to load Figma capture.js (network or CSP). Try the extension Strategy B path later.",
      cause,
    };
    emitError(detail);
    throw Object.assign(new Error(detail.message), detail);
  }

  if (delay > 0) await sleep(delay);

  const api = window.figma?.captureForDesign;
  if (!api) {
    const detail = {
      code: "script-load-failed" as const,
      message: "window.figma.captureForDesign is unavailable",
    };
    emitError(detail);
    throw Object.assign(new Error(detail.message), detail);
  }

  try {
    await Promise.resolve(
      api({
        captureId,
        selector: selector === "*" ? undefined : selector,
        endpoint: options.endpoint,
      }),
    );
  } catch (cause) {
    const msg = cause instanceof Error ? cause.message : String(cause);
    const clipboardDenied =
      /clipboard|permission|notallowed/i.test(msg) ||
      (cause instanceof DOMException && cause.name === "NotAllowedError");
    const detail = {
      code: (clipboardDenied ? "clipboard-denied" : "capture-failed") as
        | "clipboard-denied"
        | "capture-failed",
      message: clipboardDenied
        ? "Clipboard permission denied. Capture must follow a user gesture."
        : `Capture failed: ${msg}`,
      cause,
    };
    emitError(detail);
    throw Object.assign(new Error(detail.message), detail);
  }

  const record = createHistoryRecord({
    selector,
    mode: options.endpoint ? "file" : "clipboard",
  });
  appendHistory(record);
  emitHistory(record);
  emitSuccess({ captureId, selector, record });

  return { captureId, selector };
}
