/**
 * Production gate: kit is a no-op in production unless force or CANVAS_CAPTURE=1.
 */
function readEnv(name: string): string | undefined {
  try {
    const env = (globalThis as { process?: { env?: Record<string, string | undefined> } })
      .process?.env;
    return env?.[name];
  } catch {
    return undefined;
  }
}

export function shouldActivateKit(options?: { force?: boolean }): boolean {
  if (options?.force) return true;
  if (readEnv("CANVAS_CAPTURE") === "1") return true;
  if (readEnv("NODE_ENV") === "production") return false;
  return true;
}
