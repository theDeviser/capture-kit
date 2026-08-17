import {
  EVENT_ERROR,
  EVENT_HISTORY,
  EVENT_SUCCESS,
} from "./constants.js";
import type { CaptureErrorDetail, HistoryRecord } from "./types.js";
import type { PiiScrubReport } from "./piiScrub.js";

export function emitSuccess(detail: {
  captureId: string;
  selector: string;
  record?: HistoryRecord;
  scrub?: PiiScrubReport;
}): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(EVENT_SUCCESS, { detail }),
  );
}

export function emitError(detail: CaptureErrorDetail): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(EVENT_ERROR, { detail }));
}

export function emitHistory(record: HistoryRecord): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(EVENT_HISTORY, { detail: record }));
}
