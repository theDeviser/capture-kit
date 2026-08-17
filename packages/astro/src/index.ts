export interface CanvasCaptureAstroOptions {
  /** When false, integration is a no-op. Default: true in development. */
  enabled?: boolean;
}

/**
 * Thin Astro integration: injects a module script for `@canvaskit/capture/auto`
 * during `astro dev`. Prefer Vite plugin directly when using a custom Vite setup.
 */
export function canvasCapture(
  options: CanvasCaptureAstroOptions = {},
): {
  name: string;
  hooks: Record<string, unknown>;
} {
  const enabled = options.enabled !== false;

  return {
    name: "canvaskit-capture",
    hooks: {
      "astro:config:setup": (params: {
        command: string;
        injectScript: (stage: string, content: string) => void;
      }) => {
        if (!enabled) return;
        if (params.command !== "dev") return;
        params.injectScript("page", `import '@canvaskit/capture/auto';`);
      },
    },
  };
}

export default canvasCapture;
