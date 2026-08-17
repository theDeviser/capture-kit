import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Aperture,
  AppWindow,
  ChevronDown,
  Chrome,
  ClipboardCopy,
  Copy,
  ExternalLink,
  Layers,
  Package,
  Terminal,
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

const FAQ: { q: string; a: string }[] = [
  {
    q: "Is this a screenshot tool?",
    a: "No. Capture Kit orchestrates Figma Code to Canvas so you get editable layers — not a flat image. Conversion stays with Figma’s engine.",
  },
  {
    q: "Why Paste next instead of one paste for the whole journey?",
    a: "The OS clipboard holds one payload at a time. Paste next writes the next journey step, you ⌘V in Figma, then repeat. Compose & copy once is an experimental single-payload option.",
  },
  {
    q: "Do you vendor capture.js?",
    a: "Never. We always load https://mcp.figma.com/mcp/html-to-design/capture.js from Figma’s CDN. Details in Docs.",
  },
  {
    q: "How does PII scrub work?",
    a: "Default-on local heuristics mask passwords, emails, cards, and secret-like text in the DOM before capture, then restore. Disable with piiScrub: false. Not a compliance certification.",
  },
  {
    q: "Can I capture any site?",
    a: "Only pages you own or have permission to capture. The kit defaults to allowlisted localhost / development hosts.",
  },
  {
    q: "Where does journey data live?",
    a: "Local-first (browser storage / extension storage / Mac companion file). No payload telemetry by default.",
  },
];

const ease = [0.25, 1, 0.5, 1] as const;

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

function SiteNav() {
  return (
    <header className="nav-shell">
      <div className="nav">
        <Link className="brand" href="/">
          <Aperture size={22} strokeWidth={2.25} />
          Capture Kit
        </Link>
        <nav className="nav-links" aria-label="Primary">
          <a href="#proof">Proof</a>
          <a href="#plans">Plans</a>
          <a href="#privacy-scrub">Privacy</a>
          <Link href="/docs">Docs</Link>
          <Link href="/playground">Playground</Link>
        </nav>
        <a className="btn btn-primary btn-nav" href="#demo">
          Start capturing
        </a>
      </div>
    </header>
  );
}

function SurfacesStrip({ id }: { id?: string }) {
  return (
    <section className="section surfaces" id={id}>
      <Reveal>
        <p className="eyebrow">Product surfaces</p>
        <h2>Capture where you already work</h2>
        <p className="sub">
          Same paste-centric journey — npm kit, Chrome, CLI agents, and a Mac
          companion coach.
        </p>
        <ul className="surface-grid">
          <li>
            <Package size={22} strokeWidth={1.75} />
            <strong>Web kit</strong>
            <span>npm · Vite · Next · React</span>
          </li>
          <li>
            <Chrome size={22} strokeWidth={1.75} />
            <strong>Chrome</strong>
            <span>Any localhost tab</span>
          </li>
          <li>
            <Terminal size={22} strokeWidth={1.75} />
            <strong>CLI + agents</strong>
            <span>Cursor · Claude · batch</span>
          </li>
          <li>
            <AppWindow size={22} strokeWidth={1.75} />
            <strong>Mac companion</strong>
            <span>Journey coach scaffold</span>
          </li>
        </ul>
      </Reveal>
    </section>
  );
}

