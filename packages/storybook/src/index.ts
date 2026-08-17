import { destroy, initCapture } from "@canvaskit/capture";
import type { CapturePosition } from "@canvaskit/capture";

export type CanvasCaptureDecoratorOptions = {
  /** Force kit on non-allowlisted Storybook hosts (default true). */
  force?: boolean;
  position?: CapturePosition;
};

/**
 * Storybook decorator: mounts Capture Kit FAB in the preview iframe.
 * Use with Storybook 7+/8 `decorators` in `.storybook/preview.ts`.
 */
export function withCanvasCapture(options: CanvasCaptureDecoratorOptions = {}) {
  const force = options.force !== false;
  return function canvasCaptureDecorator(storyFn: () => unknown) {
    if (typeof window !== "undefined") {
      destroy();
      initCapture({
        force,
        position: options.position ?? "bottom-right",
      });
    }
    return storyFn();
  };
}

export { mountCaptureKit, unmountCaptureKit } from "./mount.js";
