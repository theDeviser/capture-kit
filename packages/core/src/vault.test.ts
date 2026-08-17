import { afterEach, describe, expect, it } from "vitest";
import {
  addStepToJourney,
  clearAllJourneys,
  ensureActiveJourney,
  getActiveJourney,
  removeStep,
  reorderStep,
  selectedSteps,
  setStepSelected,
} from "../src/vault.js";
import { JOURNEY_SOFT_CAP, JOURNEY_STORAGE_KEY } from "../src/vaultTypes.js";

afterEach(() => {
  localStorage.removeItem(JOURNEY_STORAGE_KEY);
});

const emptyPayload = { byMimeType: { "text/plain": btoa("figma-blob") } };

describe("journey vault", () => {
  it("appends ordered steps and enforces soft cap", () => {
    const j = ensureActiveJourney("Checkout");
    expect(j.name).toBe("Checkout");
    addStepToJourney(j.id, {
      selector: "*",
      captureKind: "entire",
      payload: emptyPayload,
    });
    addStepToJourney(j.id, {
      selector: "#btn",
      captureKind: "component",
      payload: emptyPayload,
    });
    const again = getActiveJourney()!;
    expect(again.steps).toHaveLength(2);
    expect(again.steps[0]?.order).toBe(0);
    expect(again.steps[1]?.captureKind).toBe("component");

    for (let i = 2; i < JOURNEY_SOFT_CAP; i++) {
      addStepToJourney(j.id, {
        selector: "*",
        captureKind: "entire",
        payload: emptyPayload,
      });
    }
    expect(() =>
      addStepToJourney(j.id, {
        selector: "*",
        captureKind: "entire",
        payload: emptyPayload,
      }),
    ).toThrow(/soft cap/i);
  });

  it("supports reorder, deselect, and remove", () => {
    const j = ensureActiveJourney("Flow");
    addStepToJourney(j.id, {
      selector: "a",
      captureKind: "entire",
      payload: emptyPayload,
      label: "A",
    });
    addStepToJourney(j.id, {
      selector: "b",
      captureKind: "entire",
      payload: emptyPayload,
      label: "B",
    });
    let cur = getActiveJourney()!;
    const idB = cur.steps.find((s) => s.label === "B")!.id;
    cur = reorderStep(j.id, idB, -1);
    expect(cur.steps[0]?.label).toBe("B");
    expect(cur.steps[1]?.label).toBe("A");
    cur = setStepSelected(j.id, cur.steps[0]!.id, false);
    expect(selectedSteps(cur)).toHaveLength(1);
    cur = removeStep(j.id, cur.steps[1]!.id);
    expect(cur.steps).toHaveLength(1);
    clearAllJourneys();
    expect(ensureActiveJourney().steps).toHaveLength(0);
  });
});
