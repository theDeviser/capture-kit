import { FIGMA_CAPTURE_SCRIPT_URL } from "./paths.js";

export interface PlaywrightCaptureOpts {
  url: string;
  captureId: string;
  endpoint?: string;
  selector?: string;
  delayMs?: number;
  headed?: boolean;
  keepOpen?: boolean;
  /** When set, append captured HTML into page localStorage journey vault. */
  journeyLabel?: string;
}

export interface PlaywrightCaptureResult {
  htmlB64?: string;
  vaultStepCount?: number;
}

async function loadPlaywright() {
  try {
    return await import("playwright");
  } catch {
    throw new Error(
      "Playwright is required for open/file/batch/walk. Install with: pnpm add -D playwright && npx playwright install chromium",
    );
  }
}

/**
 * Open URL, strip CSP, inject hosted capture.js, call captureForDesign.
 * Never vendors capture.js.
 */
export async function captureWithPlaywright(
  opts: PlaywrightCaptureOpts,
): Promise<PlaywrightCaptureResult> {
  const { chromium } = await loadPlaywright();
  const browser = await chromium.launch({ headless: opts.headed === false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.route("**/*", async (route) => {
    const response = await route.fetch();
    const headers = { ...response.headers() };
    delete headers["content-security-policy"];
    delete headers["content-security-policy-report-only"];
    await route.fulfill({ response, headers });
  });

  await page.goto(opts.url, { waitUntil: "networkidle", timeout: 60_000 });
  await page.waitForTimeout(opts.delayMs ?? 1500);

  const scriptRes = await context.request.get(FIGMA_CAPTURE_SCRIPT_URL);
  if (!scriptRes.ok()) {
    throw new Error(`Failed to fetch capture.js (${scriptRes.status()})`);
  }
  const scriptText = await scriptRes.text();
  await page.addScriptTag({ content: scriptText });

  await page.waitForFunction(
    () =>
      Boolean(
        (globalThis as unknown as { figma?: { captureForDesign?: unknown } })
          .figma?.captureForDesign,
      ),
    { timeout: 15_000 },
  );

  await page.evaluate(() => {
    const g = globalThis as unknown as {
      __ckHtmlB64?: string;
      navigator: {
        clipboard?: {
          write: (items: unknown) => Promise<void>;
        };
      };
    };
    g.__ckHtmlB64 = undefined;
    const clip = g.navigator.clipboard;
    if (!clip?.write) return;
    const original = clip.write.bind(clip);
    clip.write = async (items: unknown) => {
      try {
        const list = items as Array<{
          types: string[];
          getType: (t: string) => Promise<Blob>;
        }>;
        for (const item of list) {
          if (item.types.includes("text/html")) {
            const blob = await item.getType("text/html");
            const buf = await blob.arrayBuffer();
            const bytes = new Uint8Array(buf);
            let binary = "";
            for (let i = 0; i < bytes.length; i++)
              binary += String.fromCharCode(bytes[i]!);
            g.__ckHtmlB64 = btoa(binary);
          }
        }
      } catch {
        /* ignore */
      }
      return original(items);
    };
  });

  const captureId = opts.captureId;
  const endpoint = opts.endpoint;
  const selector = opts.selector ?? "body";

  void page.evaluate(
    ({ captureId, endpoint, selector }) => {
      const g = globalThis as unknown as {
        figma: {
          captureForDesign: (o: {
            captureId: string;
            endpoint?: string;
            selector?: string;
          }) => unknown;
        };
      };
      return g.figma.captureForDesign({
        captureId,
        ...(endpoint ? { endpoint } : {}),
        selector,
      });
    },
    { captureId, endpoint, selector },
  );

  // Wait for clipboard intercept (Mode A)
  await page
    .waitForFunction(
      () =>
        Boolean(
          (globalThis as unknown as { __ckHtmlB64?: string }).__ckHtmlB64,
        ),
      { timeout: 20_000 },
    )
    .catch(() => undefined);

  const htmlB64 = await page.evaluate(
    () => (globalThis as unknown as { __ckHtmlB64?: string }).__ckHtmlB64,
  );

  let vaultStepCount: number | undefined;
  if (htmlB64 && opts.journeyLabel) {
    vaultStepCount = await page.evaluate(
      ({ htmlB64, label, pageUrl }) => {
        const KEY = "canvaskit:journey-vault";
        const ls = (
          globalThis as unknown as {
            localStorage: {
              getItem: (k: string) => string | null;
              setItem: (k: string, v: string) => void;
            };
          }
        ).localStorage;
        const doc = (
          globalThis as unknown as { document: { title: string } }
        ).document;
        const win = globalThis as unknown as {
          innerWidth: number;
          innerHeight: number;
          devicePixelRatio?: number;
        };
        const cryptoApi = (
          globalThis as unknown as { crypto: { randomUUID: () => string } }
        ).crypto;
        type Journey = {
          id: string;
          name: string;
          createdAt: string;
          updatedAt: string;
          steps: unknown[];
        };
        let journeys: Journey[] = [];
        try {
          journeys = JSON.parse(ls.getItem(KEY) || "[]") as Journey[];
        } catch {
          journeys = [];
        }
        let j = journeys[0];
        const now = new Date().toISOString();
        if (!j) {
          j = {
            id: cryptoApi.randomUUID(),
            name: "CLI walk",
            createdAt: now,
            updatedAt: now,
            steps: [],
          };
          journeys = [j];
        }
        j.steps.push({
          id: cryptoApi.randomUUID(),
          order: j.steps.length,
          label,
          pageUrl,
          pageTitle: doc.title,
          selector: "body",
          viewport: {
            w: win.innerWidth,
            h: win.innerHeight,
            dpr: win.devicePixelRatio || 1,
          },
          timestamp: now,
          captureKind: "entire",
          selected: true,
          payload: { byMimeType: { "text/html": htmlB64 } },
        });
        j.updatedAt = now;
        ls.setItem(KEY, JSON.stringify(journeys));
        return j.steps.length;
      },
      { htmlB64, label: opts.journeyLabel, pageUrl: opts.url },
    );
  }

  if (opts.keepOpen) {
    console.info("[canvaskit] Browser left open (--keep-open). Close when done.");
    return { htmlB64, vaultStepCount };
  }
  await page.waitForTimeout(500);
  await browser.close();
  return { htmlB64, vaultStepCount };
}
