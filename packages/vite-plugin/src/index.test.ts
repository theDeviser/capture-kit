import { describe, expect, it } from "vitest";
import { canvasCapture } from "../src/index.js";

describe("canvasCapture vite plugin", () => {
  it("injects auto import in transformIndexHtml during serve", () => {
    const plugin = canvasCapture();
    expect(plugin.apply).toBe("serve");
    const transform = plugin.transformIndexHtml as
      | ((html: string) => unknown)
      | { transform?: (html: string) => unknown }
      | undefined;
    const fn =
      typeof transform === "function"
        ? transform
        : transform && typeof transform === "object"
          ? transform.transform
          : undefined;
    expect(fn).toBeTypeOf("function");
    const result = fn!("<html></html>");
    expect(result).toMatchObject({
      tags: [
        {
          children: expect.stringContaining("@canvaskit/capture/auto"),
        },
      ],
    });
  });

  it("is a no-op when enabled: false", () => {
    const plugin = canvasCapture({ enabled: false });
    const transform = plugin.transformIndexHtml as (html: string) => unknown;
    expect(transform("<html></html>")).toBe("<html></html>");
  });
});
