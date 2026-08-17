import type { JourneyClipboardPayload } from "./vaultTypes.js";

export interface WalkRoute {
  url: string;
  id?: string;
  label?: string;
}

export type WalkStepStatus = "pending" | "captured" | "failed" | "skipped";

export interface WalkStepState {
  url: string;
  id: string;
  label: string;
  status: WalkStepStatus;
  error?: string;
  updatedAt: string;
}

export interface WalkState {
  walkId: string;
  routes: WalkStepState[];
  index: number;
  updatedAt: string;
}

export function createWalkState(routes: WalkRoute[]): WalkState {
  if (!routes.length) {
    throw new Error("Walk requires at least one route");
  }
  const now = new Date().toISOString();
  return {
    walkId: crypto.randomUUID(),
    index: 0,
    updatedAt: now,
    routes: routes.map((r, i) => ({
      url: r.url,
      id: r.id ?? crypto.randomUUID(),
      label: r.label ?? `Screen ${i + 1}`,
      status: "pending",
      updatedAt: now,
    })),
  };
}

export function currentWalkStep(state: WalkState): WalkStepState | undefined {
  return state.routes[state.index];
}

export function markWalkCaptured(state: WalkState): WalkState {
  const step = state.routes[state.index];
  if (!step) return state;
  const routes = state.routes.map((r, i) =>
    i === state.index
      ? {
          ...r,
          status: "captured" as const,
          updatedAt: new Date().toISOString(),
        }
      : r,
  );
  return {
    ...state,
    routes,
    index: Math.min(state.index + 1, state.routes.length),
    updatedAt: new Date().toISOString(),
  };
}

export function markWalkFailed(state: WalkState, error: string): WalkState {
  const routes = state.routes.map((r, i) =>
    i === state.index
      ? {
          ...r,
          status: "failed" as const,
          error,
          updatedAt: new Date().toISOString(),
        }
      : r,
  );
  return {
    ...state,
    routes,
    index: Math.min(state.index + 1, state.routes.length),
    updatedAt: new Date().toISOString(),
  };
}

export function walkProgress(state: WalkState): {
  done: number;
  total: number;
  complete: boolean;
} {
  const done = state.routes.filter((r) => r.status === "captured").length;
  return {
    done,
    total: state.routes.length,
    complete: state.index >= state.routes.length,
  };
}

/** Payload shape used when CLI/page bridges append a walk capture into a journey. */
export type WalkCaptureResult = {
  label: string;
  pageUrl: string;
  payload: JourneyClipboardPayload;
};
