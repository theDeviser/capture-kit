export { isAllowlistedHost, isCurrentHostAllowlisted } from "./allowlist.js";
export { captureForClipboard, consumeInterceptedClipboardPayload } from "./capture.js";
export {
  DATA_H2D_IGNORE,
  EVENT_ERROR,
  EVENT_HISTORY,
  EVENT_SUCCESS,
  FIGMA_CAPTURE_SCRIPT_URL,
  HISTORY_STORAGE_KEY,
} from "./constants.js";
export {
  assertFigmaClipboardPayload,
  isFigmaClipboardPayload,
  readClipboardPayload,
  writeClipboardPayload,
} from "./clipboardPayload.js";
export {
  composeAndWriteClipboard,
  composeJourneyPayload,
} from "./compose.js";
export {
  createWalkState,
  currentWalkStep,
  markWalkCaptured,
  markWalkFailed,
  walkProgress,
} from "./walk.js";
export type {
  WalkCaptureResult,
  WalkRoute,
  WalkState,
  WalkStepState,
} from "./walk.js";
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
  loadViaFetchInject,
  resetLoadCaptureScriptState,
} from "./loadScript.js";
export { startElementPicker } from "./picker.js";
export { shouldActivateKit } from "./prodGate.js";
export {
  PII_MASK_PRESETS,
  resolveScrubRoot,
  scrubPiiInSubtree,
} from "./piiScrub.js";
export type { PiiPreset, PiiScrubReport, PiiScrubSession } from "./piiScrub.js";
export { captureElementPreview } from "./preview.js";
export {
  addStepToJourney,
  clearAllJourneys,
  clearJourney,
  ensureActiveJourney,
  getActiveJourney,
  getJourney,
  listJourneys,
  removeStep,
  renameJourney,
  renameStep,
  reorderStep,
  selectedSteps,
  setStepSelected,
  updateJourneySteps,
} from "./vault.js";
export { JOURNEY_SOFT_CAP, JOURNEY_STORAGE_KEY } from "./vaultTypes.js";
export type {
  CaptureErrorCode,
  CaptureErrorDetail,
  CaptureMode,
  CaptureOptions,
  HistoryRecord,
  ViewportInfo,
} from "./types.js";
export type { PickerResult } from "./picker.js";
export type {
  CaptureKind,
  Journey,
  JourneyClipboardPayload,
  JourneyStep,
} from "./vaultTypes.js";
