import {
  assertFigmaClipboardPayload,
  isFigmaClipboardPayload,
  writeClipboardPayload,
} from "./clipboardPayload.js";
import type { JourneyClipboardPayload, JourneyStep } from "./vaultTypes.js";

function htmlFromPayload(payload: JourneyClipboardPayload): string {
  const b64 = payload.byMimeType["text/html"];
  if (!b64) {
    throw Object.assign(new Error("Step payload missing text/html"), {
      code: "capture-failed" as const,
    });
  }
  try {
    return atob(b64);
  } catch {
    throw Object.assign(new Error("Step payload HTML is not valid base64"), {
      code: "capture-failed" as const,
    });
  }
}

function toBase64(html: string): string {
  const bytes = new TextEncoder().encode(html);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]!);
  return btoa(binary);
}

/**
 * Merge selected journey steps into one clipboard payload for a single paste.
 * Preserves Figma `data-h2d` markers from each step. Experimental — if Figma
 * only materializes one frame, fall back to paste-next.
 */
export function composeJourneyPayload(
  steps: JourneyStep[],
): JourneyClipboardPayload {
  if (!steps.length) {
    throw Object.assign(new Error("No steps to compose"), {
      code: "capture-failed" as const,
    });
  }
  for (const step of steps) {
    assertFigmaClipboardPayload(step.payload);
  }
  if (steps.length === 1) {
    return steps[0]!.payload;
  }

  const fragments = steps.map((step, i) => {
    const html = htmlFromPayload(step.payload);
    return [
      `<!-- canvaskit-compose-step index="${i}" label="${escapeAttr(step.label)}" -->`,
      `<div data-canvaskit-compose-step="${i}" data-canvaskit-label="${escapeAttr(step.label)}">`,
      html,
      `</div>`,
    ].join("\n");
  });

  const composed = [
    `<!DOCTYPE html>`,
    `<html data-canvaskit-compose="true" data-canvaskit-step-count="${steps.length}">`,
    `<head><meta charset="utf-8" /></head>`,
    `<body data-h2d-compose-root="true">`,
    fragments.join("\n"),
    `</body></html>`,
  ].join("\n");

  const payload: JourneyClipboardPayload = {
    byMimeType: {
      "text/html": toBase64(composed),
    },
  };
  if (!isFigmaClipboardPayload(payload)) {
    throw Object.assign(
      new Error(
        "Composed clipboard lost Figma markers. Use Paste next for each step instead.",
      ),
      { code: "capture-failed" as const },
    );
  }
  return payload;
}

function escapeAttr(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

export async function composeAndWriteClipboard(
  steps: JourneyStep[],
): Promise<{ count: number; payload: JourneyClipboardPayload }> {
  const payload = composeJourneyPayload(steps);
  await writeClipboardPayload(payload);
  return { count: steps.length, payload };
}
