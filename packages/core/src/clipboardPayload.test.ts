import { describe, expect, it, vi } from "vitest";
import {
  assertFigmaClipboardPayload,
  isFigmaClipboardPayload,
  readClipboardPayload,
  writeClipboardPayload,
} from "../src/clipboardPayload.js";

describe("clipboardPayload", () => {
  it("reads with unsanitized text/html option", async () => {
    class FakeClipboardItem {
      constructor(public items: Record<string, Blob>) {}
    }
    vi.stubGlobal("ClipboardItem", FakeClipboardItem);

    const html = '<span data-h2d="<!--(figh2d)abc-->">x</span>';
    const rawBytes = new TextEncoder().encode(html);
    const readMock = vi.fn(async (_opts?: { unsanitized?: string[] }) => [
      {
        types: ["text/html"],
        getType: async () => ({
          arrayBuffer: async () =>
            rawBytes.buffer.slice(
              rawBytes.byteOffset,
              rawBytes.byteOffset + rawBytes.byteLength,
            ),
        }),
      },
    ]);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { write: vi.fn(), read: readMock },
    });

    const read = await readClipboardPayload();
    expect(readMock).toHaveBeenCalledWith({ unsanitized: ["text/html"] });
    expect(isFigmaClipboardPayload(read)).toBe(true);
    assertFigmaClipboardPayload(read);
  });

  it("falls back when unsanitized option throws TypeError", async () => {
    const html = '<span data-metadata="<!--(figmeta)-->">y</span>';
    const rawBytes = new TextEncoder().encode(html);
    const readMock = vi
      .fn()
      .mockRejectedValueOnce(new TypeError("Unexpected option"))
      .mockResolvedValueOnce([
        {
          types: ["text/html"],
          getType: async () => ({
            arrayBuffer: async () =>
              rawBytes.buffer.slice(
                rawBytes.byteOffset,
                rawBytes.byteOffset + rawBytes.byteLength,
              ),
          }),
        },
      ]);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { write: vi.fn(), read: readMock },
    });

    const read = await readClipboardPayload();
    expect(readMock).toHaveBeenCalledTimes(2);
    expect(isFigmaClipboardPayload(read)).toBe(true);
  });

  it("rejects non-Figma payloads", () => {
    expect(() =>
      assertFigmaClipboardPayload({
        byMimeType: { "text/plain": btoa("hello") },
      }),
    ).toThrow(/Figma paste payload/);
  });

  it("maps NotAllowedError to clipboard-denied guidance", async () => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        read: vi.fn(async () => {
          throw Object.assign(new Error("denied"), { name: "NotAllowedError" });
        }),
      },
    });
    await expect(readClipboardPayload()).rejects.toMatchObject({
      code: "clipboard-denied",
    });
  });

  it("writes ClipboardItem payloads", async () => {
    class FakeClipboardItem {
      constructor(public items: Record<string, Blob>) {}
    }
    vi.stubGlobal("ClipboardItem", FakeClipboardItem);
    const writeMock = vi.fn(async () => undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { write: writeMock, read: vi.fn() },
    });
    await writeClipboardPayload({
      byMimeType: { "text/html": btoa('<span data-h2d="x">') },
    });
    expect(writeMock).toHaveBeenCalledOnce();
  });
});
