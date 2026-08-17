import { describe, expect, it, vi } from "vitest";
import { canvasCapture } from "./index.js";

describe("astro integration", () => {
  it("injects auto import in dev", () => {
    const injectScript = vi.fn();
    const integration = canvasCapture();
    const setup = integration.hooks["astro:config:setup"] as (p: {
      command: string;
      injectScript: typeof injectScript;
    }) => void;
    setup({ command: "dev", injectScript });
    expect(injectScript).toHaveBeenCalledWith(
      "page",
      "import '@canvaskit/capture/auto';",
    );
  });

  it("skips build and when disabled", () => {
    const injectScript = vi.fn();
    const off = canvasCapture({ enabled: false });
    (
      off.hooks["astro:config:setup"] as (p: {
        command: string;
        injectScript: typeof injectScript;
      }) => void
    )({ command: "dev", injectScript });
    expect(injectScript).not.toHaveBeenCalled();

    const on = canvasCapture();
    (
      on.hooks["astro:config:setup"] as (p: {
        command: string;
        injectScript: typeof injectScript;
      }) => void
    )({ command: "build", injectScript });
    expect(injectScript).not.toHaveBeenCalled();
  });
});
