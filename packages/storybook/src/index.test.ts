import { describe, expect, it, vi } from "vitest";

vi.mock("@canvaskit/capture", () => ({
  initCapture: vi.fn(),
  destroy: vi.fn(),
}));

describe("@canvaskit/storybook", () => {
  it("exports withCanvasCapture decorator factory", async () => {
    vi.stubGlobal("window", {});
    const { withCanvasCapture } = await import("../src/index.js");
    const decorator = withCanvasCapture({ force: true });
    expect(typeof decorator).toBe("function");
    const { initCapture, destroy } = await import("@canvaskit/capture");
    const result = decorator(() => "story");
    expect(result).toBe("story");
    expect(destroy).toHaveBeenCalled();
    expect(initCapture).toHaveBeenCalledWith(
      expect.objectContaining({ force: true }),
    );
    vi.unstubAllGlobals();
  });

  it("mountCaptureKit calls initCapture", async () => {
    const { mountCaptureKit } = await import("../src/mount.js");
    const { initCapture } = await import("@canvaskit/capture");
    mountCaptureKit({ force: true });
    expect(initCapture).toHaveBeenCalled();
  });
});
