import type { Plugin } from "vite";

export interface CanvasCaptureViteOptions {
  /** When false, plugin is a no-op. Default: true in serve (dev) only. */
  enabled?: boolean;
}

/**
 * Dev-only Vite plugin that injects `import '@canvaskit/capture/auto'` into index HTML.
 */
export function canvasCapture(
  options: CanvasCaptureViteOptions = {},
): Plugin {
  const enabled = options.enabled !== false;
  return {
    name: "canvaskit-capture",
    apply: "serve",
    transformIndexHtml(html) {
      if (!enabled) return html;
      return {
        html,
        tags: [
          {
            tag: "script",
            attrs: { type: "module" },
            children: `import '@canvaskit/capture/auto';`,
            injectTo: "body",
          },
        ],
      };
    },
  };
}

export default canvasCapture;
