import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname } from "node:path";
import { CREDENTIALS_PATH, CANVASKIT_HOME } from "./paths.js";

export interface Credentials {
  accessToken?: string;
  refreshToken?: string;
  updatedAt?: string;
  note?: string;
}

export function ensureHome(): void {
  mkdirSync(CANVASKIT_HOME, { recursive: true });
}

export function readCredentials(): Credentials {
  if (!existsSync(CREDENTIALS_PATH)) return {};
  try {
    return JSON.parse(readFileSync(CREDENTIALS_PATH, "utf8")) as Credentials;
  } catch {
    return {};
  }
}

export function writeCredentials(partial: Credentials): Credentials {
  ensureHome();
  const next: Credentials = {
    ...readCredentials(),
    ...partial,
    updatedAt: new Date().toISOString(),
  };
  mkdirSync(dirname(CREDENTIALS_PATH), { recursive: true });
  writeFileSync(CREDENTIALS_PATH, JSON.stringify(next, null, 2), "utf8");
  return next;
}

/** Resolve token from env then credentials file. */
export function resolveAccessToken(): string | undefined {
  return (
    process.env.FIGMA_ACCESS_TOKEN ||
    process.env.FIGMA_MCP_ACCESS_TOKEN ||
    readCredentials().accessToken
  );
}

export function authStatusMessage(): string {
  const token = resolveAccessToken();
  if (token) {
    return `Authenticated (token present). Credentials: ${CREDENTIALS_PATH}`;
  }
  return [
    "No Figma MCP credentials found.",
    "",
    "Set FIGMA_ACCESS_TOKEN (or FIGMA_MCP_ACCESS_TOKEN), then run:",
    "  canvaskit auth",
    "",
    "Or paste a token:",
    "  canvaskit auth --token <token>",
    "",
    "OAuth app registration is deferred until product docs specify the flow.",
    "Mode B (file/batch) needs a token from an authenticated Figma MCP session.",
  ].join("\n");
}
