import { Aperture, ExternalLink } from "lucide-react";
import { Link } from "./router";

/** Marketing privacy stub — Web Store prep; expands from figma-docs/09. */
export function Privacy() {
  return (
    <div className="page page-narrow">
      <header className="nav-shell">
        <div className="nav">
          <Link className="brand" href="/">
            <Aperture size={22} strokeWidth={2.25} />
            Capture Kit
          </Link>
          <nav className="nav-links" aria-label="Primary">
            <Link href="/">Home</Link>
            <Link href="/playground">Playground</Link>
          </nav>
        </div>
      </header>

      <article className="section privacy-doc">
        <p className="eyebrow">Legal / trust</p>
        <h1>Privacy</h1>
        <p>
          Capture only pages you own or may capture. Vault payloads can contain
          PII — local-first, no payload telemetry by default. Phase 6 adds
          default-on <strong>local PII scrub</strong> before Mode A capture
          (heuristics, not a compliance cert). See product docs{" "}
          <code>figma-docs/12-privacy-scrub-engine.md</code>.
        </p>

        <h2>What we process</h2>
        <ul>
          <li>
            <strong>Capture payloads</strong> — HTML/CSS snapshots for Figma paste
            may include on-page text and PII from pages you capture. Stored in
            browser localStorage, extension <code>chrome.storage.local</code>, or
            the Mac companion vault file — not uploaded by default.
          </li>
          <li>
            <strong>No payload telemetry by default</strong> — we do not ship
            journey clipboard contents to Capture Kit servers in the MVP.
          </li>
          <li>
            <strong>Figma CDN</strong> — <code>capture.js</code> loads from{" "}
            <code>https://mcp.figma.com/…</code>; Figma’s terms apply to
            conversion.
          </li>
        </ul>

        <h2>Responsible use</h2>
        <p>
          Capture only pages you own or have permission to capture. Do not use
          Capture Kit to exfiltrate third-party content without rights.
        </p>

        <h2>Source of truth</h2>
        <p>
          Product legal/trust notes:{" "}
          <code>figma-docs/09-legal-trust-responsible-use.md</code> in the
          repository. Soft crawl policy:{" "}
          <a href="/robots.md">robots.md</a> · <a href="/llms.txt">llms.txt</a>.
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
        <Link href="/">Home</Link>
      </footer>
    </div>
  );
}
