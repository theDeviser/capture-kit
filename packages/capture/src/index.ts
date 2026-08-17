export { PACKAGE_NAME } from "./packageName.js";
export { captureNow, destroy, initCapture, isCaptureActive } from "./init.js";
export type { InitCaptureOptions, CaptureTheme, CapturePosition } from "./types.js";

export {
  EVENT_ERROR,
  EVENT_HISTORY,
  EVENT_SUCCESS,
  FIGMA_CAPTURE_SCRIPT_URL,
  JOURNEY_SOFT_CAP,
  clearHistory,
  ensureActiveJourney,
  formatProvenanceMarkdown,
  getActiveJourney,
  listHistory,
  listJourneys,
} from "@canvaskit/core";
