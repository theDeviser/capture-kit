export type CapturePosition = "bottom-right" | "bottom-left";

export interface CaptureTheme {
  /** FAB / toolbar surface */
  surface?: string;
  /** Primary accent (status ok, focus) */
  accent?: string;
  /** Toolbar foreground */
  foreground?: string;
}

export interface InitCaptureOptions {
  force?: boolean;
  allowlist?: string[];
  delay?: number;
  suppressFigmaUi?: boolean;
  /** Default true — local PII scrub before Mode A capture. */
  piiScrub?: boolean;
  position?: CapturePosition;
  /**
   * Keyboard shortcut to capture entire screen.
   * Default: Alt+Shift+C (never Ctrl/Cmd+C).
   * Set to `false` or `null` to disable.
   */
  hotkey?: string | false | null;
  theme?: CaptureTheme;
  /** Re-bind kit UI after SPA navigations (pushState / replaceState / popstate). Default true. */
  spaRebind?: boolean;
}
