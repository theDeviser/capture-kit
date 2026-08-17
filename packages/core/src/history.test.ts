import { afterEach, describe, expect, it } from "vitest";
import {
  appendHistory,
  clearHistory,
  createHistoryRecord,
  formatProvenanceMarkdown,
  listHistory,
} from "../src/history.js";
import { HISTORY_STORAGE_KEY } from "../src/constants.js";

afterEach(() => {
  localStorage.removeItem(HISTORY_STORAGE_KEY);
});

describe("history", () => {
  it("appends Mode C records with required schema fields", () => {
    const record = createHistoryRecord({
      selector: "*",
      mode: "clipboard",
      pageUrl: "http://localhost:5173/",
      pageTitle: "Demo",
      viewport: { w: 1280, h: 720, dpr: 2 },
    });
    expect(record.id).toBeTruthy();
    expect(record.capturedAt).toMatch(/^\d{4}-/);
    appendHistory(record);
    const listed = listHistory();
    expect(listed).toHaveLength(1);
    expect(listed[0]).toMatchObject({
      selector: "*",
      mode: "clipboard",
      pageUrl: "http://localhost:5173/",
      pageTitle: "Demo",
    });
  });

  it("clears history and formats provenance markdown", () => {
    const record = createHistoryRecord({
      selector: "#main",
      mode: "clipboard",
      pageUrl: "http://localhost/",
      pageTitle: "T",
      viewport: { w: 1, h: 1, dpr: 1 },
    });
    appendHistory(record);
    const md = formatProvenanceMarkdown(record);
    expect(md).toContain("http://localhost/");
    expect(md).toContain("`#main`");
    clearHistory();
    expect(listHistory()).toHaveLength(0);
  });
});
