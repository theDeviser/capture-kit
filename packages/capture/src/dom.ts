import { DATA_H2D_IGNORE } from "@canvaskit/core";

const ROOT_ID = "canvaskit-capture-root";

export function getKitRoot(): HTMLElement | null {
  return document.getElementById(ROOT_ID);
}

export function ensureKitRoot(
  position: "bottom-right" | "bottom-left",
): HTMLElement {
  let root = getKitRoot();
  if (root) return root;
  root = document.createElement("div");
  root.id = ROOT_ID;
  root.setAttribute(DATA_H2D_IGNORE, "true");
  root.dataset.canvaskit = "capture-ui";
  const side = position === "bottom-left" ? "left:20px" : "right:20px";
  root.style.cssText = [
    "all:initial",
    "position:fixed",
    "bottom:20px",
    side,
    "z-index:2147483000",
    "font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif",
  ].join(";");
  document.body.appendChild(root);
  return root;
}

export function removeKitRoot(): void {
  getKitRoot()?.remove();
}
