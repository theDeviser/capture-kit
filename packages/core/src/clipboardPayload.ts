/** Read current clipboard items as base64-by-MIME (store-and-replay for Figma paste). */
export async function readClipboardPayload(): Promise<{
  byMimeType: Record<string, string>;
}> {
  if (!navigator.clipboard?.read) {
    throw Object.assign(new Error("Clipboard read is not available"), {
      code: "clipboard-denied",
    });
  }
  const items = await navigator.clipboard.read();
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

/** Write a stored payload back to the system clipboard for paste-next. */
export async function writeClipboardPayload(payload: {
  byMimeType: Record<string, string>;
}): Promise<void> {
  if (!navigator.clipboard?.write) {
    throw Object.assign(new Error("Clipboard write is not available"), {
      code: "clipboard-denied",
    });
  }
  const entries: Record<string, Blob> = {};
  for (const [type, b64] of Object.entries(payload.byMimeType)) {
    entries[type] = new Blob([base64ToBuffer(b64)], { type });
  }
  await navigator.clipboard.write([new ClipboardItem(entries)]);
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
