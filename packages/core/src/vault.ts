import { getViewport } from "./history.js";
import {
  JOURNEY_SOFT_CAP,
  JOURNEY_STORAGE_KEY,
  type CaptureKind,
  type Journey,
  type JourneyClipboardPayload,
  type JourneyStep,
} from "./vaultTypes.js";

function loadAll(): Journey[] {
  if (typeof localStorage === "undefined") return [];
  try {
    const raw = localStorage.getItem(JOURNEY_STORAGE_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw) as unknown;
    return Array.isArray(data) ? (data as Journey[]) : [];
  } catch {
    return [];
  }
}

function saveAll(journeys: Journey[]): void {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(JOURNEY_STORAGE_KEY, JSON.stringify(journeys));
  } catch (err) {
    const name = err instanceof DOMException ? err.name : "";
    if (name === "QuotaExceededError" || /quota/i.test(String(err))) {
      throw Object.assign(
        new Error(
          "Journey vault is full (browser storage quota). Drop steps or clear the journey.",
        ),
        { code: "vault-quota" as const, cause: err },
      );
    }
    throw err;
  }
}

export function listJourneys(): Journey[] {
  return loadAll();
}

export function getJourney(id: string): Journey | undefined {
  return loadAll().find((j) => j.id === id);
}

export function getActiveJourney(): Journey | undefined {
  const all = loadAll();
  return all[0];
}

export function ensureActiveJourney(name = "Untitled journey"): Journey {
  const existing = getActiveJourney();
  if (existing) return existing;
  const now = new Date().toISOString();
  const journey: Journey = {
    id: crypto.randomUUID(),
    name,
    createdAt: now,
    updatedAt: now,
    steps: [],
  };
  saveAll([journey, ...loadAll()]);
  return journey;
}

export function renameJourney(id: string, name: string): Journey {
  const all = loadAll();
  const j = all.find((x) => x.id === id);
  if (!j) throw new Error("Journey not found");
  j.name = name.trim() || j.name;
  j.updatedAt = new Date().toISOString();
  saveAll(all);
  return j;
}

export function clearJourney(id: string): void {
  saveAll(loadAll().filter((j) => j.id !== id));
}

export function clearAllJourneys(): void {
  if (typeof localStorage === "undefined") return;
  localStorage.removeItem(JOURNEY_STORAGE_KEY);
}

export function addStepToJourney(
  journeyId: string,
  input: {
    label?: string;
    selector: string;
    captureKind: CaptureKind;
    payload: JourneyClipboardPayload;
    previewDataUrl?: string;
  },
): Journey {
  const all = loadAll();
  const j = all.find((x) => x.id === journeyId);
  if (!j) throw new Error("Journey not found");
  if (j.steps.length >= JOURNEY_SOFT_CAP) {
    throw Object.assign(
      new Error(`Journey soft cap of ${JOURNEY_SOFT_CAP} steps reached`),
      { code: "vault-full" },
    );
  }
  const step: JourneyStep = {
    id: crypto.randomUUID(),
    order: j.steps.length,
    label:
      input.label ||
      (input.captureKind === "entire"
        ? `Screen ${j.steps.length + 1}`
        : `Component ${j.steps.length + 1}`),
    pageUrl: typeof window !== "undefined" ? window.location.href : "",
    pageTitle: typeof document !== "undefined" ? document.title : "",
    selector: input.selector,
    viewport: getViewport(),
    timestamp: new Date().toISOString(),
    captureKind: input.captureKind,
    selected: true,
    payload: input.payload,
    previewDataUrl: input.previewDataUrl,
  };
  j.steps.push(step);
  j.updatedAt = new Date().toISOString();
  saveAll(all);
  return j;
}

export function updateJourneySteps(
  journeyId: string,
  mutate: (steps: JourneyStep[]) => JourneyStep[],
): Journey {
  const all = loadAll();
  const j = all.find((x) => x.id === journeyId);
  if (!j) throw new Error("Journey not found");
  j.steps = mutate(j.steps).map((s, i) => ({ ...s, order: i }));
  j.updatedAt = new Date().toISOString();
  saveAll(all);
  return j;
}

export function reorderStep(journeyId: string, stepId: string, direction: -1 | 1): Journey {
  return updateJourneySteps(journeyId, (steps) => {
    const i = steps.findIndex((s) => s.id === stepId);
    if (i < 0) return steps;
    const j = i + direction;
    if (j < 0 || j >= steps.length) return steps;
    const next = steps.slice();
    const tmp = next[i]!;
    next[i] = next[j]!;
    next[j] = tmp;
    return next;
  });
}

export function setStepSelected(journeyId: string, stepId: string, selected: boolean): Journey {
  return updateJourneySteps(journeyId, (steps) =>
    steps.map((s) => (s.id === stepId ? { ...s, selected } : s)),
  );
}

export function renameStep(journeyId: string, stepId: string, label: string): Journey {
  return updateJourneySteps(journeyId, (steps) =>
    steps.map((s) => (s.id === stepId ? { ...s, label: label.trim() || s.label } : s)),
  );
}

export function removeStep(journeyId: string, stepId: string): Journey {
  return updateJourneySteps(journeyId, (steps) => steps.filter((s) => s.id !== stepId));
}

export function selectedSteps(journey: Journey): JourneyStep[] {
  return journey.steps.filter((s) => s.selected).sort((a, b) => a.order - b.order);
}
