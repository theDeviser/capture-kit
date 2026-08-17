import { afterEach, describe, expect, it, vi } from "vitest";
import { shouldActivateKit } from "../src/prodGate.js";

describe("shouldActivateKit", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("is active outside production by default", () => {
    vi.stubEnv("NODE_ENV", "development");
    expect(shouldActivateKit()).toBe(true);
  });

  it("no-ops in production unless force or CANVAS_CAPTURE", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("CANVAS_CAPTURE", "");
    expect(shouldActivateKit()).toBe(false);
    expect(shouldActivateKit({ force: true })).toBe(true);
    vi.stubEnv("CANVAS_CAPTURE", "1");
    expect(shouldActivateKit()).toBe(true);
  });
});
