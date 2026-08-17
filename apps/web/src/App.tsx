import { useState } from "react";
import {
  Aperture,
  ClipboardCopy,
  Copy,
  ExternalLink,
  Layers,
  Sparkles,
} from "lucide-react";
import { PACKAGE_NAME } from "@canvaskit/capture";
import { AGENT_PROMPT, AgentInstallButtons } from "./AgentInstallButtons";

const INSTALL: Record<string, string> = {
  Next: `// next.config.ts
import { withCanvasCapture } from '@canvaskit/next'
export default withCanvasCapture({})

// app/providers.tsx (client)
'use client'
import { CanvasCapture } from '@canvaskit/next/client'
export function Providers({ children }) {
  return (<><CanvasCapture />{children}</>)
}`,
  "Vite React": `// vite.config.ts
import { canvasCapture } from '@canvaskit/vite-plugin'
export default defineConfig({ plugins: [react(), canvasCapture()] })

// or main.tsx
import '@canvaskit/capture/auto'`,
  Remix: `// app/root.tsx (development)
import { useEffect } from 'react'
import { initCapture, destroy } from '@canvaskit/capture'

export default function App() {
  useEffect(() => {
    initCapture()
    return () => destroy()
  }, [])
  return <Outlet />
}`,
  Vue: `// main.ts
import '@canvaskit/capture/auto'`,
  "Plain HTML": `<script type="module">
  import { initCapture } from 'https://esm.sh/@canvaskit/capture'
  initCapture({ force: true, hotkey: 'Alt+Shift+C' })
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
        <AgentInstallButtons compact />
      </section>

      <section className="section" id="demo">
        <h2>Live demo</h2>
        <p className="sub">
          Capture is force-enabled on this page. Use the floating control
          (bottom-right): choose <strong>Add to journey</strong> or{" "}
          <strong>Copy once</strong>, then entire screen or select element.
          Open <strong>Journey</strong> to review and paste-next into Figma.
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
          Package <code>{PACKAGE_NAME}</code>. Use as a devDependency; production
          is a no-op unless <code>force</code> or <code>CANVAS_CAPTURE=1</code>.
          Default hotkey: <code>Alt+Shift+C</code> (never steals Ctrl/Cmd+C). Vite
          plugin and Next helpers available as{" "}
          <code>@canvaskit/vite-plugin</code> / <code>@canvaskit/next</code>.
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
        <h2>Add to your coding agent</h2>
        <p className="sub">
          One-click paths for Cursor and Claude Code, plus a copyable prompt for
          any agent.
        </p>
        <AgentInstallButtons />
        <div className="prompt-wrap" style={{ marginTop: "1.25rem" }}>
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
        <p className="sub">Two paths — pick based on seat and MCP quota.</p>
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
              and CI, but uses seat and rate limits. Available for teams with MCP
              access — not required for this demo.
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
          ; Capture Kit is a proprietary orchestration product and does not claim
          ownership of Figma’s engine. We never vendor <code>capture.js</code>.
        </p>
      </section>

      <section className="section" id="changelog">
        <h2>Changelog</h2>
        <p className="sub">Product updates</p>
        <ul className="notice">
          <li>
            <strong>0.1.0</strong> — Core allowlist, picker, history; floating
            capture UI; live demo with <code>force: true</code>.
          </li>
          <li>
            <strong>0.2.0</strong> — Journey Clipboard Vault: multi-step Mode A
            memory, review, paste-next / guided paste-all.
          </li>
          <li>
            <strong>0.3.0</strong> — Framework DX: Vite plugin, Next + React
            helpers, Alt+Shift+C hotkey, SPA rebind, five stack install guides.
          </li>
        </ul>
      </section>

      <footer className="footer">
        <span>© Capture Kit. All rights reserved.</span>
        <span>
          <a
            href="https://developers.figma.com/docs/figma-mcp-server/code-to-canvas/"
            target="_blank"
            rel="noreferrer"
          >
            Figma Code to Canvas <ExternalLink size={12} />
          </a>
        </span>
      </footer>
    </div>
  );
}
