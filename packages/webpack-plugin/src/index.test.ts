import { describe, expect, it } from "vitest";
import {
  CanvasCaptureWebpackPlugin,
  canvasCaptureWebpack,
} from "./index.js";

describe("webpack-plugin", () => {
  it("exports factory and class", () => {
    expect(typeof canvasCaptureWebpack).toBe("function");
    const p = canvasCaptureWebpack({ enabled: false });
    expect(p).toBeInstanceOf(CanvasCaptureWebpackPlugin);
  });

  it("no-ops when disabled", () => {
    const plugin = new CanvasCaptureWebpackPlugin({ enabled: false });
    const taps: string[] = [];
    plugin.apply({
      hooks: {
        thisCompilation: {
          tap: () => {
            taps.push("tap");
          },
        },
      },
      webpack: {},
    } as never);
    expect(taps).toHaveLength(0);
  });
});
