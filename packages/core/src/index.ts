export { isAllowlistedHost, isCurrentHostAllowlisted } from "./allowlist.js";
export { captureForClipboard } from "./capture.js";
export {
  DATA_H2D_IGNORE,
  EVENT_ERROR,
  EVENT_HISTORY,
  EVENT_SUCCESS,
  FIGMA_CAPTURE_SCRIPT_URL,
  HISTORY_STORAGE_KEY,
} from "./constants.js";
export { emitError, emitHistory, emitSuccess } from "./events.js";
export {
  appendHistory,
  clearHistory,
  createHistoryRecord,
  formatProvenanceMarkdown,
  getViewport,
  listHistory,
} from "./history.js";
export {
  loadCaptureScript,
  resetLoadCaptureScriptState,
} from "./loadScript.js";
export { startElementPicker } from "./picker.js";
export { shouldActivateKit } from "./prodGate.js";
export type {
  CaptureErrorCode,
  CaptureErrorDetail,
  CaptureMode,
  CaptureOptions,
  HistoryRecord,
  ViewportInfo,
} from "./types.js";
export type { PickerResult } from "./picker.js";
