import { afterEach, describe, expect, it, vi } from "vitest";
import {
  loadCaptureScript,
  resetLoadCaptureScriptState,
} from "../src/loadScript.js";
import { FIGMA_CAPTURE_SCRIPT_URL } from "../src/constants.js";

afterEach(() => {
  resetLoadCaptureScriptState();
  document
    .querySelectorAll("script[data-canvaskit-capture-script]")
    .forEach((n) => n.remove());
  delete window.figma;
});

describe("loadCaptureScript", () => {
  it("resolves immediately when captureForDesign already exists", async () => {
    window.figma = {
      captureForDesign: vi.fn(),
    };
    await expect(loadCaptureScript()).resolves.toBeUndefined();
    expect(
      document.querySelectorAll("script[data-canvaskit-capture-script]"),
    ).toHaveLength(0);
  });

  it("injects Figma CDN script once and waits for API", async () => {
    const p = loadCaptureScript();
    const script = document.querySelector(
      "script[data-canvaskit-capture-script]",
    ) as HTMLScriptElement;
    expect(script).toBeTruthy();
    expect(script.src).toBe(FIGMA_CAPTURE_SCRIPT_URL);

    window.figma = { captureForDesign: vi.fn() };
    script.dispatchEvent(new Event("load"));
    await expect(p).resolves.toBeUndefined();

    const again = loadCaptureScript();
    expect(
      document.querySelectorAll("script[data-canvaskit-capture-script]"),
    ).toHaveLength(1);
    await again;
  });
});
