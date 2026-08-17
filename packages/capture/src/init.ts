import {
  emitError,
  isCurrentHostAllowlisted,
  shouldActivateKit,
} from "@canvaskit/core";
import { ensureKitRoot, removeKitRoot } from "./dom.js";
import type { InitCaptureOptions } from "./types.js";
import { mountCaptureUi } from "./ui.js";

let active = false;
let lastOptions: InitCaptureOptions = {};

/**
 * Mount the floating capture UI when allowlisted / activated.
 */
export function initCapture(options: InitCaptureOptions = {}): void {
  lastOptions = options;
  if (typeof window === "undefined" || typeof document === "undefined") return;

  if (!shouldActivateKit({ force: options.force })) {
    emitError({
      code: "prod-noop",
      message:
        "Capture Kit is disabled in production. Pass force: true or set CANVAS_CAPTURE=1.",
    });
    return;
  }

  if (
    !isCurrentHostAllowlisted({
      allowlist: options.allowlist,
      force: options.force,
    })
  ) {
    emitError({
      code: "not-allowlisted",
      message:
        "Host is not allowlisted. Use localhost / LAN, configure allowlist, force: true, or the browser extension.",
    });
    return;
  }

  if (active) destroy();
  const root = ensureKitRoot(options.position ?? "bottom-right");
  mountCaptureUi(root, options);
  active = true;
}

/** Programmatic entire-screen capture (requires prior init or will init with defaults). */
export async function captureNow(selector = "*"): Promise<void> {
  if (!active) initCapture(lastOptions);
  const { captureForClipboard } = await import("@canvaskit/core");
  await captureForClipboard({
    selector,
    delay: lastOptions.delay,
    suppressFigmaUi: lastOptions.suppressFigmaUi,
  });
}

export function destroy(): void {
  removeKitRoot();
  active = false;
}

export function isCaptureActive(): boolean {
  return active;
}
