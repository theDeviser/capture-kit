export { PACKAGE_NAME } from "./packageName.js";
export { captureNow, destroy, initCapture, isCaptureActive } from "./init.js";
export type { InitCaptureOptions } from "./types.js";

export {
  EVENT_ERROR,
  EVENT_HISTORY,
  EVENT_SUCCESS,
  FIGMA_CAPTURE_SCRIPT_URL,
  clearHistory,
  formatProvenanceMarkdown,
  listHistory,
} from "@canvaskit/core";
