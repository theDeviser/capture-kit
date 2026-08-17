import { useId, useState } from "react";
import { PACKAGE_NAME } from "@canvaskit/capture";
import { ClaudeIcon, CursorIcon } from "./icons";

export const AGENT_PROMPT = `Install ${PACKAGE_NAME} as a devDependency.
Add: import '${PACKAGE_NAME}/auto' to the app entry (dev only),
OR call initCapture() from '${PACKAGE_NAME}'.
Confirm the capture button appears on localhost and can capture
entire screen or a selected element for paste into Figma.`;

const NPX_CURSOR =
  "npx --yes @canvaskit/cli skill install --cursor --project";
const NPX_CLAUDE =
  "npx --yes @canvaskit/cli skill install --claude --global";

export function cursorInstallPrompt(): string {
  return [
    "Install Capture Kit into this project for Cursor.",
    "",
    "1. Run this in the project root (installs the Cursor skill):",
    `   ${NPX_CURSOR}`,
    "",
    "2. Then wire the npm kit:",
    AGENT_PROMPT,
    "",
    "3. Confirm the floating capture control on localhost, then paste into Figma.",
    "Never vendor Figma capture.js.",
  ].join("\n");
}

export function claudeInstallPrompt(): string {
  return [
    "Install Capture Kit for Claude Code.",
    "",
    "1. Run:",
    `   ${NPX_CLAUDE}`,
    "",
    "2. Verify the skill appears (e.g. /capture-kit), then wire the app:",
    AGENT_PROMPT,
    "",
    "Never vendor Figma capture.js. Prefer development-only imports.",
  ].join("\n");
}

/** https://cursor.com/link/prompt — opens Cursor with a confirmable prompt */
export function cursorPromptWebLink(text: string): string {
  const url = new URL("https://cursor.com/link/prompt");
  url.searchParams.set("text", text);
  return url.toString();
}

export function cursorPromptAppLink(text: string): string {
  const url = new URL("cursor://anysphere.cursor-deeplink/prompt");
  url.searchParams.set("text", text);
  return url.toString();
}

export function claudeDeeplink(prompt: string): string {
  return `claude-cli://open?q=${encodeURIComponent(prompt)}`;
}

type Props = {
  compact?: boolean;
};

export function AgentInstallButtons({ compact = false }: Props) {
  const titleId = useId();
  const [modal, setModal] = useState<"cursor" | "claude" | null>(null);
  const [copied, setCopied] = useState(false);

  const copyAll = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const onCursor = () => {
    const prompt = cursorInstallPrompt();
    // Prefer web link (works from browser → Cursor), then app scheme.
    const web = cursorPromptWebLink(prompt);
    window.open(web, "_blank", "noopener,noreferrer");
    // Also fire protocol handler for environments that support it.
    window.setTimeout(() => {
      window.location.href = cursorPromptAppLink(prompt);
    }, 400);
    setModal("cursor");
  };

  const onClaude = () => {
    const prompt = claudeInstallPrompt();
    window.location.href = claudeDeeplink(prompt);
    setModal("claude");
  };

  return (
    <>
      <div className={compact ? "agent-btns agent-btns-compact" : "agent-btns"}>
        <button
          type="button"
          className="agent-btn agent-btn-cursor"
          onClick={onCursor}
          aria-haspopup="dialog"
        >
          <CursorIcon size={16} className="agent-btn-icon" />
          <span>Add to Cursor</span>
        </button>
        <button
          type="button"
          className="agent-btn agent-btn-claude"
          onClick={onClaude}
          aria-haspopup="dialog"
        >
          <ClaudeIcon size={16} className="agent-btn-icon" />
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
                  We opened Cursor with a pre-filled install prompt — review and
                  confirm in the IDE
                </li>
                <li>
                  Or run: <code>{NPX_CURSOR}</code>
                </li>
                <li>
                  Skill file:{" "}
                  <a href="/skills/cursor/SKILL.md" download>
                    download SKILL.md
                  </a>
                </li>
              </ol>
            ) : (
              <ol>
                <li>
                  We opened <code>claude-cli://</code> with an install prompt —
                  press Enter in Claude Code after reviewing it
                </li>
                <li>
                  Or run: <code>{NPX_CLAUDE}</code>
                </li>
                <li>
                  Skill file:{" "}
                  <a href="/skills/claude/SKILL.md" download>
                    download SKILL.md
                  </a>
                </li>
              </ol>
            )}
            {modal === "claude" && (
              <pre className="pre agent-modal-pre">
                {claudeDeeplink(claudeInstallPrompt())}
              </pre>
            )}
            {modal === "cursor" && (
              <pre className="pre agent-modal-pre">
                {cursorPromptWebLink(cursorInstallPrompt())}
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
                      ? `${NPX_CURSOR}\n\n${cursorInstallPrompt()}`
                      : `${NPX_CLAUDE}\n\n${claudeInstallPrompt()}`,
                  )
                }
              >
                {copied ? "Copied" : "Copy npx + prompt"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
