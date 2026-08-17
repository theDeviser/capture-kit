import { Aperture, ExternalLink } from "lucide-react";
import { PACKAGE_NAME } from "@canvaskit/capture";
import { Link } from "./router";

export function Docs() {
  return (
    <div className="page page-narrow docs-page">
      <header className="nav-shell">
        <div className="nav">
          <Link className="brand" href="/">
            <Aperture size={22} strokeWidth={2.25} />
            Capture Kit
          </Link>
          <nav className="nav-links" aria-label="Primary">
            <Link href="/">Home</Link>
            <Link href="/playground">Playground</Link>
            <Link href="/privacy">Privacy</Link>
          </nav>
        </div>
      </header>

      <article className="section privacy-doc">
        <p className="eyebrow">Documentation</p>
        <h1>Capture Kit docs</h1>
        <p className="lede">
          Orchestrate Figma Code to Canvas from your app — clipboard Mode A,
          journey vault, and local privacy scrub. First paste in under five
          minutes.
        </p>

        <nav className="docs-toc" aria-label="On this page">
          <a href="#first-paste">First paste</a>
          <a href="#install">Install</a>
          <a href="#modes">Modes</a>
          <a href="#journey">Journey</a>
          <a href="#privacy-scrub">Privacy scrub</a>
          <a href="#chrome">Chrome</a>
          <a href="#agents">Agents &amp; CLI</a>
        </nav>

        <h2 id="first-paste">First paste in 5 minutes</h2>
        <ol>
          <li>
            Open the <Link href="/">live demo</Link> (capture is force-enabled).
          </li>
          <li>
            Use the FAB: chevron chooses <strong>Add to journey</strong> or{" "}
            <strong>Copy once</strong>, then Entire screen or Select element.
          </li>
          <li>
            Open Figma → ⌘V / Ctrl+V. For multi-step: Journey → Paste next →
            repeat.
          </li>
        </ol>

        <h2 id="install">Install</h2>
        <p>
          Package <code>{PACKAGE_NAME}</code> as a devDependency. Production is
          a no-op unless <code>force</code> or <code>CANVAS_CAPTURE=1</code>.
          Default hotkey: <code>Alt+Shift+C</code>.
        </p>
        <pre className="pre docs-pre">{`// Vite
import { canvasCapture } from '@canvaskit/vite-plugin'
export default defineConfig({ plugins: [react(), canvasCapture()] })

// or
import '@canvaskit/capture/auto'`}</pre>
        <p>
          Also: <code>@canvaskit/next</code>, <code>@canvaskit/webpack-plugin</code>
          , <code>@canvaskit/astro</code>.
        </p>

        <h2 id="modes">Mode A vs Mode B</h2>
        <ul>
          <li>
            <strong>Mode A — Clipboard:</strong> default for humans. Paste into
            any file. Does not burn Figma MCP call quotas.
          </li>
          <li>
            <strong>Mode B — Send to file:</strong> MCP{" "}
            <code>generate_figma_design</code> + poll. Uses seat and rate limits —
            best for agents/CI.
          </li>
        </ul>

        <h2 id="journey">Journey vault</h2>
        <p>
          Store many Mode A payloads locally. Paste next writes one OS clipboard
          slot at a time. Optional thumbnails preview each step. Compose &amp;
          copy once is experimental.
        </p>

        <h2 id="privacy-scrub">Privacy scrub</h2>
        <p>
          Default-on <strong>local</strong> heuristics mask passwords, emails,
          cards, and secret-like text before capture.js runs, then restore the
          live DOM. Toggle with <code>piiScrub: false</code> for raw capture.
          Not a compliance certification — see <Link href="/privacy">Privacy</Link>{" "}
          and <code>figma-docs/12-privacy-scrub-engine.md</code>.
        </p>

        <h2 id="chrome">Chrome extension</h2>
        <ol>
          <li>
            <code>pnpm --filter @canvaskit/extension build</code>
          </li>
          <li>
            Load unpacked <code>packages/extension/dist</code>
          </li>
          <li>Capture localhost tabs with the same paste-centric flow</li>
        </ol>

        <h2 id="agents">Agents &amp; CLI</h2>
        <pre className="pre docs-pre">{`npx @canvaskit/cli skill install --all
npx @canvaskit/cli --help`}</pre>
        <p>
          Marketing buttons open Cursor / Claude install deeplinks. We never
          vendor <code>capture.js</code> — always Figma CDN.
        </p>

        <p>
          <a
            href="https://developers.figma.com/docs/figma-mcp-server/code-to-canvas/"
            target="_blank"
            rel="noreferrer"
          >
            Figma Code to Canvas{" "}
            <ExternalLink size={12} style={{ display: "inline" }} />
          </a>
        </p>
        <p>
          <Link className="btn btn-primary" href="/">
            Back to home
          </Link>
        </p>
      </article>

      <footer className="footer">
        <span>© Capture Kit. All rights reserved.</span>
        <Link href="/privacy">Privacy</Link>
      </footer>
    </div>
  );
}
