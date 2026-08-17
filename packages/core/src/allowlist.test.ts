import { describe, expect, it } from "vitest";
import { isAllowlistedHost } from "../src/allowlist.js";

describe("isAllowlistedHost", () => {
  it("allows localhost and 127.0.0.1", () => {
    expect(isAllowlistedHost("localhost")).toBe(true);
    expect(isAllowlistedHost("127.0.0.1")).toBe(true);
  });

  it("allows *.local and private LAN", () => {
    expect(isAllowlistedHost("app.local")).toBe(true);
    expect(isAllowlistedHost("10.0.0.5")).toBe(true);
    expect(isAllowlistedHost("192.168.1.10")).toBe(true);
    expect(isAllowlistedHost("172.16.0.2")).toBe(true);
  });

  it("denies public hosts by default", () => {
    expect(isAllowlistedHost("example.com")).toBe(false);
    expect(isAllowlistedHost("8.8.8.8")).toBe(false);
  });

  it("honors custom allowlist patterns and force", () => {
    expect(
      isAllowlistedHost("staging.acme.com", {
        allowlist: ["*.acme.com"],
      }),
    ).toBe(true);
    expect(
      isAllowlistedHost("example.com", { force: true }),
    ).toBe(true);
  });
});
