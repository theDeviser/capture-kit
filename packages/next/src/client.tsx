"use client";

import { useEffect } from "react";
import {
  destroy,
  initCapture,
  type InitCaptureOptions,
} from "@canvaskit/capture";

/**
 * Client-only mount for App Router / client components.
 * Place in a client layout; never import from a Server Component without dynamic.
 */
export function CanvasCapture(props: InitCaptureOptions = {}) {
  useEffect(() => {
    initCapture(props);
    return () => destroy();
  }, []);

  return null;
}

export default CanvasCapture;
