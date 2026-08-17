/**
 * Minimal Figma MCP client for generate_figma_design (Mode B).
 * Uses streamable HTTP JSON-RPC against https://mcp.figma.com/mcp.
 * Does not invent clipboard-blob import APIs.
 */
import { FIGMA_MCP_URL } from "./paths.js";
import { resolveAccessToken } from "./auth.js";

export interface CaptureTarget {
  captureId: string;
  endpoint: string;
  raw?: unknown;
}

export interface PollResult {
  status: string;
  figmaUrl?: string;
  raw?: unknown;
}

let rpcId = 1;

async function mcpRpc(
  method: string,
  params: Record<string, unknown>,
  token: string,
): Promise<unknown> {
  const res = await fetch(FIGMA_MCP_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: rpcId++,
      method,
      params,
    }),
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Figma MCP HTTP ${res.status}: ${text.slice(0, 400)}`);
  }
  // SSE or JSON
  if (text.includes("data:")) {
    const lines = text
      .split("\n")
      .filter((l) => l.startsWith("data:"))
      .map((l) => l.slice(5).trim());
    for (const line of lines.reverse()) {
      try {
        const parsed = JSON.parse(line) as {
          result?: unknown;
          error?: { message?: string };
        };
        if (parsed.error) {
          throw new Error(parsed.error.message ?? JSON.stringify(parsed.error));
        }
        if (parsed.result !== undefined) return parsed.result;
      } catch (e) {
        if (e instanceof Error && e.message !== "Unexpected end of JSON input")
          throw e;
      }
    }
  }
  try {
    const parsed = JSON.parse(text) as {
      result?: unknown;
      error?: { message?: string };
    };
    if (parsed.error) {
      throw new Error(parsed.error.message ?? JSON.stringify(parsed.error));
    }
    return parsed.result;
  } catch {
    throw new Error(`Unparseable MCP response: ${text.slice(0, 400)}`);
  }
}

function extractCaptureTarget(result: unknown): CaptureTarget {
  const text = JSON.stringify(result);
  const idMatch =
    text.match(/"captureId"\s*:\s*"([^"]+)"/i) ||
    text.match(/captureId[=:][\s"]*([a-zA-Z0-9_-]+)/);
  const captureId = idMatch?.[1];
  if (!captureId) {
    throw new Error(
      `Could not parse captureId from MCP result. Raw: ${text.slice(0, 500)}`,
    );
  }
  const endpointMatch = text.match(
    /https:\/\/mcp\.figma\.com\/mcp\/capture\/[^"\\s]+\/submit/,
  );
  const endpoint =
    endpointMatch?.[0] ??
    `https://mcp.figma.com/mcp/capture/${captureId}/submit`;
  return { captureId, endpoint, raw: result };
}

function extractPoll(result: unknown): PollResult {
  const text = JSON.stringify(result);
  const statusMatch = text.match(/"status"\s*:\s*"([^"]+)"/i);
  const urlMatch = text.match(
    /https:\/\/(?:www\.)?figma\.com\/(?:design|file)\/[^"\\s]+/,
  );
  return {
    status: statusMatch?.[1] ?? "unknown",
    figmaUrl: urlMatch?.[0],
    raw: result,
  };
}

export async function requestCaptureTarget(opts: {
  fileKey: string;
  nodeId?: string;
}): Promise<CaptureTarget> {
  const token = resolveAccessToken();
  if (!token) {
    throw new Error(
      "No Figma token. Run `canvaskit auth --token <token>` or set FIGMA_ACCESS_TOKEN.",
    );
  }
  // Initialize session (best-effort)
  try {
    await mcpRpc(
      "initialize",
      {
        protocolVersion: "2024-11-05",
        capabilities: {},
        clientInfo: { name: "@canvaskit/cli", version: "0.1.0" },
      },
      token,
    );
  } catch {
    // Some gateways skip initialize
  }

  const result = await mcpRpc(
    "tools/call",
    {
      name: "generate_figma_design",
      arguments: {
        outputMode: "existingFile",
        fileKey: opts.fileKey,
        ...(opts.nodeId ? { nodeId: opts.nodeId } : {}),
      },
    },
    token,
  );
  return extractCaptureTarget(result);
}

export async function pollCapture(captureId: string): Promise<PollResult> {
  const token = resolveAccessToken();
  if (!token) {
    throw new Error("No Figma token for poll.");
  }
  const result = await mcpRpc(
    "tools/call",
    {
      name: "generate_figma_design",
      arguments: { captureId },
    },
    token,
  );
  return extractPoll(result);
}

export async function pollUntilComplete(
  captureId: string,
  opts: { maxAttempts?: number; intervalMs?: number } = {},
): Promise<PollResult> {
  const max = opts.maxAttempts ?? 30;
  const interval = opts.intervalMs ?? 2000;
  let last: PollResult = { status: "pending" };
  for (let i = 0; i < max; i++) {
    last = await pollCapture(captureId);
    if (
      last.status === "completed" ||
      last.status === "complete" ||
      last.figmaUrl
    ) {
      return last;
    }
    if (last.status === "failed" || last.status === "error") {
      throw new Error(`Capture failed: ${JSON.stringify(last.raw).slice(0, 300)}`);
    }
    await new Promise((r) => setTimeout(r, interval));
  }
  return last;
}