export function App() {
  const [tab, setTab] = useState("Vite React");
  const [copied, setCopied] = useState<"prompt" | "install" | null>(null);
  const [openFaq, setOpenFaq] = useState(0);
  const reduce = useReducedMotion();

  const copy = async (text: string, which: "prompt" | "install") => {
    await navigator.clipboard.writeText(text);
    setCopied(which);
    window.setTimeout(() => setCopied(null), 1600);
  };

  const heroMotion = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
      };

  return (
    <div className="page">
      <div className="canvas-grid" aria-hidden="true" />
      <SiteNav />

      <section className="hero" aria-labelledby="hero-title">
        <motion.div
          className="hero-copy"
          {...heroMotion}
          transition={{ duration: 0.6, ease }}
        >
          <p className="hero-brand">Capture Kit</p>
          <motion.h1
            id="hero-title"
            {...heroMotion}
            transition={{ duration: 0.65, ease, delay: 0.08 }}
          >
            Live UI into editable Figma layers
          </motion.h1>
          <motion.p
            className="lede"
            {...heroMotion}
            transition={{ duration: 0.65, ease, delay: 0.14 }}
          >
            Capture a screen or component, curate a journey, paste editable
            frames. No screenshots — conversion stays with Figma.
          </motion.p>
          <motion.div
            className="cta-row"
            {...heroMotion}
            transition={{ duration: 0.65, ease, delay: 0.2 }}
          >
            <a className="btn btn-primary" href="#demo">
              Try the live demo
            </a>
            <Link className="btn btn-ghost" href="/docs">
              Docs
            </Link>
          </motion.div>
        </motion.div>
        <motion.div
          className="hero-visual"
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, y: 36 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.75, ease, delay: 0.18 },
              })}
        >
          <HeroJourneyMock />
        </motion.div>
      </section>

      <section className="section metrics" id="metrics">
        <Reveal>
          <p className="eyebrow">Design handoff, faster</p>
          <h2>Built for how design–eng actually works</h2>
          <ul className="metric-grid">
            <li>
              <strong>0 MCP calls</strong>
              <span>Mode A clipboard paste — no seat burn for humans</span>
            </li>
            <li>
              <strong>Multi-step memory</strong>
              <span>Journey vault without re-capturing the same flow</span>
            </li>
            <li>
              <strong>PII masked by default</strong>
              <span>Local scrub before payload hits the clipboard</span>
            </li>
          </ul>
        </Reveal>
      </section>

      <section className="section proof" id="proof">
        <Reveal>
          <p className="eyebrow">Before → after</p>
          <h2>Not a screenshot. Editable layers.</h2>
          <p className="sub">
            Flat captures die in Figma. Capture Kit writes Figma’s paste payload
            so you land real frames, text, and auto-layout — then iterate.
          </p>
          <div className="proof-split">
            <figure className="proof-panel proof-before">
              <figcaption>Before</figcaption>
              <div className="proof-fake-shot" aria-hidden="true">
                <span className="proof-badge">PNG / flatten</span>
                <div className="proof-blocks">
                  <div />
                  <div />
                  <div />
                </div>
              </div>
              <p>Locked pixels. No type. No components.</p>
            </figure>
            <figure className="proof-panel proof-after">
              <figcaption>After</figcaption>
              <div className="proof-layers" aria-hidden="true">
                <span className="proof-badge proof-badge-ok">Editable</span>
                <ul>
                  <li>Frame · Checkout</li>
                  <li>Text · Headline</li>
                  <li>Auto layout · Row</li>
                  <li>Instance · Button</li>
                </ul>
              </div>
              <p>Paste into any file — Mode A clipboard path.</p>
            </figure>
          </div>
        </Reveal>
      </section>

      <section className="section" id="plans">
        <Reveal>
          <p className="eyebrow">Every Figma plan</p>
          <h2>MCP quotas shouldn’t block designers</h2>
          <p className="sub">
            Pro, Team, and Enterprise seats limit MCP tool calls. Mode B (send
            to file) uses those calls. Capture Kit’s human path is Mode A —
            clipboard paste — so you are not burning MCP for everyday handoff.
            We do not bypass Figma security; we avoid the quota path when paste
            is enough.
          </p>
          <div className="plan-grid">
            <article>
              <h3>Pro</h3>
              <p>Clipboard paste works without MCP. Agents still use Mode B when needed.</p>
            </article>
            <article>
              <h3>Team</h3>
              <p>Shared journeys stay local. Paste next keeps one OS clipboard slot honest.</p>
            </article>
            <article>
              <h3>Enterprise</h3>
              <p>Same Mode A path — no invented blob APIs, no vendor of capture.js.</p>
            </article>
          </div>
        </Reveal>
      </section>

      <section className="section" id="how">
        <Reveal>
          <p className="eyebrow">How it works</p>
          <h2>Three steps to first paste</h2>
          <ol className="how-steps">
            <li>
              <strong>Install</strong>
              <span>DevDependency + mount in development.</span>
            </li>
            <li>
              <strong>Capture</strong>
              <span>Entire screen or element — journey or copy once.</span>
            </li>
            <li>
              <strong>Place</strong>
              <span>Paste next → focus Figma → ⌘V. Repeat.</span>
            </li>
          </ol>
        </Reveal>
      </section>

      <SurfacesStrip id="surfaces" />

      <section className="section" id="journey">
        <Reveal>
          <p className="eyebrow">Journey vault</p>
          <h2>Multi-step memory, one clipboard at a time</h2>
          <p className="sub">
            Store many Mode A payloads locally. Review, rename, reorder. Paste
            next restores one step — honest about OS clipboard limits. Hosted in
            the npm/extension panel today; Mac companion coaches the same flow.
          </p>
          <div className="journey-band">
            <div>
              <Layers size={20} />
              <strong>Add to journey</strong>
              <span>Append capture without overwriting history</span>
            </div>
            <div>
              <ClipboardCopy size={20} />
              <strong>Paste next</strong>
              <span>Write clipboard → Figma ⌘V → next</span>
            </div>
            <div>
              <AppWindow size={20} />
              <strong>Compose (experimental)</strong>
              <span>Optional one-shot multi-payload copy</span>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section" id="privacy-scrub">
        <Reveal>
          <p className="eyebrow">Privacy-friendly by default</p>
          <h2>Credentials stay off the clipboard</h2>
          <p className="sub">
            Capturing a live screen can include passwords, emails, and IDs.
            Capture Kit runs a <strong>local</strong> scrub before serialization —
            masking fields into presets — then restores the page. No cloud model.
            Toggle off for raw capture when you own the content.
          </p>
          <div className="scrub-compare">
            <div>
              <span className="proof-badge">Raw risk</span>
              <code>password=hunter2 · a@corp.com</code>
            </div>
            <div>
              <span className="proof-badge proof-badge-ok">Scrubbed</span>
              <code>•••••••• · [email]</code>
            </div>
          </div>
          <p className="sub">
            <Link href="/privacy">Privacy</Link> · <Link href="/docs#privacy-scrub">Docs</Link>
          </p>
        </Reveal>
      </section>

      <section className="section" id="social">
        <Reveal>
          <p className="eyebrow">Early signal</p>
          <h2>What teams want from handoff</h2>
          <p className="sub social-note">
            Illustrative quotes until customer case studies ship.
          </p>
          <div className="quote-grid">
            <blockquote>
              <p>
                “I need editable layers from localhost — not another PNG dump —
                without spending MCP quota on every paste.”
              </p>
              <footer>Design engineer · product team</footer>
            </blockquote>
            <blockquote>
              <p>
                “Journey memory with Paste next matches how we actually place
                screens in Figma — one clipboard slot at a time.”
              </p>
              <footer>Product designer · multi-step flow</footer>
            </blockquote>
            <blockquote>
              <p>
                “Default PII scrub is the difference between demo-safe captures
                and accidentally shipping credentials into a file.”
              </p>
              <footer>Security-conscious founder</footer>
            </blockquote>
          </div>
        </Reveal>
      </section>

      <section className="section" id="demo">
        <Reveal>
          <h2>Live demo</h2>
          <p className="sub">
            Capture is force-enabled here. Choose <strong>Add to journey</strong>{" "}
            or <strong>Copy once</strong>. Open <strong>Journey</strong> → Paste
            next → Figma ⌘V. Second screen:{" "}
            <Link href="/playground">playground</Link>.
          </p>
          <div className="demo-frame" data-demo-surface="true">
            <h3>Sample product surface</h3>
            <p>
              Pretend this is your localhost app. Capture it into Figma as
              editable layers — not a flat image.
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
        </Reveal>
      </section>

      <section className="section" id="get-started">
        <Reveal>
          <p className="eyebrow">Get started</p>
          <h2>Install, agents, Chrome, playground</h2>
          <p className="sub">
            Secondary paths — kept off the hero so you can start with one click.
          </p>
          <div className="cta-row">
            <a className="btn btn-ghost" href="#install">
              Framework install
            </a>
            <Link className="btn btn-ghost" href="/playground">
              Playground
            </Link>
            <a className="btn btn-ghost" href="#chrome">
              Add to Chrome
            </a>
            <Link className="btn btn-ghost" href="/docs">
              Full docs
            </Link>
          </div>
          <AgentInstallButtons />
        </Reveal>
      </section>

      <section className="section" id="install">
        <Reveal>
          <h2>Install</h2>
          <p className="sub">
            Package <code>{PACKAGE_NAME}</code>. DevDependency; production no-op
            unless <code>force</code> or <code>CANVAS_CAPTURE=1</code>. Hotkey:{" "}
            <code>Alt+Shift+C</code>.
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
        </Reveal>
      </section>

      <section className="section" id="agent">
        <Reveal>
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
        </Reveal>
      </section>

      <section className="section" id="modes">
        <Reveal>
          <h2>Clipboard vs Send to Figma file</h2>
          <p className="sub">Two paths — pick based on seat and MCP quota.</p>
          <div className="mode-grid">
            <article className="mode-card">
              <Layers size={22} />
              <h3>Mode A — Clipboard</h3>
              <p>
                Default for humans. Capture copies a Figma paste payload; paste
                into any file. Journey vault extends this with multi-step memory.
              </p>
            </article>
            <article className="mode-card">
              <ExternalLink size={22} />
              <h3>Mode B — Send to file</h3>
              <p>
                MCP <code>generate_figma_design</code> + poll. Powerful for
                agents and CI — uses seat and rate limits.
              </p>
            </article>
          </div>
        </Reveal>
      </section>

      <section className="section" id="integrations">
        <Reveal>
          <h2>Works with your stack</h2>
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
        </Reveal>
      </section>

      <section className="section" id="chrome">
        <Reveal>
          <h2>Add to Chrome</h2>
          <p className="sub">
            Capture any localhost tab — load unpacked while we prepare the Web
            Store listing.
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
        </Reveal>
      </section>

      <section className="section" id="trust">
        <Reveal>
          <p className="eyebrow">Trust</p>
          <h2>Privacy & responsible use</h2>
          <p className="sub">
            Capture only pages you own or may capture. Vault payloads can contain
            PII — local-first, no payload telemetry by default. See{" "}
            <Link href="/privacy">Privacy</Link> and{" "}
            <a
              href="https://developers.figma.com/docs/figma-mcp-server/code-to-canvas/"
              target="_blank"
              rel="noreferrer"
            >
              Figma Code to Canvas
            </a>
            . We never vendor <code>capture.js</code>.
          </p>
        </Reveal>
      </section>

      <section className="section faq" id="faq">
        <Reveal>
          <p className="eyebrow">FAQ</p>
          <h2>Good questions.</h2>
          <div className="faq-list">
            {FAQ.map((item, i) => {
              const open = openFaq === i;
              return (
                <div key={item.q} className="faq-item" data-open={open}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? -1 : i)}
                  >
                    {item.q}
                    <ChevronDown size={18} />
                  </button>
                  {open ? <p className="faq-a">{item.a}</p> : null}
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      <SurfacesStrip id="platforms" />

      <section className="section cta-band" id="cta">
        <Reveal>
          <h2>Start capturing into Figma</h2>
          <p className="sub">
            Try the live demo, install the kit, or load the Chrome extension.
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
        </Reveal>
      </section>

      <footer className="footer">
        <span>© Capture Kit. All rights reserved.</span>
        <span>
          <Link href="/privacy">Privacy</Link>
          {" · "}
          Soft crawl: <a href="/robots.md">robots.md</a> ·{" "}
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
