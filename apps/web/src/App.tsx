import { useEffect, useRef, useState } from "react";
import {
  Aperture,
  ClipboardCopy,
  Copy,
  ExternalLink,
  Layers,
} from "lucide-react";
import { PACKAGE_NAME } from "@canvaskit/capture";
import { AGENT_PROMPT, AgentInstallButtons } from "./AgentInstallButtons";
import { HeroJourneyMock } from "./HeroJourneyMock";
import {
  ClaudeIcon,
  CursorIcon,
  FigmaIcon,
  NextjsIcon,
  ReactIcon,
  RemixIcon,
  ViteIcon,
  VueIcon,
} from "./icons";
import { Link } from "./router";

const INSTALL_TABS: { name: string; icon: typeof NextjsIcon | null }[] = [
  { name: "Next", icon: NextjsIcon },
  { name: "Vite React", icon: ViteIcon },
  { name: "Remix", icon: RemixIcon },
  { name: "Vue", icon: VueIcon },
  { name: "Plain HTML", icon: null },
];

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

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) el.dataset.reveal = "in";
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

export function App() {
  const [tab, setTab] = useState("Vite React");
  const [copied, setCopied] = useState<"prompt" | "install" | null>(null);
  const featuresRef = useReveal<HTMLElement>();
  const howRef = useReveal<HTMLElement>();

  const copy = async (text: string, which: "prompt" | "install") => {
    await navigator.clipboard.writeText(text);
    setCopied(which);
    window.setTimeout(() => setCopied(null), 1600);
  };

  return (
    <div className="page">
      <header className="nav">
        <Link className="brand" href="/">
          <Aperture size={22} strokeWidth={2.25} />
          Capture Kit
        </Link>
        <nav className="nav-links" aria-label="Primary">
          <a href="#demo">Demo</a>
          <a href="#install">Install</a>
          <a href="#agent">Agent</a>
          <a href="#modes">Modes</a>
          <Link href="/playground">Playground</Link>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-brand">Capture Kit</p>
          <h1 id="hero-title">Live UI into editable Figma layers</h1>
          <p className="lede">
            Orchestrate Figma Code to Canvas from your app — capture a screen or
            component, curate a journey, then paste editable frames. No
            screenshots. Conversion stays with Figma.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href="#demo">
              Try the live demo
            </a>
            <Link className="btn btn-ghost" href="/playground">
              Multi-page playground
            </Link>
            <a className="btn btn-ghost" href="#chrome">
              Add to Chrome
            </a>
          </div>
          <AgentInstallButtons compact />
          <p className="hero-note">
            Orchestrates{" "}
            <a
              href="https://developers.figma.com/docs/figma-mcp-server/code-to-canvas/"
              target="_blank"
              rel="noreferrer"
            >
              Figma Code to Canvas
            </a>
            . We never vendor <code>capture.js</code>.
          </p>
        </div>
        <HeroJourneyMock />
      </section>

      <section
        className="section section-reveal"
        id="features"
        ref={featuresRef}
      >
        <h2>Built for design–eng handoff</h2>
        <p className="sub">
          Clipboard-first capture with journey memory — honest about how paste
          works.
        </p>
        <div className="feature-grid">
          <article>
            <h3>Mode A clipboard</h3>
            <p>
              Capture copies Figma’s original paste payload. Switch to any file
              and ⌘V / Ctrl+V for editable layers.
            </p>
          </article>
          <article>
            <h3>Journey vault</h3>
            <p>
              Store many steps locally. Paste next writes one step to the
              clipboard — then paste in Figma and repeat. One OS clipboard slot
              at a time.
            </p>
          </article>
          <article>
            <h3>Agent install</h3>
            <p>
              Add to Cursor or Claude Code with hosted skills. Dev-only by
              default on allowlisted hosts.
            </p>
          </article>
        </div>
      </section>

      <section className="section section-reveal" id="how" ref={howRef}>
        <h2>Three steps to first paste</h2>
        <ol className="how-steps">
          <li>
            <strong>Install</strong>
            <span>Add the kit as a devDependency and mount in development.</span>
          </li>
          <li>
            <strong>Capture</strong>
            <span>Entire screen or select element — Add to journey or Copy once.</span>
          </li>
          <li>
            <strong>Place</strong>
            <span>Paste next → focus Figma → ⌘V. Repeat for each journey step.</span>
          </li>
        </ol>
      </section>

      <section className="section" id="demo">
        <h2>Live demo</h2>
        <p className="sub">
          Capture is force-enabled here. Choose <strong>Add to journey</strong>{" "}
          or <strong>Copy once</strong>, then entire screen or select element.
          Open <strong>Journey</strong> → Paste next → Figma ⌘V → repeat. For a
          second full screen, open the{" "}
          <Link href="/playground">playground</Link>.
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
          Default hotkey: <code>Alt+Shift+C</code>.
        </p>
        <div className="tabs" role="tablist" aria-label="Framework">
          {INSTALL_TABS.map(({ name, icon: Icon }) => (
            <button
              key={name}
              type="button"
              className="tab"
              role="tab"
              aria-selected={tab === name}
              onClick={() => setTab(name)}
            >
              {Icon ? <Icon size={14} className="tab-icon" /> : null}
              {name}
            </button>
          ))}
        </div>
        <div className="code-panel">
          <button
            type="button"
            className="copy-btn"
            onClick={() => void copy(INSTALL[tab]!, "install")}
          >
            <Copy size={14} /> {copied === "install" ? "Copied" : "Copy"}
          </button>
          <pre className="pre">{INSTALL[tab]}</pre>
        </div>
      </section>

      <section className="section" id="agent">
        <h2>Add to your coding agent</h2>
        <p className="sub">
          One-click paths for Cursor and Claude Code, plus a copyable prompt.
        </p>
        <AgentInstallButtons />
        <div className="code-panel" style={{ marginTop: "1rem" }}>
          <button
            type="button"
            className="copy-btn"
            onClick={() => void copy(AGENT_PROMPT, "prompt")}
          >
            <ClipboardCopy size={14} />{" "}
            {copied === "prompt" ? "Copied" : "Copy prompt"}
          </button>
          <pre className="pre">{AGENT_PROMPT}</pre>
        </div>
      </section>

      <section className="section" id="modes">
        <h2>Clipboard vs Send to Figma file</h2>
        <p className="sub">Two paths — pick based on seat and MCP quota.</p>
        <div className="mode-grid">
          <article className="mode-card">
            <Layers size={22} />
            <h3>Mode A — Clipboard</h3>
            <p>
              Default for humans. Capture copies a Figma paste payload; you paste
              into any file. Journey vault extends this with multi-step memory.
            </p>
          </article>
          <article className="mode-card">
            <ExternalLink size={22} />
            <h3>Mode B — Send to file</h3>
            <p>
              MCP <code>generate_figma_design</code> + poll. Powerful for agents
              and CI, but uses seat and rate limits — not required for this demo.
            </p>
          </article>
        </div>
      </section>

      <section className="section" id="integrations">
        <h2>Works with your stack</h2>
        <p className="sub">Agents, frameworks, and design tools you already use.</p>
        <ul className="integ-row">
          <li>
            <CursorIcon size={18} /> Cursor
          </li>
          <li>
            <ClaudeIcon size={18} /> Claude Code
          </li>
          <li>
            <FigmaIcon size={18} /> Figma
          </li>
          <li>
            <NextjsIcon size={18} /> Next.js
          </li>
          <li>
            <ViteIcon size={18} /> Vite
          </li>
          <li>
            <ReactIcon size={18} /> React
          </li>
          <li>
            <VueIcon size={18} /> Vue
          </li>
          <li>
            <RemixIcon size={18} /> Remix
          </li>
        </ul>
      </section>

      <section className="section" id="chrome">
        <h2>Add to Chrome</h2>
        <p className="sub">
          Capture any localhost tab into Figma — load the unpacked extension while
          we prepare the Web Store listing.
        </p>
        <div className="cta-row">
          <a className="btn btn-primary" href="#chrome-install">
            Load unpacked guide
          </a>
          <a
            className="btn btn-ghost"
            href="https://github.com/theDeviser/capture-kit/tree/main/packages/extension"
            target="_blank"
            rel="noreferrer"
          >
            Extension package
          </a>
        </div>
        <ol className="chrome-steps" id="chrome-install">
          <li>
            Build: <code>pnpm --filter @canvaskit/extension build</code>
          </li>
          <li>
            Open <code>chrome://extensions</code> → Developer mode →{" "}
            <strong>Load unpacked</strong>
          </li>
          <li>
            Select <code>packages/extension/dist</code>
          </li>
          <li>On a localhost page, use Entire screen or Select element</li>
        </ol>
      </section>

      <section className="section" id="trust">
        <h2>Responsible use</h2>
        <p className="sub">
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

      <section className="section cta-band" id="cta">
        <h2>Start capturing into Figma</h2>
        <p className="sub">
          Try the live demo, then install the kit in your app.
        </p>
        <div className="cta-row">
          <a className="btn btn-primary" href="#demo">
            Live demo
          </a>
          <Link className="btn btn-ghost" href="/playground">
            Playground
          </Link>
          <a className="btn btn-ghost" href="#chrome">
            Add to Chrome
          </a>
        </div>
      </section>

      <section className="section" id="changelog">
        <h2>Changelog</h2>
        <p className="sub">Product updates</p>
        <ul className="notice">
          <li>
            <strong>0.4.0</strong> — Phase 3: CLI (open/file/batch/skill/auth),
            Cursor/Claude deeplinks, publish-ready packages, llms/robots.
          </li>
          <li>
            <strong>0.3.0</strong> — Framework DX: Vite / Next / React helpers,
            Alt+Shift+C, five stack guides.
          </li>
          <li>
            <strong>0.2.0</strong> — Journey Clipboard Vault: multi-step Mode A
            memory, paste-next / guided paste-all.
          </li>
          <li>
            <strong>0.1.0</strong> — Core allowlist, picker, history; floating
            capture UI; live demo with <code>force: true</code>.
          </li>
        </ul>
      </section>

      <footer className="footer">
        <span>© Capture Kit. All rights reserved.</span>
        <span>
          Soft crawl policy:{" "}
          <a href="/robots.md">robots.md</a> ·{" "}
          <a href="/llms.txt">llms.txt</a> (advisory — not DRM)
        </span>
        <span>
          <a
            href="https://developers.figma.com/docs/figma-mcp-server/code-to-canvas/"
            target="_blank"
            rel="noreferrer"
          >
            Figma Code to Canvas{" "}
            <ExternalLink size={12} style={{ display: "inline" }} />
          </a>
        </span>
      </footer>
    </div>
  );
}
