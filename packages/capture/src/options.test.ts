import { describe, expect, it } from "vitest";
import { matchesHotkey, parseHotkey } from "../src/options.js";

describe("hotkey", () => {
  it("parses Alt+Shift+C and never matches plain Ctrl/Cmd+C", () => {
    expect(parseHotkey("Alt+Shift+C")).toEqual({
      alt: true,
      shift: true,
      meta: false,
      ctrl: false,
      key: "c",
    });
    const plainCopy = {
      key: "c",
      altKey: false,
      shiftKey: false,
      metaKey: true,
      ctrlKey: false,
      code: "KeyC",
    } as KeyboardEvent;
    expect(matchesHotkey(plainCopy, "Alt+Shift+C")).toBe(false);

    const intended = {
      key: "c",
      altKey: true,
      shiftKey: true,
      metaKey: false,
      ctrlKey: false,
      code: "KeyC",
    } as KeyboardEvent;
    expect(matchesHotkey(intended, "Alt+Shift+C")).toBe(true);
  });
});
