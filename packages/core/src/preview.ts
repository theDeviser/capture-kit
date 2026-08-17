/**
 * Capture a small JPEG data-URL thumbnail of an element for journey UI.
 * Falls back to null when canvas/CORS blocks drawing.
 */
export async function captureElementPreview(
  selector: string,
  maxEdge = 160,
): Promise<string | undefined> {
  if (typeof document === "undefined") return undefined;
  const el =
    selector === "*" || selector === "body"
      ? document.body
      : document.querySelector(selector);
  if (!(el instanceof HTMLElement)) return undefined;

  try {
    const rect = el.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return undefined;

    const scale = Math.min(1, maxEdge / Math.max(rect.width, rect.height));
    const w = Math.max(1, Math.round(rect.width * scale));
    const h = Math.max(1, Math.round(rect.height * scale));

    // Prefer foreignObject SVG snapshot of outerHTML (works without html2canvas dep).
    const clone = el.cloneNode(true) as HTMLElement;
    clone.querySelectorAll("[data-h2d-ignore]").forEach((n) => n.remove());
    const html = new XMLSerializer().serializeToString(clone);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
      <foreignObject width="100%" height="100%">
        <div xmlns="http://www.w3.org/1999/xhtml" style="width:${rect.width}px;height:${rect.height}px;transform:scale(${scale});transform-origin:0 0;overflow:hidden">${html}</div>
      </foreignObject>
    </svg>`;
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    try {
      const img = await loadImage(url);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return undefined;
      ctx.fillStyle = "#f5f5f5";
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0);
      return canvas.toDataURL("image/jpeg", 0.72);
    } finally {
      URL.revokeObjectURL(url);
    }
  } catch {
    return undefined;
  }
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("preview image load failed"));
    img.src = url;
  });
}
