import { describe, expect, it, vi } from "vitest";
import {
  readClipboardPayload,
  writeClipboardPayload,
} from "../src/clipboardPayload.js";

describe("clipboardPayload", () => {
  it("writes ClipboardItem payloads and reads mime map from clipboard.read", async () => {
    class FakeClipboardItem {
      constructor(public items: Record<string, Blob>) {}
    }
    vi.stubGlobal("ClipboardItem", FakeClipboardItem);

    const rawBytes = new TextEncoder().encode("kiwi-like");
    const stored = {
      byMimeType: { "text/plain": btoa(String.fromCharCode(...rawBytes)) },
    };

    const writeMock = vi.fn(async () => undefined);
    const readMock = vi.fn(async () => [
      {
        types: ["text/plain"],
        getType: async () => ({
          arrayBuffer: async () => rawBytes.buffer.slice(
            rawBytes.byteOffset,
            rawBytes.byteOffset + rawBytes.byteLength,
          ),
        }),
      },
    ]);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { write: writeMock, read: readMock },
    });

    await writeClipboardPayload(stored);
    expect(writeMock).toHaveBeenCalledOnce();

    const read = await readClipboardPayload();
    expect(atob(read.byMimeType["text/plain"]!)).toBe("kiwi-like");
  });
});
