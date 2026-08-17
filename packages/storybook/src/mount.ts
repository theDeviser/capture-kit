import { destroy, initCapture } from "@canvaskit/capture";
import type { CapturePosition } from "@canvaskit/capture";

/** Imperative mount for Storybook preview or custom loaders. */
export function mountCaptureKit(opts?: {
  force?: boolean;
  position?: CapturePosition;
}): void {
  destroy();
  initCapture({
    force: opts?.force !== false,
    position: opts?.position ?? "bottom-right",
  });
}

export function unmountCaptureKit(): void {
  destroy();
}
