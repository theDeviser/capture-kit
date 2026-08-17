import { HISTORY_STORAGE_KEY } from "./constants.js";
import type { HistoryRecord, ViewportInfo } from "./types.js";

function safeParse(raw: string | null): HistoryRecord[] {
  if (!raw) return [];
  try {
    const data = JSON.parse(raw) as unknown;
    return Array.isArray(data) ? (data as HistoryRecord[]) : [];
  } catch {
    return [];
  }
}

export function getViewport(): ViewportInfo {
  if (typeof window === "undefined") {
    return { w: 0, h: 0, dpr: 1 };
  }
  return {
    w: window.innerWidth,
    h: window.innerHeight,
    dpr: window.devicePixelRatio || 1,
  };
}

export function createHistoryRecord(
  partial: Omit<HistoryRecord, "id" | "capturedAt" | "pageUrl" | "pageTitle" | "viewport"> &
    Partial<Pick<HistoryRecord, "pageUrl" | "pageTitle" | "viewport">>,
): HistoryRecord {
  return {
    id: crypto.randomUUID(),
    capturedAt: new Date().toISOString(),
    pageUrl:
      partial.pageUrl ??
      (typeof window !== "undefined" ? window.location.href : ""),
    pageTitle:
      partial.pageTitle ??
      (typeof document !== "undefined" ? document.title : ""),
    selector: partial.selector,
    viewport: partial.viewport ?? getViewport(),
    mode: partial.mode,
    figmaUrl: partial.figmaUrl,
    note: partial.note,
    frameworkHint: partial.frameworkHint,
  };
}

export function listHistory(): HistoryRecord[] {
  if (typeof localStorage === "undefined") return [];
  return safeParse(localStorage.getItem(HISTORY_STORAGE_KEY));
}

export function appendHistory(record: HistoryRecord): HistoryRecord[] {
  const next = [...listHistory(), record];
  if (typeof localStorage !== "undefined") {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
  }
  return next;
}

export function clearHistory(): void {
  if (typeof localStorage === "undefined") return;
  localStorage.removeItem(HISTORY_STORAGE_KEY);
}

export function formatProvenanceMarkdown(record: HistoryRecord): string {
  return [
    `## Capture provenance`,
    ``,
    `- **URL:** ${record.pageUrl}`,
    `- **Title:** ${record.pageTitle}`,
    `- **Selector:** \`${record.selector}\``,
    `- **Viewport:** ${record.viewport.w}×${record.viewport.h} @${record.viewport.dpr}x`,
    `- **Mode:** ${record.mode}`,
    `- **Captured:** ${record.capturedAt}`,
    record.note ? `- **Note:** ${record.note}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}
