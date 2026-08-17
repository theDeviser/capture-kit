import { DATA_H2D_IGNORE } from "./constants.js";

export interface PickerResult {
  selector: string;
  element: Element;
}

function cssPath(el: Element): string {
  if (el.id) return `#${CSS.escape(el.id)}`;
  const parts: string[] = [];
  let node: Element | null = el;
  while (node && node.nodeType === 1 && parts.length < 5) {
    let part = node.tagName.toLowerCase();
    if (node.classList.length) {
      part += `.${Array.from(node.classList)
        .slice(0, 2)
        .map((c) => CSS.escape(c))
        .join(".")}`;
    }
    parts.unshift(part);
    node = node.parentElement;
  }
  return parts.join(" > ");
}

/**
 * Interactive element picker with hover highlight. Esc cancels.
 */
export function startElementPicker(): Promise<PickerResult> {
  return new Promise((resolve, reject) => {
    if (typeof document === "undefined") {
      reject(new Error("document is not available"));
      return;
    }

    const overlay = document.createElement("div");
    overlay.setAttribute(DATA_H2D_IGNORE, "true");
    overlay.style.cssText = [
      "position:fixed",
      "inset:0",
      "z-index:2147483646",
      "cursor:crosshair",
      "background:transparent",
    ].join(";");

    const highlight = document.createElement("div");
    highlight.setAttribute(DATA_H2D_IGNORE, "true");
    highlight.style.cssText = [
      "position:fixed",
      "pointer-events:none",
      "z-index:2147483647",
      "border:2px solid #0b6bcb",
      "background:rgba(11,107,203,0.12)",
      "display:none",
    ].join(";");

    const hint = document.createElement("div");
    hint.setAttribute(DATA_H2D_IGNORE, "true");
    hint.textContent = "Click an element to capture · Esc to cancel";
    hint.style.cssText = [
      "position:fixed",
      "top:16px",
      "left:50%",
      "transform:translateX(-50%)",
      "z-index:2147483647",
      "padding:8px 14px",
      "border-radius:8px",
      "background:#12141a",
      "color:#f4f5f7",
      "font:500 13px/1.3 system-ui,sans-serif",
      "box-shadow:0 4px 20px rgba(0,0,0,0.25)",
    ].join(";");

    let current: Element | null = null;

    const cleanup = () => {
      overlay.remove();
      highlight.remove();
      hint.remove();
      document.removeEventListener("keydown", onKey, true);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        cleanup();
        reject(Object.assign(new Error("Picker cancelled"), { code: "picker-cancelled" }));
      }
    };

    overlay.addEventListener("mousemove", (e) => {
      overlay.style.pointerEvents = "none";
      const el = document.elementFromPoint(e.clientX, e.clientY);
      overlay.style.pointerEvents = "auto";
      if (!el || el === overlay || el === highlight || el === hint) return;
      if (el.closest(`[${DATA_H2D_IGNORE}]`)) return;
      current = el;
      const r = el.getBoundingClientRect();
      highlight.style.display = "block";
      highlight.style.left = `${r.left}px`;
      highlight.style.top = `${r.top}px`;
      highlight.style.width = `${r.width}px`;
      highlight.style.height = `${r.height}px`;
    });

    overlay.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!current) return;
      const selector = cssPath(current);
      cleanup();
      resolve({ selector, element: current });
    });

    document.addEventListener("keydown", onKey, true);
    document.body.append(overlay, highlight, hint);
  });
}
