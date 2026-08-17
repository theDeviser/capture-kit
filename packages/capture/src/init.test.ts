import { afterEach, describe, expect, it } from "vitest";
import { DATA_H2D_IGNORE } from "@canvaskit/core";
import { destroy, initCapture, isCaptureActive } from "../src/init.js";

afterEach(() => {
  destroy();
});

describe("initCapture / destroy", () => {
  it("mounts kit UI with data-h2d-ignore and removes on destroy", () => {
    initCapture({ force: true });
    expect(isCaptureActive()).toBe(true);
    const root = document.getElementById("canvaskit-capture-root");
    expect(root).toBeTruthy();
    expect(root?.getAttribute(DATA_H2D_IGNORE)).toBe("true");
    const ignored = root?.querySelectorAll(`[${DATA_H2D_IGNORE}]`) ?? [];
    expect(ignored.length).toBeGreaterThan(0);
    destroy();
    expect(document.getElementById("canvaskit-capture-root")).toBeNull();
    expect(isCaptureActive()).toBe(false);
  });
});
