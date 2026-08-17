import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { initCapture, destroy } from "@canvaskit/capture";
import { App } from "./App";
import { Docs } from "./Docs";
import { Playground } from "./Playground";
import { Privacy } from "./Privacy";
import { usePathname } from "./router";
import "./styles.css";

function Root() {
  const path = usePathname();

  useEffect(() => {
    initCapture({ force: true, position: "bottom-right" });
    return () => destroy();
  }, [path]);

  if (path === "/playground") return <Playground />;
  if (path === "/privacy") return <Privacy />;
  if (path === "/docs") return <Docs />;
  return <App />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
