import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { BATCH_STATE_PATH } from "./paths.js";

export interface BatchRoute {
  url: string;
  id?: string;
}

export interface BatchManifest {
  routes: BatchRoute[];
  fileKey?: string;
}

export interface BatchStateEntry {
  url: string;
  id: string;
  status: "pending" | "completed" | "failed";
  figmaUrl?: string;
  error?: string;
  updatedAt: string;
}

export interface BatchState {
  jobId: string;
  fileKey?: string;
  entries: BatchStateEntry[];
  updatedAt: string;
}

export function parseManifest(raw: string): BatchManifest {
  const data = JSON.parse(raw) as unknown;
  if (
    data &&
    typeof data === "object" &&
    Array.isArray((data as BatchManifest).routes)
  ) {
    return data as BatchManifest;
  }
  throw new Error(
    'Invalid manifest: expected JSON { "routes": [{ "url": "..." }] }',
  );
}

export function loadBatchState(path = BATCH_STATE_PATH): BatchState | null {
  if (!existsSync(path)) return null;
  try {
    return JSON.parse(readFileSync(path, "utf8")) as BatchState;
  } catch {
    return null;
  }
}

export function saveBatchState(state: BatchState, path = BATCH_STATE_PATH): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(state, null, 2), "utf8");
}

export function initBatchState(
  routes: BatchRoute[],
  fileKey?: string,
): BatchState {
  return {
    jobId: crypto.randomUUID(),
    fileKey,
    updatedAt: new Date().toISOString(),
    entries: routes.map((r) => ({
      url: r.url,
      id: r.id ?? crypto.randomUUID(),
      status: "pending" as const,
      updatedAt: new Date().toISOString(),
    })),
  };
}

export function mergeResume(
  existing: BatchState | null,
  routes: BatchRoute[],
  fileKey?: string,
  force = false,
): BatchState {
  if (!existing || force) return initBatchState(routes, fileKey);
  const byUrl = new Map(existing.entries.map((e) => [e.url, e]));
  const entries: BatchStateEntry[] = routes.map((r) => {
    const prev = byUrl.get(r.url);
    if (prev && prev.status === "completed" && !force) return prev;
    return {
      url: r.url,
      id: r.id ?? prev?.id ?? crypto.randomUUID(),
      status: "pending",
      updatedAt: new Date().toISOString(),
    };
  });
  return {
    jobId: existing.jobId,
    fileKey: fileKey ?? existing.fileKey,
    entries,
    updatedAt: new Date().toISOString(),
  };
}

/** Extract <loc> URLs from a sitemap XML string (same-origin filter optional). */
export function parseSitemapXml(
  xml: string,
  originFilter?: string,
): string[] {
  const locs = [...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map((m) =>
    m[1]!.trim(),
  );
  if (!originFilter) return locs;
  const origin = new URL(originFilter).origin;
  return locs.filter((u) => {
    try {
      return new URL(u).origin === origin;
    } catch {
      return false;
    }
  });
}
