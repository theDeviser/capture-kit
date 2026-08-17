/**
 * Host allowlist for npm kit. Matches localhost, 127.0.0.1, *.local,
 * private LAN ranges, and optional custom host patterns.
 */

function parseIpv4(host: string): number[] | null {
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
  if (!m) return null;
  const parts = m.slice(1).map(Number);
  if (parts.some((n) => n > 255)) return null;
  return parts;
}

function isPrivateLan(host: string): boolean {
  const parts = parseIpv4(host);
  if (!parts) return false;
  const [a, b] = parts;
  if (a === 10) return true;
  if (a === 192 && b === 168) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 127) return true;
  return false;
}

function hostMatchesPattern(hostname: string, pattern: string): boolean {
  const p = pattern.trim().toLowerCase();
  const h = hostname.toLowerCase();
  if (!p) return false;
  if (p.startsWith("*.")) {
    const suffix = p.slice(1); // ".example.com" or ".local"
    return h.endsWith(suffix) || h === p.slice(2);
  }
  return h === p;
}

export function isAllowlistedHost(
  hostname: string,
  options?: { allowlist?: string[]; force?: boolean },
): boolean {
  if (options?.force) return true;
  const h = hostname.toLowerCase();
  if (h === "localhost" || h === "127.0.0.1") return true;
  if (h.endsWith(".local")) return true;
  if (isPrivateLan(h)) return true;
  const extra = options?.allowlist ?? [];
  return extra.some((pattern) => hostMatchesPattern(h, pattern));
}

export function isCurrentHostAllowlisted(options?: {
  allowlist?: string[];
  force?: boolean;
}): boolean {
  if (typeof window === "undefined") return false;
  return isAllowlistedHost(window.location.hostname, options);
}
