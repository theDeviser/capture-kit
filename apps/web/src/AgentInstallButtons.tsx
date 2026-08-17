import { useEffect, useId, useState } from "react";
import { PACKAGE_NAME } from "@canvaskit/capture";

export const AGENT_PROMPT = `Install ${PACKAGE_NAME} as a devDependency.
Add: import '${PACKAGE_NAME}/auto' to the app entry (dev only),
OR call initCapture() from '${PACKAGE_NAME}'.
Confirm the capture button appears on localhost and can capture
entire screen or a selected element for paste into Figma.`;

const getCursorSteps = (origin: string) => `Capture Kit — add to Cursor

1. Create .cursor/skills/capture-kit/SKILL.md in your project (or user skills folder).
2. Paste the skill contents from ${origin}/skills/cursor/SKILL.md (also copied to your clipboard with this action).
3. In chat, ask Cursor to wire Capture Kit using the skill.
4. Or paste this prompt:

${AGENT_PROMPT}`;

function claudeDeeplink(prompt: string): string {
  return `claude-cli://open?q=${encodeURIComponent(prompt)}`;
}

type Props = {
  compact?: boolean;
};

export function AgentInstallButtons({ compact = false }: Props) {
  const titleId = useId();
  const [modal, setModal] = useState<"cursor" | "claude" | null>(null);
  const [copied, setCopied] = useState(false);
  const [skillText, setSkillText] = useState<string>("");

  useEffect(() => {
    let cancelled = false;
    fetch("/skills/cursor/SKILL.md")
      .then((r) => r.text())
      .then((t) => {
        if (!cancelled) setSkillText(t);
      })
      .catch(() => {
        if (!cancelled) setSkillText(AGENT_PROMPT);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const copyAll = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const onCursor = async () => {
    const origin = window.location.origin;
    const payload = `${skillText}\n\n---\n\n${getCursorSteps(origin)}`;
    await copyAll(payload);
    setModal("cursor");
  };

  const onClaude = async () => {
    const prompt = `${AGENT_PROMPT}\n\nAlso save the Capture Kit skill from this site's /skills/claude/SKILL.md into ~/.claude/skills/capture-kit/SKILL.md or .claude/skills/capture-kit/SKILL.md.`;
    await copyAll(prompt);
    setModal("claude");
    const href = claudeDeeplink(prompt);
    // Attempt deeplink; browsers that block custom schemes still have the modal fallback.
    window.location.href = href;
  };

  return (
    <>
      <div className={compact ? "agent-btns agent-btns-compact" : "agent-btns"}>
        <button
          type="button"
          className="agent-btn agent-btn-cursor"
          onClick={() => void onCursor()}
          aria-haspopup="dialog"
        >
          <CursorGlyph />
          <span>Add to Cursor</span>
        </button>
        <button
          type="button"
          className="agent-btn agent-btn-claude"
          onClick={() => void onClaude()}
          aria-haspopup="dialog"
        >
          <ClaudeGlyph />
          <span>Add to Claude Code</span>
        </button>
      </div>

      {modal && (
        <div
          className="agent-modal-backdrop"
          role="presentation"
          onClick={() => setModal(null)}
        >
          <div
            className="agent-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id={titleId}>
              {modal === "cursor" ? "Add to Cursor" : "Add to Claude Code"}
            </h3>
            {modal === "cursor" ? (
              <ol>
                <li>
                  Skill + prompt {copied ? "copied" : "ready"} — paste into{" "}
                  <code>.cursor/skills/capture-kit/SKILL.md</code>
                </li>
                <li>
                  Or download{" "}
                  <a href="/skills/cursor/SKILL.md" download>
                    SKILL.md
                  </a>
                </li>
                <li>Ask Cursor in chat to install Capture Kit using the skill</li>
              </ol>
            ) : (
              <ol>
                <li>
                  We opened <code>claude-cli://</code> with a pre-filled install
                  prompt (press Enter in Claude Code after reviewing it)
                </li>
                <li>
                  If nothing opened, copy the prompt (already on clipboard) or
                  paste this link into your browser address bar:
                </li>
              </ol>
            )}
            {modal === "claude" && (
              <pre className="pre agent-modal-pre">
                {claudeDeeplink(
                  `${AGENT_PROMPT}\n\nAlso save the Capture Kit skill from this site's /skills/claude/SKILL.md into ~/.claude/skills/capture-kit/SKILL.md.`,
                )}
              </pre>
            )}
            <div className="agent-modal-actions">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setModal(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  void copyAll(
                    modal === "cursor"
                      ? `${skillText}\n\n${AGENT_PROMPT}`
                      : AGENT_PROMPT,
                  )
                }
              >
                {copied ? "Copied" : "Copy again"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function CursorGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4 4h7.5L20 20h-7.5L4 4zm9.2 0H20v7.2L9.2 4z"
      />
    </svg>
  );
}

function ClaudeGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2c.6 0 1.1.3 1.4.9l8.2 16.2c.6 1.2-.3 2.6-1.6 2.6H3.9c-1.3 0-2.2-1.4-1.6-2.6L10.6 2.9c.3-.6.8-.9 1.4-.9zm0 5.2L6.2 18h11.6L12 7.2z"
      />
    </svg>
  );
}
