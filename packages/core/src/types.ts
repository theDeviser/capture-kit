export type CaptureMode = "clipboard" | "file";

export interface ViewportInfo {
  w: number;
  h: number;
  dpr: number;
}

export interface HistoryRecord {
  id: string;
  capturedAt: string;
  pageUrl: string;
  pageTitle: string;
  selector: string;
  viewport: ViewportInfo;
  mode: CaptureMode;
  figmaUrl?: string;
  note?: string;
  frameworkHint?: "next" | "vite" | "unknown";
}

export interface CaptureOptions {
  captureId?: string;
  selector?: string;
  delay?: number;
  suppressFigmaUi?: boolean;
  endpoint?: string;
  /**
   * When true (default), temporarily mask likely PII in the capture subtree
   * before Figma capture.js runs, then restore.
   */
  piiScrub?: boolean;
}

export type CaptureErrorCode =
  | "not-allowlisted"
  | "prod-noop"
  | "script-load-failed"
  | "strategy-a-blocked"
  | "strategy-b-exhausted"
  | "clipboard-denied"
  | "capture-failed"
  | "picker-cancelled"
  | "timeout";

export interface CaptureErrorDetail {
  code: CaptureErrorCode;
  message: string;
  cause?: unknown;
}

declare global {
  interface Window {
    figma?: {
      captureForDesign?: (opts: {
        captureId: string;
        endpoint?: string;
        selector?: string;
      }) => Promise<unknown> | unknown;
    };
  }
}
