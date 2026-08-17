import type { JourneyClipboardPayload } from "./vaultTypes.js";

/** Read current clipboard items as base64-by-MIME (store-and-replay for Figma paste). */

type ClipboardReadOptions = {
  unsanitized?: string[];
};

function mapClipboardError(err: unknown, fallback: string): Error {
  const name = err instanceof Error ? err.name : "";
  const msg = err instanceof Error ? err.message : String(err);
  if (
    name === "NotAllowedError" ||
    /notallowed|permission|denied/i.test(msg)
  ) {
    return Object.assign(
      new Error(
        "Allow clipboard access to save journey steps (browser permission prompt).",
      ),
      { code: "clipboard-denied" as const, cause: err },
    );
  }
  if (err instanceof Error && (err as Error & { code?: string }).code) {
    return err;
  }
  return Object.assign(new Error(msg || fallback), {
    code: "capture-failed" as const,
    cause: err,
  });
}

async function clipboardRead(): Promise<ClipboardItems> {
  const read = navigator.clipboard.read.bind(navigator.clipboard) as (
    options?: ClipboardReadOptions,
  ) => Promise<ClipboardItems>;
  try {
    return await read({ unsanitized: ["text/html"] });
  } catch (err) {
    // Older Chromium / non-Chromium: option may throw TypeError — retry plain read.
    if (err instanceof TypeError || /unsanitized|unexpected/i.test(String(err))) {
      return await read();
    }
    throw err;
  }
}

export async function readClipboardPayload(): Promise<JourneyClipboardPayload> {
  if (!navigator.clipboard?.read) {
    throw Object.assign(new Error("Clipboard read is not available"), {
      code: "clipboard-denied",
    });
  }
  let items: ClipboardItems;
  try {
    items = await clipboardRead();
  } catch (err) {
    throw mapClipboardError(err, "Failed to read clipboard after capture");
  }
  const byMimeType: Record<string, string> = {};
  for (const item of items) {
    for (const type of item.types) {
      const blob = await item.getType(type);
      const buf = await blobToArrayBuffer(blob);
      byMimeType[type] = bufferToBase64(buf);
    }
  }
  if (!Object.keys(byMimeType).length) {
    throw Object.assign(new Error("Clipboard was empty after capture"), {
      code: "capture-failed",
    });
  }
  return { byMimeType };
}

/** True when payload looks like Figma Code to Canvas HTML (editable paste). */
export function isFigmaClipboardPayload(payload: JourneyClipboardPayload): boolean {
  const htmlB64 = payload.byMimeType["text/html"];
  if (!htmlB64) return false;
  try {
    const html = atob(htmlB64);
    return (
      html.includes("data-h2d") ||
      html.includes("figh2d") ||
      html.includes("figmeta")
    );
  } catch {
    return false;
  }
}

/** Assert payload is Figma-shaped; throw if not (avoid silent bad vault). */
export function assertFigmaClipboardPayload(payload: JourneyClipboardPayload): void {
  if (!isFigmaClipboardPayload(payload)) {
    throw Object.assign(
      new Error(
        "Clipboard did not contain a Figma paste payload (missing data-h2d). Try Copy once, or allow unsanitized clipboard access.",
      ),
      { code: "capture-failed" as const },
    );
  }
}

/** Write a stored payload back to the system clipboard for paste-next. */
export async function writeClipboardPayload(
  payload: JourneyClipboardPayload,
): Promise<void> {
  if (!navigator.clipboard?.write) {
    throw Object.assign(new Error("Clipboard write is not available"), {
      code: "clipboard-denied",
    });
  }
  const entries: Record<string, Blob> = {};
  for (const [type, b64] of Object.entries(payload.byMimeType)) {
    entries[type] = new Blob([base64ToBuffer(b64)], { type });
  }
  try {
    await navigator.clipboard.write([new ClipboardItem(entries)]);
  } catch (err) {
    throw mapClipboardError(err, "Failed to write clipboard for paste-next");
  }
}

async function blobToArrayBuffer(blob: Blob): Promise<ArrayBuffer> {
  if (typeof blob.arrayBuffer === "function") return blob.arrayBuffer();
  return new Response(blob).arrayBuffer();
}

function bufferToBase64(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]!);
  return btoa(binary);
}

function base64ToBuffer(b64: string): ArrayBuffer {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}
