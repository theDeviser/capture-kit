import {
  emitError,
  isCurrentHostAllowlisted,
  shouldActivateKit,
} from "@canvaskit/core";
import { ensureKitRoot, removeKitRoot } from "./dom.js";
import {
  applyTheme,
  bindSpaRebind,
  matchesHotkey,
} from "./options.js";
import type { InitCaptureOptions } from "./types.js";
import { mountCaptureUi } from "./ui.js";

const DEFAULT_HOTKEY = "Alt+Shift+C";

let active = false;
let lastOptions: InitCaptureOptions = {};
let hotkeyCleanup: (() => void) | null = null;
let spaCleanup: (() => void) | null = null;
let setStatusRef: ((msg: string, tone?: "idle" | "busy" | "ok" | "err") => void) | null =
  null;

function clearBindings(): void {
  hotkeyCleanup?.();
  hotkeyCleanup = null;
  spaCleanup?.();
  spaCleanup = null;
  setStatusRef = null;
}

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
  applyTheme(root, options.theme);
  const mounted = mountCaptureUi(root, options);
  setStatusRef = mounted.setStatus;
  active = true;

  const hotkey =
    options.hotkey === false || options.hotkey === null
      ? null
      : (options.hotkey ?? DEFAULT_HOTKEY);

  if (hotkey) {
    const onKey = (e: KeyboardEvent) => {
      if (!matchesHotkey(e, hotkey)) return;
      // Never steal plain copy shortcuts even if misconfigured.
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "c" && !e.altKey) {
        return;
      }
      e.preventDefault();
      void captureNow("*");
    };
    window.addEventListener("keydown", onKey);
    hotkeyCleanup = () => window.removeEventListener("keydown", onKey);
  }

  if (options.spaRebind !== false) {
    spaCleanup = bindSpaRebind(() => {
      if (!active) return;
      if (!document.getElementById("canvaskit-capture-root")) {
        initCapture(lastOptions);
      }
    });
  }
}

/** Programmatic entire-screen capture (requires prior init or will init with defaults). */
export async function captureNow(selector = "*"): Promise<void> {
  if (!active) initCapture(lastOptions);
  const { captureForClipboard } = await import("@canvaskit/core");
  setStatusRef?.("Capturing…", "busy");
  try {
    await captureForClipboard({
      selector,
      delay: lastOptions.delay,
      suppressFigmaUi: lastOptions.suppressFigmaUi,
    });
    setStatusRef?.("Copied for Figma — paste into an open file", "ok");
  } catch (e) {
    setStatusRef?.(e instanceof Error ? e.message : "Capture failed", "err");
    throw e;
  }
}

export function destroy(): void {
  clearBindings();
  removeKitRoot();
  active = false;
}

export function isCaptureActive(): boolean {
  return active;
}
