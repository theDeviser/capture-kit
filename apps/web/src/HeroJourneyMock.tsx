import { useEffect, useState } from "react";

const STEPS = ["Capture", "Vault", "Paste"] as const;

/** Animated product mock: Capture → Vault → Paste next */
export function HeroJourneyMock() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % STEPS.length), 2200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="hero-mock" aria-hidden="true">
      <div className="hero-mock-glow" />
      <div className="hero-mock-frame">
        <div className="hero-mock-chrome">
          <span />
          <span />
          <span />
          <em>localhost:5173</em>
        </div>
        <div className="hero-mock-body">
          <div className="hero-mock-app">
            <div className="hero-mock-row" />
            <div className="hero-mock-row short" />
            <div className="hero-mock-tiles">
              <div />
              <div />
              <div />
            </div>
          </div>
          <ol className="hero-mock-steps">
            {STEPS.map((label, idx) => (
              <li key={label} data-active={idx === i ? "true" : "false"}>
                <span className="hero-mock-step-n">{idx + 1}</span>
                <span>{label}</span>
              </li>
            ))}
          </ol>
          <p className="hero-mock-caption">
            {i === 0 && "Add screen or component to journey"}
            {i === 1 && "Review · rename · reorder locally"}
            {i === 2 && "Paste next → Figma ⌘V → repeat"}
          </p>
        </div>
      </div>
    </div>
  );
}
