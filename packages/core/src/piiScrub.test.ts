import { afterEach, describe, expect, it } from "vitest";
import { PII_MASK_PRESETS, scrubPiiInSubtree } from "./piiScrub.js";

describe("scrubPiiInSubtree", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("masks password and email fields then restores", () => {
    document.body.innerHTML = `
      <form>
        <input id="pw" type="password" value="hunter2" />
        <input id="em" type="email" value="a@example.com" />
      </form>
    `;
    const session = scrubPiiInSubtree(document.body);
    expect((document.getElementById("pw") as HTMLInputElement).value).toBe(
      PII_MASK_PRESETS.password,
    );
    expect((document.getElementById("em") as HTMLInputElement).value).toBe(
      PII_MASK_PRESETS.email,
    );
    expect(session.report.maskedFields).toBe(2);
    session.restore();
    expect((document.getElementById("pw") as HTMLInputElement).value).toBe(
      "hunter2",
    );
    expect((document.getElementById("em") as HTMLInputElement).value).toBe(
      "a@example.com",
    );
  });

  it("masks card-like and email text nodes", () => {
    document.body.innerHTML = `<p id="t">Pay 4111 1111 1111 1111 to a@b.co</p>`;
    const session = scrubPiiInSubtree(document.body);
    const text = document.getElementById("t")!.textContent!;
    expect(text).toContain(PII_MASK_PRESETS.card);
    expect(text).toContain(PII_MASK_PRESETS.email);
    expect(session.report.maskedTextNodes).toBeGreaterThanOrEqual(1);
    session.restore();
    expect(document.getElementById("t")!.textContent).toContain("4111");
  });

  it("masks autocomplete cc and named secret fields", () => {
    document.body.innerHTML = `
      <input id="cc" autocomplete="cc-number" value="4242424242424242" />
      <input id="tok" name="api_token" value="sk_live_abcdefghijklmnop" />
    `;
    const session = scrubPiiInSubtree(document.body);
    expect(session.report.maskedFields).toBe(2);
    expect((document.getElementById("cc") as HTMLInputElement).value).toBe(
      PII_MASK_PRESETS.card,
    );
    session.restore();
  });
});
