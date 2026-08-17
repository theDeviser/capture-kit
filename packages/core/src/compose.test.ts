import { describe, expect, it } from "vitest";
import { composeJourneyPayload } from "../src/compose.js";
import type { JourneyStep } from "../src/vaultTypes.js";

function step(label: string, html: string): JourneyStep {
  return {
    id: crypto.randomUUID(),
    order: 0,
    label,
    pageUrl: "http://localhost/",
    pageTitle: "t",
    selector: "body",
    viewport: { w: 800, h: 600, dpr: 1 },
    timestamp: new Date().toISOString(),
    captureKind: "entire",
    selected: true,
    payload: {
      byMimeType: {
        "text/html": btoa(`<div data-h2d="1">${html}</div>`),
      },
    },
  };
}

describe("composeJourneyPayload", () => {
  it("rejects empty", () => {
    expect(() => composeJourneyPayload([])).toThrow(/No steps/);
  });

  it("returns single step unchanged", () => {
    const s = step("A", "one");
    expect(composeJourneyPayload([s])).toEqual(s.payload);
  });

  it("merges N steps and keeps Figma marker", () => {
    const payload = composeJourneyPayload([
      step("A", "one"),
      step("B", "two"),
      step("C", "three"),
    ]);
    const html = atob(payload.byMimeType["text/html"]!);
    expect(html).toContain("data-h2d");
    expect(html).toContain('data-canvaskit-compose="true"');
    expect(html).toContain("one");
    expect(html).toContain("three");
  });

  it("rejects non-Figma payloads", () => {
    const bad = step("x", "y");
    bad.payload = { byMimeType: { "text/html": btoa("<p>no marker</p>") } };
    expect(() => composeJourneyPayload([bad])).toThrow(/Figma paste payload/);
  });
});
