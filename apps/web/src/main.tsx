import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { initCapture, destroy } from "@canvaskit/capture";
import { App } from "./App";
import "./styles.css";

function Root() {
  useEffect(() => {
    initCapture({ force: true, position: "bottom-right" });
    return () => destroy();
  }, []);

  return <App />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
