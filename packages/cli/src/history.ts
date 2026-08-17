import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { createHistoryRecord, type HistoryRecord } from "@canvaskit/core";
import { HISTORY_PATH } from "./paths.js";

function ensureHistoryFile(): void {
  mkdirSync(dirname(HISTORY_PATH), { recursive: true });
}

export function listCliHistory(): HistoryRecord[] {
  if (!existsSync(HISTORY_PATH)) return [];
  try {
    const data = JSON.parse(readFileSync(HISTORY_PATH, "utf8")) as unknown;
    return Array.isArray(data) ? (data as HistoryRecord[]) : [];
  } catch {
    return [];
  }
}

export function appendCliHistory(
  partial: Parameters<typeof createHistoryRecord>[0],
): HistoryRecord {
  ensureHistoryFile();
  const record = createHistoryRecord({
    ...partial,
    pageUrl: partial.pageUrl ?? "",
    pageTitle: partial.pageTitle ?? "",
  });
  const next = [...listCliHistory(), record];
  writeFileSync(HISTORY_PATH, JSON.stringify(next, null, 2), "utf8");
  return record;
}
