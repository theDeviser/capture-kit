import { afterEach, describe, expect, it, vi } from "vitest";
import {
  captureForClipboard,
  consumeInterceptedClipboardPayload,
} from "../src/capture.js";
import { resetLoadCaptureScriptState } from "../src/loadScript.js";

describe("captureForClipboard", () => {
  afterEach(() => {
    resetLoadCaptureScriptState();
    vi.unstubAllGlobals();
    delete (window as { figma?: unknown }).figma;
  });

  it("resolves on clipboard.write and intercepts Figma HTML payload", async () => {
    resetLoadCaptureScriptState();

    const hangingUi = new Promise(() => undefined);
    const html = '<span data-h2d="<!--(figh2d)x-->">frame</span>';

    class FakeClipboardItem {
      types: string[];
      constructor(private items: Record<string, Blob>) {
        this.types = Object.keys(items);
      }
      async getType(type: string) {
        return this.items[type]!;
      }
    }
    vi.stubGlobal("ClipboardItem", FakeClipboardItem);

    window.figma = {
      captureForDesign: vi.fn(async () => {
        const bytes = new TextEncoder().encode(html);
        await navigator.clipboard.write([
          {
            types: ["text/html"],
            getType: async () => ({
              arrayBuffer: async () =>
                bytes.buffer.slice(
                  bytes.byteOffset,
                  bytes.byteOffset + bytes.byteLength,
                ),
            }),
          } as unknown as ClipboardItem,
        ]);
        return hangingUi;
      }),
    };

    const writeImpl = vi.fn(async (items: ClipboardItem[]) => {
      // pass-through for interceptor to read FakeClipboardItem
      void items;
    });
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { write: writeImpl, read: vi.fn() },
    });

    const result = await captureForClipboard({ selector: "*" });
    expect(result.selector).toBe("*");
    expect(writeImpl).toHaveBeenCalled();

    const intercepted = consumeInterceptedClipboardPayload();
    expect(intercepted).toBeTruthy();
    expect(atob(intercepted!.byMimeType["text/html"]!)).toContain("data-h2d");
  });
});
