import { FIGMA_CAPTURE_SCRIPT_URL } from "./paths.js";

export interface PlaywrightCaptureOpts {
  url: string;
  captureId: string;
  endpoint?: string;
  selector?: string;
  delayMs?: number;
  headed?: boolean;
  keepOpen?: boolean;
}

async function loadPlaywright() {
  try {
    return await import("playwright");
  } catch {
    throw new Error(
      "Playwright is required for open/file/batch. Install with: pnpm add -D playwright && npx playwright install chromium",
    );
  }
}

/**
 * Open URL, strip CSP, inject hosted capture.js, call captureForDesign.
 * Never vendors capture.js.
 */
export async function captureWithPlaywright(
  opts: PlaywrightCaptureOpts,
): Promise<void> {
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

  const captureId = opts.captureId;
  const endpoint = opts.endpoint;
  const selector = opts.selector ?? "body";

  await page.evaluate(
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

  if (opts.keepOpen) {
    console.info("[canvaskit] Browser left open (--keep-open). Close when done.");
    return;
  }
  await page.waitForTimeout(2000);
  await browser.close();
}
