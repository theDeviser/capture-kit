import { useCallback, useEffect, useState } from "react";
import {
  Aperture,
  ClipboardCopy,
  ExternalLink,
  Layers,
  RefreshCw,
} from "lucide-react";
import {
  ensureActiveJourney,
  listJourneys,
  selectedSteps,
  type Journey,
} from "@canvaskit/core";

/**
 * Mac companion Journey coach — paste-centric (no OS canvas DnD).
 * Shares vault schema via localStorage when running in a browser; Tauri
 * can later map ~/.canvaskit/ vault file to the same types.
 */
export function App() {
  const [journey, setJourney] = useState<Journey | null>(null);
  const [status, setStatus] = useState("Ready");

  const refresh = useCallback(() => {
    const active = ensureActiveJourney();
    const list = listJourneys();
    setJourney(list.find((j) => j.id === active.id) ?? list[0] ?? active);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const steps = journey ? selectedSteps(journey) : [];
  const next = steps[0];

  const pasteNextCoach = () => {
    if (!next) {
      setStatus("No selected steps — capture from the web kit or extension first.");
      return;
    }
    setStatus(
      `Paste next: focus Figma → ⌘V for “${next.label}”, then return here for the next step.`,
    );
  };

  const composeCoach = () => {
    if (steps.length === 0) {
      setStatus("Nothing to compose — add journey steps from Capture Kit first.");
      return;
    }
    setStatus(
      `Compose coach: use Journey → Compose & copy once in the npm/extension panel (experimental), then paste once in Figma.`,
    );
  };

  return (
    <div className="desk">
      <header className="desk-bar">
        <div className="desk-brand">
          <Aperture size={20} strokeWidth={2.25} />
          Capture Kit
        </div>
        <button type="button" className="icon-btn" onClick={refresh} title="Refresh">
          <RefreshCw size={16} />
        </button>
      </header>

      <main className="desk-main">
        <p className="eyebrow">Mac companion · scaffold</p>
        <h1>Journey coach</h1>
        <p className="lede">
          Paste-centric place path. This shell reads the shared journey vault
          schema and coaches Paste next / Compose — it does not invent Figma
          drag-and-drop.
        </p>

        <section className="panel">
          <h2>
            <Layers size={16} /> Active journey
          </h2>
          {journey ? (
            <>
              <p className="journey-name">{journey.name}</p>
              <p className="muted">
                {journey.steps.length} step(s) · {steps.length} selected
              </p>
              <ol className="step-list">
                {journey.steps.map((s) => (
                  <li key={s.id} data-selected={s.selected !== false}>
                    {s.label}
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <p className="muted">
              No local journey yet. Capture with the npm kit or Chrome extension
              on localhost, then refresh.
            </p>
          )}
        </section>

        <div className="coach-row">
          <button type="button" className="btn primary" onClick={pasteNextCoach}>
            <ClipboardCopy size={16} /> Paste next
          </button>
          <button type="button" className="btn" onClick={composeCoach}>
            Compose coach
          </button>
        </div>

        <p className="status" role="status">
          {status}
        </p>

        <section className="panel help">
          <h2>Deep links</h2>
          <ul>
            <li>
              Marketing demo:{" "}
              <a href="http://localhost:5173/" target="_blank" rel="noreferrer">
                localhost:5173 <ExternalLink size={12} />
              </a>
            </li>
            <li>
              Playground:{" "}
              <a
                href="http://localhost:5173/playground"
                target="_blank"
                rel="noreferrer"
              >
                /playground
              </a>
            </li>
          </ul>
          <p className="muted small">
            Vault file path (Tauri roadmap): <code>~/.canvaskit/journey-vault.json</code>
          </p>
        </section>
      </main>
    </div>
  );
}
