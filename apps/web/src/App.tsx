import { useState } from "react";
import {
  Aperture,
  ClipboardCopy,
  Copy,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
} from "lucide-react";
import { PACKAGE_NAME } from "@canvaskit/capture";

const AGENT_PROMPT = `Install ${PACKAGE_NAME} as a devDependency.
Add: import '${PACKAGE_NAME}/auto' to the app entry (dev only),
OR call initCapture() from '${PACKAGE_NAME}'.
Confirm the capture button appears on localhost and can capture
entire screen or a selected element for paste into Figma.`;

const INSTALL: Record<string, string> = {
  Next: `// app entry (development only)
import '${PACKAGE_NAME}/auto'`,
  "Vite React": `// main.tsx
import '${PACKAGE_NAME}/auto'`,
  Vue: `// main.ts
import '${PACKAGE_NAME}/auto'`,
  "Plain HTML": `<script type="module">
  import { initCapture } from 'https://esm.sh/${PACKAGE_NAME}'
  initCapture({ force: true })
</script>`,
};

export function App() {
  const [tab, setTab] = useState("Vite React");
  const [copied, setCopied] = useState<"prompt" | "install" | null>(null);

  const copy = async (text: string, which: "prompt" | "install") => {
    await navigator.clipboard.writeText(text);
    setCopied(which);
    window.setTimeout(() => setCopied(null), 1600);
  };

  return (
    <div className="page">
      <header className="nav">
        <a className="brand" href="/">
          <Aperture size={22} strokeWidth={2.25} />
          Capture Kit
        </a>
        <nav className="nav-links" aria-label="Primary">
          <a href="#demo">Demo</a>
          <a href="#install">Install</a>
          <a href="#agent">Agent</a>
          <a href="#modes">Modes</a>
          <a
            href="https://github.com/theDeviser/capture-kit"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <p className="brand" style={{ margin: 0, fontSize: "1.1rem" }}>
          Capture Kit
        </p>
        <h1 id="hero-title">Live UI into editable Figma layers</h1>
        <p className="lede">
          Orchestrate Figma Code to Canvas from your app — capture a screen or
          component, then paste editable frames. No screenshots. Conversion stays
          with Figma; we handle the kit.
        </p>
        <div className="cta-row">
          <a className="btn btn-primary" href="#demo">
            <Sparkles size={16} /> Try the live demo
          </a>
          <a className="btn btn-ghost" href="#install">
            Install {PACKAGE_NAME}
          </a>
        </div>
      </section>

      <section className="section" id="demo">
        <h2>Live demo</h2>
        <p className="sub">
          Capture is force-enabled on this page. Use the floating control
          (bottom-right): entire screen or select element, then paste into Figma
          with ⌘V / Ctrl+V.
        </p>
        <div className="demo-frame" data-demo-surface="true">
          <h3>Sample product surface</h3>
          <p>
            Pretend this is your localhost app. Capture it into Figma as editable
            layers — not a flat image.
          </p>
          <div className="demo-card">
            <div className="tile">
              <strong>128</strong>
              Active trials
            </div>
            <div className="tile">
              <strong>4.2%</strong>
              Conversion
            </div>
            <div className="tile">
              <strong>19m</strong>
              Median session
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="install">
        <h2>Install</h2>
        <p className="sub">
          Temporary package name <code>{PACKAGE_NAME}</code> — final publish name
          coming soon. Use as a devDependency; production is a no-op unless{" "}
          <code>force</code> or <code>CANVAS_CAPTURE=1</code>.
        </p>
        <div className="tabs" role="tablist" aria-label="Framework">
          {Object.keys(INSTALL).map((name) => (
            <button
              key={name}
              type="button"
              className="tab"
              role="tab"
              aria-selected={tab === name}
              onClick={() => setTab(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="prompt-wrap">
          <button
            type="button"
            className="copy-btn"
            onClick={() => copy(INSTALL[tab], "install")}
          >
            <Copy size={14} />
            {copied === "install" ? "Copied" : "Copy"}
          </button>
          <pre className="pre">{INSTALL[tab]}</pre>
        </div>
      </section>

      <section className="section" id="agent">
        <h2>Agent prompt</h2>
        <p className="sub">
          Paste into Cursor, Claude, or Copilot to wire the kit in under five
          minutes.
        </p>
        <div className="prompt-wrap">
          <button
            type="button"
            className="copy-btn"
            onClick={() => copy(AGENT_PROMPT, "prompt")}
          >
            <ClipboardCopy size={14} />
            {copied === "prompt" ? "Copied" : "Copy prompt"}
          </button>
          <pre className="pre">{AGENT_PROMPT}</pre>
        </div>
      </section>

      <section className="section" id="modes">
        <h2>Clipboard vs Send to Figma file</h2>
        <p className="sub">Two paths — pick based on seat/MCP quota.</p>
        <div className="compare">
          <article>
            <h3>
              <ClipboardCopy size={16} style={{ verticalAlign: "middle" }} />{" "}
              Mode A — Clipboard
            </h3>
            <p>
              Default for humans. Capture copies a Figma paste payload; you paste
              into any file. No MCP OAuth required for the paste path.
            </p>
          </article>
          <article>
            <h3>
              <Layers size={16} style={{ verticalAlign: "middle" }} /> Mode B —
              Send to file
            </h3>
            <p>
              MCP <code>generate_figma_design</code> + poll. Powerful for agents
              and CI, but uses seat/rate limits. Ships with the CLI in Phase 3 —
              not required for this demo.
            </p>
          </article>
        </div>
      </section>

      <section className="section" id="trust">
        <h2>Responsible use</h2>
        <p className="notice">
          Capture only pages you own or have permission to capture. Conversion is
          provided by{" "}
          <a
            href="https://developers.figma.com/docs/figma-mcp-server/code-to-canvas/"
            target="_blank"
            rel="noreferrer"
          >
            Figma Code to Canvas
          </a>
          ; Capture Kit is an orchestration layer (MIT) and does not claim
          ownership of Figma’s engine. We never vendor <code>capture.js</code>.
        </p>
      </section>

      <section className="section" id="changelog">
        <h2>Changelog</h2>
        <p className="sub">Phase 0 foundations — local history, Mode A UI, docs site.</p>
        <ul className="notice">
          <li>
            <strong>0.1.0</strong> — Core allowlist, picker, history; floating
            capture UI; marketing demo with <code>force: true</code>.
          </li>
        </ul>
      </section>

      <footer className="footer">
        <span>
          <Github size={14} style={{ verticalAlign: "middle" }} />{" "}
          <a
            href="https://github.com/theDeviser/capture-kit"
            target="_blank"
            rel="noreferrer"
          >
            theDeviser/capture-kit
          </a>
        </span>
        <span>MIT License</span>
        <span>
          <a
            href="https://developers.figma.com/docs/figma-mcp-server/code-to-canvas/"
            target="_blank"
            rel="noreferrer"
          >
            Figma docs <ExternalLink size={12} />
          </a>
        </span>
      </footer>
    </div>
  );
}
