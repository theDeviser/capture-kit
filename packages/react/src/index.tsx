import {
  createContext,
  useContext,
  useEffect,
  type ReactNode,
} from "react";
import {
  captureNow,
  destroy,
  initCapture,
  isCaptureActive,
  type InitCaptureOptions,
} from "@canvaskit/capture";

const CaptureContext = createContext<{
  captureNow: typeof captureNow;
  destroy: typeof destroy;
  isActive: () => boolean;
} | null>(null);

export function CaptureProvider({
  children,
  ...options
}: InitCaptureOptions & { children?: ReactNode }) {
  useEffect(() => {
    initCapture(options);
    return () => destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount once per provider
  }, []);

  return (
    <CaptureContext.Provider
      value={{
        captureNow,
        destroy,
        isActive: isCaptureActive,
      }}
    >
      {children ?? null}
    </CaptureContext.Provider>
  );
}

export function useCapture() {
  const ctx = useContext(CaptureContext);
  if (!ctx) {
    throw new Error("useCapture must be used within CaptureProvider");
  }
  return ctx;
}

export { captureNow, destroy, initCapture, isCaptureActive };
export type { InitCaptureOptions };
