import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  initBatchState,
  mergeResume,
  parseManifest,
  parseSitemapXml,
} from "../src/batch.js";
import { installSkill, resolveInstallDir } from "../src/skill.js";
import { createProgram } from "../src/cli.js";
import { authStatusMessage } from "../src/auth.js";

const temps: string[] = [];

afterEach(() => {
  for (const t of temps.splice(0)) {
    try {
      rmSync(t, { recursive: true, force: true });
    } catch {
      /* ignore */
    }
  }
});

describe("batch helpers", () => {
  it("parses manifest", () => {
    const man = parseManifest(
      JSON.stringify({ routes: [{ url: "http://localhost:3000/" }] }),
    );
    expect(man.routes).toHaveLength(1);
  });

  it("parses sitemap locs with origin filter", () => {
    const xml = `<?xml version="1.0"?>
    <urlset>
      <url><loc>http://localhost:3000/a</loc></url>
      <url><loc>https://other.test/b</loc></url>
    </urlset>`;
    expect(parseSitemapXml(xml, "http://localhost:3000")).toEqual([
      "http://localhost:3000/a",
    ]);
  });

  it("resumes completed entries", () => {
    const first = initBatchState([
      { url: "http://x/a" },
      { url: "http://x/b" },
    ]);
    first.entries[0]!.status = "completed";
    const next = mergeResume(first, [
      { url: "http://x/a" },
      { url: "http://x/b" },
    ]);
    expect(next.entries[0]!.status).toBe("completed");
    expect(next.entries[1]!.status).toBe("pending");
  });
});

describe("skill install", () => {
  it("writes SKILL.md under project .cursor/skills", () => {
    const cwd = mkdtempSync(join(tmpdir(), "ck-skill-"));
    temps.push(cwd);
    const { dest } = installSkill("cursor", "project", cwd);
    expect(dest).toBe(
      join(cwd, ".cursor", "skills", "capture-kit", "SKILL.md"),
    );
    expect(readFileSync(dest, "utf8")).toContain("Capture Kit");
    expect(resolveInstallDir("claude", "project", cwd)).toContain(".claude");
  });
});

describe("auth status", () => {
  it("returns a helpful message string", () => {
    expect(authStatusMessage().length).toBeGreaterThan(10);
  });
});

describe("cli help", () => {
  it("exposes open/file/batch/skill/auth", () => {
    const program = createProgram();
    const names = program.commands.map((c) => c.name());
    expect(names).toEqual(
      expect.arrayContaining([
        "auth",
        "skill",
        "open",
        "file",
        "batch",
        "walk",
      ]),
    );
  });
});
