import { emitError, emitHistory, emitSuccess } from "./events.js";
import type { JourneyClipboardPayload } from "./vaultTypes.js";
import {
  appendHistory,
  createHistoryRecord,
} from "./history.js";
import { loadCaptureScript } from "./loadScript.js";
import {
  resolveScrubRoot,
  scrubPiiInSubtree,
  type PiiScrubReport,
} from "./piiScrub.js";
import type { CaptureOptions } from "./types.js";

function randomCaptureId(): string {
  return `ck-${crypto.randomUUID()}`;
}

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

let lastInterceptedPayload: JourneyClipboardPayload | null = null;

/** Consume payload captured during the last Mode A clipboard.write (journey path). */
export function consumeInterceptedClipboardPayload(): JourneyClipboardPayload | null {
  const payload = lastInterceptedPayload;
  lastInterceptedPayload = null;
  return payload;
}

function bufferToBase64(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]!);
  return btoa(binary);
}

async function payloadFromWriteArgs(
  items: ClipboardItems | ClipboardItem[],
): Promise<JourneyClipboardPayload> {
  const byMimeType: Record<string, string> = {};
  for (const item of items) {
    for (const type of item.types) {
      const blob = await item.getType(type);
      const buf =
        typeof blob.arrayBuffer === "function"
          ? await blob.arrayBuffer()
          : await new Response(blob).arrayBuffer();
      byMimeType[type] = bufferToBase64(buf);
    }
  }
  return { byMimeType };
}

/**
 * Figma's captureForDesign resolves its returned promise only after the user
 * dismisses the post-capture toolbar — but the clipboard write finishes earlier.
 * Race clipboard.write completion so Mode A / journey can continue.
 * Also intercepts the written payload so journey storage needs no clipboard-read.
 */
function waitForClipboardWrite(timeoutMs: number): {
  promise: Promise<void>;
  restore: () => void;
} {
  const clipboard = navigator.clipboard;
  if (!clipboard?.write) {
    return {
      promise: Promise.reject(
        Object.assign(new Error("Clipboard write is not available"), {
          code: "clipboard-denied" as const,
        }),
      ),
      restore: () => undefined,
    };
  }

  const original = clipboard.write.bind(clipboard);
  let restored = false;
  const restore = () => {
    if (restored) return;
    restored = true;
    clipboard.write = original;
  };

  const promise = new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => {
      restore();
      reject(
        Object.assign(
          new Error("Timed out waiting for Figma to write the clipboard"),
          { code: "capture-failed" as const },
        ),
      );
    }, timeoutMs);

    clipboard.write = (async (...args: Parameters<Clipboard["write"]>) => {
      try {
        const [items] = args;
        try {
          lastInterceptedPayload = await payloadFromWriteArgs(items);
        } catch {
          lastInterceptedPayload = null;
        }
        const result = await original(...args);
        clearTimeout(timer);
        restore();
        resolve();
        return result;
      } catch (err) {
        clearTimeout(timer);
        restore();
        reject(err);
        throw err;
      }
    }) as Clipboard["write"];
  });

  return { promise, restore };
}

/**
 * Mode A: run Figma captureForDesign into the system clipboard.
 */
export async function captureForClipboard(
  options: CaptureOptions = {},
): Promise<{
  captureId: string;
  selector: string;
  scrub?: PiiScrubReport;
}> {
  const captureId = options.captureId ?? randomCaptureId();
  const selector = options.selector ?? "*";
  const delay = options.delay ?? 0;
  lastInterceptedPayload = null;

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

  const scrubEnabled = options.piiScrub !== false;
  const scrubRoot = scrubEnabled ? resolveScrubRoot(selector) : null;
  const scrubSession = scrubRoot ? scrubPiiInSubtree(scrubRoot) : null;

  const api = window.figma?.captureForDesign;
  if (!api) {
    scrubSession?.restore();
    const detail = {
      code: "script-load-failed" as const,
      message: "window.figma.captureForDesign is unavailable",
    };
    emitError(detail);
    throw Object.assign(new Error(detail.message), detail);
  }

  const { promise: writeDone, restore } = waitForClipboardWrite(90_000);

  try {
    const apiPromise = Promise.resolve(
      api({
        captureId,
        // Figma defaults selector to "body" for full-page Mode A.
        selector: selector === "*" ? "body" : selector,
        endpoint: options.endpoint,
      }),
    ).then((result) => {
      if (
        result &&
        typeof result === "object" &&
        "success" in result &&
        (result as { success?: boolean }).success === false
      ) {
        const errMsg =
          (result as { error?: string }).error || "Capture failed";
        throw Object.assign(new Error(errMsg), { code: "capture-failed" });
      }
      return result;
    });

    // Prefer clipboard write completion; ignore hanging post-capture UI promise.
    await Promise.race([writeDone, apiPromise.then(() => writeDone)]);
  } catch (cause) {
    restore();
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
  } finally {
    restore();
    scrubSession?.restore();
  }

  const scrubbed =
    scrubSession &&
    scrubSession.report.maskedFields + scrubSession.report.maskedTextNodes > 0
      ? scrubSession.report
      : undefined;

  const record = createHistoryRecord({
    selector,
    mode: options.endpoint ? "file" : "clipboard",
  });
  appendHistory(record);
  emitHistory(record);
  emitSuccess({ captureId, selector, record, scrub: scrubbed });

  return { captureId, selector, scrub: scrubbed };
}
