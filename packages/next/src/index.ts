import type { NextConfig } from "next";

/**
 * Marks the Next config as Capture Kit–aware. Capture must still mount on the
 * client (see `@canvaskit/next/client` or a dynamic import of `/auto` in development).
 * Does not run capture during SSR.
 */
export function withCanvasCapture(nextConfig: NextConfig = {}): NextConfig {
  return {
    ...nextConfig,
    env: {
      ...nextConfig.env,
      NEXT_PUBLIC_CANVAS_CAPTURE: "1",
    },
  };
}

export default withCanvasCapture;
