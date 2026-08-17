import type { CaptureTheme } from "./types.js";

const ROOT_ID = "canvaskit-capture-root";

export function applyTheme(root: HTMLElement, theme?: CaptureTheme): void {
  if (!theme) return;
  if (theme.surface) root.style.setProperty("--ck-surface", theme.surface);
  if (theme.accent) root.style.setProperty("--ck-accent", theme.accent);
  if (theme.foreground) root.style.setProperty("--ck-fg", theme.foreground);
}

export function parseHotkey(
  hotkey: string,
): { alt: boolean; shift: boolean; meta: boolean; ctrl: boolean; key: string } | null {
  const parts = hotkey.split("+").map((p) => p.trim().toLowerCase());
  if (!parts.length) return null;
  const key = parts[parts.length - 1]!;
  return {
    alt: parts.includes("alt") || parts.includes("option"),
    shift: parts.includes("shift"),
    meta: parts.includes("meta") || parts.includes("cmd") || parts.includes("command"),
    ctrl: parts.includes("ctrl") || parts.includes("control"),
    key,
  };
}

export function matchesHotkey(
  e: KeyboardEvent,
  hotkey: string,
): boolean {
  const parsed = parseHotkey(hotkey);
  if (!parsed) return false;
  if (!!e.altKey !== parsed.alt) return false;
  if (!!e.shiftKey !== parsed.shift) return false;
  if (!!e.metaKey !== parsed.meta) return false;
  if (!!e.ctrlKey !== parsed.ctrl) return false;
  return e.key.toLowerCase() === parsed.key || e.code.toLowerCase() === `key${parsed.key}`;
}

type SpaCleanup = () => void;

/** Patch history so SPA navigations re-run a callback (e.g. ensure kit still mounted). */
export function bindSpaRebind(onNavigate: () => void): SpaCleanup {
  const wrap = (fn: History["pushState"] | History["replaceState"]) =>
    function (this: History, ...args: Parameters<History["pushState"]>) {
      const ret = fn.apply(this, args);
      queueMicrotask(onNavigate);
      return ret;
    };

  const originalPush = history.pushState.bind(history);
  const originalReplace = history.replaceState.bind(history);
  history.pushState = wrap(originalPush) as History["pushState"];
  history.replaceState = wrap(originalReplace) as History["replaceState"];

  const onPop = () => onNavigate();
  window.addEventListener("popstate", onPop);

  return () => {
    history.pushState = originalPush;
    history.replaceState = originalReplace;
    window.removeEventListener("popstate", onPop);
  };
}

export { ROOT_ID };
