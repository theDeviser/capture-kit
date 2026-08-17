import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { Command } from "commander";
import {
  authStatusMessage,
  resolveAccessToken,
  writeCredentials,
} from "./auth.js";
import {
  loadBatchState,
  mergeResume,
  parseManifest,
  parseSitemapXml,
  saveBatchState,
  type BatchRoute,
} from "./batch.js";
import { appendCliHistory } from "./history.js";
import { pollUntilComplete, requestCaptureTarget } from "./mcp.js";
import { BATCH_STATE_PATH, CREDENTIALS_PATH } from "./paths.js";
import { captureWithPlaywright } from "./playwrightCapture.js";
import { installSkills, type SkillTarget } from "./skill.js";
import {
  createWalkState,
  markWalkCaptured,
  markWalkFailed,
  walkProgress,
} from "@canvaskit/core";

export function createProgram(): Command {
  const program = new Command();
  program
    .name("canvaskit")
    .description(
      "Capture Kit CLI — Mode A open, Mode B file/batch, skill install, auth",
    )
    .version("0.1.0");

  program
    .command("auth")
    .description(
      "Store Figma MCP access token under ~/.canvaskit/credentials.json",
    )
    .option("--token <token>", "Access token (or set FIGMA_ACCESS_TOKEN)")
    .option("--status", "Print auth status only")
    .action((opts: { token?: string; status?: boolean }) => {
      if (opts.status) {
        console.log(authStatusMessage());
        return;
      }
      const token = opts.token || process.env.FIGMA_ACCESS_TOKEN;
      if (!token) {
        console.error(authStatusMessage());
        process.exitCode = 1;
        return;
      }
      writeCredentials({
        accessToken: token,
        note: "Stored by canvaskit auth. Prefer env FIGMA_ACCESS_TOKEN in CI.",
      });
      console.log(`Wrote credentials → ${CREDENTIALS_PATH}`);
    });

  const skill = program.command("skill").description("Agent skill helpers");
  skill
    .command("install")
    .description("Write SKILL.md into Cursor or Claude skills folders")
    .option("--cursor", "Install Cursor skill only")
    .option("--claude", "Install Claude Code skill only")
    .option("--all", "Install both (default if no target flag)")
    .option("--global", "Install under home directory")
    .option("--project", "Install under current project")
    .action(
      (opts: {
        cursor?: boolean;
        claude?: boolean;
        all?: boolean;
        global?: boolean;
        project?: boolean;
      }) => {
        const targets: SkillTarget[] = [];
        if (opts.all || (!opts.cursor && !opts.claude)) {
          targets.push("cursor", "claude");
        } else {
          if (opts.cursor) targets.push("cursor");
          if (opts.claude) targets.push("claude");
        }
        const scope: "global" | "project" = opts.global ? "global" : "project";
        const results = installSkills(targets, scope);
        for (const r of results) {
          console.log(`Installed ${r.target} skill → ${r.dest}`);
        }
      },
    );

  program
    .command("open")
    .description(
      "Open a URL in headed Chromium and run Mode A (clipboard) capture",
    )
    .argument("<url>", "Page URL to capture")
    .option("-s, --selector <css>", "CSS selector", "body")
    .option("--delay <ms>", "Delay before capture", "1500")
    .option("--keep-open", "Leave browser open")
    .action(
      async (
        url: string,
        opts: { selector: string; delay: string; keepOpen?: boolean },
      ) => {
        const captureId = `clip-${crypto.randomUUID()}`;
        console.log(`[canvaskit] Mode A open ${url} captureId=${captureId}`);
        await captureWithPlaywright({
          url,
          captureId,
          selector: opts.selector,
          delayMs: Number(opts.delay) || 1500,
          headed: true,
          keepOpen: opts.keepOpen,
        });
        appendCliHistory({
          selector: opts.selector,
          mode: "clipboard",
          pageUrl: url,
          pageTitle: url,
          note: "cli-open",
        });
        console.log(
          "[canvaskit] Capture triggered. Paste into Figma with ⌘V / Ctrl+V if clipboard mode succeeded.",
        );
      },
    );

  program
    .command("file")
    .description(
      "Mode B — capture URL into a Figma file (MCP generate_figma_design)",
    )
    .argument("<url>", "Page URL")
    .requiredOption("-f, --file <fileKey>", "Figma file key")
    .option("-n, --node <nodeId>", "Optional node id")
    .option("-s, --selector <css>", "CSS selector", "body")
    .option("--delay <ms>", "Delay before capture", "1500")
    .option("--capture-id <id>", "Skip MCP request; use existing captureId")
    .option("--endpoint <url>", "Submit endpoint (with --capture-id)")
    .option("--no-poll", "Do not poll for completion")
    .action(
      async (
        url: string,
        opts: {
          file: string;
          node?: string;
          selector: string;
          delay: string;
          captureId?: string;
          endpoint?: string;
          poll?: boolean;
        },
      ) => {
        let captureId = opts.captureId;
        let endpoint = opts.endpoint;
        if (!captureId) {
          if (!resolveAccessToken()) {
            console.error(authStatusMessage());
            process.exitCode = 1;
            return;
          }
          console.log(
            `[canvaskit] Requesting capture target for file=${opts.file}`,
          );
          const target = await requestCaptureTarget({
            fileKey: opts.file,
            nodeId: opts.node,
          });
          captureId = target.captureId;
          endpoint = target.endpoint;
          console.log(`[canvaskit] captureId=${captureId}`);
        }
        await captureWithPlaywright({
          url,
          captureId: captureId!,
          endpoint,
          selector: opts.selector,
          delayMs: Number(opts.delay) || 1500,
          headed: false,
        });
        appendCliHistory({
          selector: opts.selector,
          mode: "file",
          pageUrl: url,
          pageTitle: url,
          note: "cli-file",
        });
        if (opts.poll === false) {
          console.log("[canvaskit] Submitted (no poll).");
          return;
        }
        console.log("[canvaskit] Polling…");
        const result = await pollUntilComplete(captureId!);
        if (result.figmaUrl) console.log(result.figmaUrl);
        else console.log(`[canvaskit] status=${result.status}`);
      },
    );

  program
    .command("batch")
    .description(
      "Batch Mode B captures from manifest, sitemap, or inline routes",
    )
    .option("-f, --file <fileKey>", "Figma file key")
    .option("--manifest <path>", "routes.json manifest")
    .option("--sitemap <url>", "sitemap.xml URL")
    .option("--base-url <url>", "Base URL for --routes")
    .option("--routes <list>", "Comma-separated paths e.g. /,/a,/b")
    .option("--force", "Recapture completed entries", false)
    .option("--concurrency <n>", "Reserved (currently serial = 1)", "1")
    .action(
      async (opts: {
        file?: string;
        manifest?: string;
        sitemap?: string;
        baseUrl?: string;
        routes?: string;
        force?: boolean;
        concurrency?: string;
      }) => {
        let routes: BatchRoute[] = [];
        let fileKey = opts.file;

        if (opts.manifest) {
          const raw = readFileSync(resolve(opts.manifest), "utf8");
          const man = parseManifest(raw);
          routes = man.routes;
          fileKey = fileKey ?? man.fileKey;
        } else if (opts.sitemap) {
          const res = await fetch(opts.sitemap);
          if (!res.ok) throw new Error(`Sitemap fetch failed: ${res.status}`);
          const xml = await res.text();
          const urls = parseSitemapXml(xml, opts.baseUrl ?? opts.sitemap);
          routes = urls.map((url) => ({ url }));
        } else if (opts.routes && opts.baseUrl) {
          const base = opts.baseUrl.replace(/\/$/, "");
          routes = opts.routes.split(",").map((p) => {
            const trimmed = p.trim();
            const path = trimmed.startsWith("http")
              ? trimmed
              : `${base}${trimmed.startsWith("/") ? "" : "/"}${trimmed}`;
            return { url: path };
          });
        } else {
          console.error(
            "Provide --manifest, or --sitemap, or --base-url with --routes",
          );
          process.exitCode = 1;
          return;
        }

        if (!fileKey) {
          console.error("Missing --file <fileKey>");
          process.exitCode = 1;
          return;
        }

        if (!resolveAccessToken()) {
          console.error(authStatusMessage());
          process.exitCode = 1;
          return;
        }

        const existing = loadBatchState();
        const state = mergeResume(existing, routes, fileKey, opts.force);
        saveBatchState(state);
        console.log(
          `[canvaskit] Batch job ${state.jobId} — ${state.entries.length} routes (state: ${BATCH_STATE_PATH})`,
        );

        for (const entry of state.entries) {
          if (entry.status === "completed") {
            console.log(`[skip] ${entry.url}`);
            continue;
          }
          try {
            console.log(`[run] ${entry.url}`);
            const target = await requestCaptureTarget({ fileKey });
            await captureWithPlaywright({
              url: entry.url,
              captureId: target.captureId,
              endpoint: target.endpoint,
              selector: "body",
              headed: false,
            });
            const poll = await pollUntilComplete(target.captureId);
            entry.status = "completed";
            entry.figmaUrl = poll.figmaUrl;
            entry.updatedAt = new Date().toISOString();
            appendCliHistory({
              selector: "body",
              mode: "file",
              pageUrl: entry.url,
              pageTitle: entry.url,
              figmaUrl: poll.figmaUrl,
              note: "cli-batch",
            });
            if (poll.figmaUrl) console.log(poll.figmaUrl);
          } catch (e) {
            entry.status = "failed";
            entry.error = e instanceof Error ? e.message : String(e);
            entry.updatedAt = new Date().toISOString();
            console.error(`[fail] ${entry.url}: ${entry.error}`);
          }
          state.updatedAt = new Date().toISOString();
          saveBatchState(state);
        }
        const done = state.entries.filter((e) => e.status === "completed")
          .length;
        console.log(`[canvaskit] Done ${done}/${state.entries.length}`);
      },
    );

  program
    .command("walk")
    .description(
      "Guided auto-walk: Mode A capture each route into the page journey vault",
    )
    .option("--manifest <path>", "routes.json manifest")
    .option("--base-url <url>", "Base URL for --routes")
    .option("--routes <list>", "Comma-separated paths")
    .option("--delay <ms>", "Delay before each capture", "1500")
    .option("--headed", "Show browser", false)
    .action(
      async (opts: {
        manifest?: string;
        baseUrl?: string;
        routes?: string;
        delay?: string;
        headed?: boolean;
      }) => {
        let urls: { url: string; label?: string }[] = [];
        if (opts.manifest) {
          const man = parseManifest(
            readFileSync(resolve(opts.manifest), "utf8"),
          );
          urls = man.routes.map((r, i) => ({
            url: r.url,
            label: `Screen ${i + 1}`,
          }));
        } else if (opts.routes && opts.baseUrl) {
          const base = opts.baseUrl.replace(/\/$/, "");
          urls = opts.routes.split(",").map((p, i) => {
            const trimmed = p.trim();
            const url = trimmed.startsWith("http")
              ? trimmed
              : `${base}${trimmed.startsWith("/") ? "" : "/"}${trimmed}`;
            return { url, label: `Screen ${i + 1}` };
          });
        } else {
          console.error("Provide --manifest or --base-url with --routes");
          process.exitCode = 1;
          return;
        }

        let walk = createWalkState(urls);
        console.log(
          `[canvaskit] Walk ${walk.walkId} — ${walk.routes.length} routes → journey vault on each page`,
        );

        for (let i = 0; i < walk.routes.length; i++) {
          const step = walk.routes[i]!;
          console.log(
            `[walk ${i + 1}/${walk.routes.length}] ${step.label} ${step.url}`,
          );
          try {
            const result = await captureWithPlaywright({
              url: step.url,
              captureId: `walk-${step.id}`,
              selector: "body",
              delayMs: Number(opts.delay) || 1500,
              headed: Boolean(opts.headed),
              journeyLabel: step.label,
            });
            walk = markWalkCaptured(walk);
            appendCliHistory({
              selector: "body",
              mode: "clipboard",
              pageUrl: step.url,
              pageTitle: step.label,
              note: "cli-walk",
            });
            console.log(
              `[ok] Captured step ${i + 1}/${walk.routes.length}` +
                (result.vaultStepCount != null
                  ? ` (vault steps=${result.vaultStepCount})`
                  : result.htmlB64
                    ? " (clipboard HTML intercepted)"
                    : " (no HTML intercepted — check Figma toolbar)"),
            );
          } catch (e) {
            const msg = e instanceof Error ? e.message : String(e);
            walk = markWalkFailed(walk, msg);
            console.error(`[fail] ${step.url}: ${msg}`);
          }
        }
        const prog = walkProgress(walk);
        console.log(
          `[canvaskit] Walk done ${prog.done}/${prog.total}. Open Journey on the last origin to Compose / Paste next.`,
        );
      },
    );

  return program;
}

export async function run(argv = process.argv): Promise<void> {
  const program = createProgram();
  await program.parseAsync(argv);
}
