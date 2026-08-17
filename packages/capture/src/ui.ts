import {
  DATA_H2D_IGNORE,
  captureForClipboard,
  clearHistory,
  formatProvenanceMarkdown,
  listHistory,
  startElementPicker,
  type HistoryRecord,
} from "@canvaskit/core";
import type { InitCaptureOptions } from "./types.js";

type StatusTone = "idle" | "busy" | "ok" | "err";

function icon(paths: string): string {
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

const ICONS = {
  camera: icon(
    '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  ),
  crosshair: icon(
    '<circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
  ),
  history: icon(
    '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
  ),
  x: icon('<path d="M18 6 6 18M6 6l12 12"/>'),
};

export function mountCaptureUi(
  root: HTMLElement,
  options: InitCaptureOptions,
): { setStatus: (msg: string, tone?: StatusTone) => void } {
  root.replaceChildren();

  const panel = document.createElement("div");
  panel.setAttribute(DATA_H2D_IGNORE, "true");
  panel.style.cssText = [
    "display:flex",
    "flex-direction:column",
    "gap:8px",
    "align-items:flex-end",
  ].join(";");

  const status = document.createElement("div");
  status.setAttribute(DATA_H2D_IGNORE, "true");
  status.style.cssText = [
    "max-width:280px",
    "padding:8px 10px",
    "border-radius:8px",
    "font:500 12px/1.35 ui-sans-serif,system-ui,sans-serif",
    "background:#1a1d24",
    "color:#e8eaed",
    "display:none",
  ].join(";");

  const bar = document.createElement("div");
  bar.setAttribute(DATA_H2D_IGNORE, "true");
  bar.setAttribute("role", "toolbar");
  bar.setAttribute("aria-label", "Canvas Capture Kit");
  bar.style.cssText = [
    "display:flex",
    "gap:6px",
    "padding:8px",
    "border-radius:14px",
    "background:#12141a",
    "color:#f4f5f7",
    "box-shadow:0 8px 28px rgba(0,0,0,0.28)",
    "border:1px solid rgba(255,255,255,0.08)",
  ].join(";");

  const historyPanel = document.createElement("div");
  historyPanel.setAttribute(DATA_H2D_IGNORE, "true");
  historyPanel.hidden = true;
  historyPanel.style.cssText = [
    "width:300px",
    "max-height:320px",
    "overflow:auto",
    "padding:12px",
    "border-radius:12px",
    "background:#f7f6f2",
    "color:#1a1d24",
    "font:13px/1.4 ui-sans-serif,system-ui,sans-serif",
    "box-shadow:0 8px 28px rgba(0,0,0,0.18)",
    "border:1px solid #e4e1d8",
  ].join(";");

  const setStatus = (msg: string, tone: StatusTone = "idle") => {
    if (!msg) {
      status.style.display = "none";
      status.textContent = "";
      return;
    }
    status.style.display = "block";
    status.textContent = msg;
    status.style.background =
      tone === "err" ? "#3b1515" : tone === "ok" ? "#14301f" : "#1a1d24";
  };

  const mkBtn = (label: string, svg: string, onClick: () => void) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute(DATA_H2D_IGNORE, "true");
    btn.title = label;
    btn.setAttribute("aria-label", label);
    btn.innerHTML = svg;
    btn.style.cssText = [
      "all:unset",
      "box-sizing:border-box",
      "display:inline-flex",
      "align-items:center",
      "justify-content:center",
      "width:36px",
      "height:36px",
      "border-radius:10px",
      "cursor:pointer",
      "color:#f4f5f7",
      "background:transparent",
    ].join(";");
    btn.addEventListener("mouseenter", () => {
      btn.style.background = "rgba(255,255,255,0.1)";
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.background = "transparent";
    });
    btn.addEventListener("click", onClick);
    return btn;
  };

  const runCapture = async (selector?: string) => {
    setStatus("Capturing… paste into Figma with ⌘V / Ctrl+V", "busy");
    try {
      await captureForClipboard({
        selector,
        delay: options.delay,
        suppressFigmaUi: options.suppressFigmaUi,
      });
      setStatus("Copied for Figma — paste into an open file", "ok");
      renderHistory();
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Capture failed";
      setStatus(msg, "err");
    }
  };

  const renderHistory = () => {
    const records = listHistory().slice().reverse();
    historyPanel.replaceChildren();
    const head = document.createElement("div");
    head.style.cssText =
      "display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-weight:600";
    head.innerHTML = `<span>History</span>`;
    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.textContent = "Clear";
    clearBtn.setAttribute(DATA_H2D_IGNORE, "true");
    clearBtn.style.cssText =
      "all:unset;cursor:pointer;font:500 12px system-ui;color:#0b6bcb";
    clearBtn.addEventListener("click", () => {
      clearHistory();
      renderHistory();
    });
    head.appendChild(clearBtn);
    historyPanel.appendChild(head);

    if (!records.length) {
      const empty = document.createElement("p");
      empty.style.margin = "0";
      empty.style.color = "#5c6170";
      empty.textContent = "No captures yet.";
      historyPanel.appendChild(empty);
      return;
    }

    for (const record of records) {
      historyPanel.appendChild(historyItem(record));
    }
  };

  const historyItem = (record: HistoryRecord) => {
    const row = document.createElement("div");
    row.setAttribute(DATA_H2D_IGNORE, "true");
    row.style.cssText =
      "padding:8px 0;border-top:1px solid #e4e1d8;display:flex;flex-direction:column;gap:4px";
    const title = document.createElement("div");
    title.style.fontWeight = "600";
    title.textContent = record.pageTitle || "(untitled)";
    const meta = document.createElement("div");
    meta.style.cssText = "font-size:11px;color:#5c6170;word-break:break-all";
    meta.textContent = `${record.selector} · ${new Date(record.capturedAt).toLocaleString()}`;
    const copy = document.createElement("button");
    copy.type = "button";
    copy.textContent = "Copy provenance";
    copy.setAttribute(DATA_H2D_IGNORE, "true");
    copy.style.cssText =
      "all:unset;cursor:pointer;font:500 12px system-ui;color:#0b6bcb;align-self:flex-start";
    copy.addEventListener("click", async () => {
      await navigator.clipboard.writeText(formatProvenanceMarkdown(record));
      setStatus("Provenance copied", "ok");
    });
    row.append(title, meta, copy);
    return row;
  };

  bar.append(
    mkBtn("Entire screen", ICONS.camera, () => {
      void runCapture("*");
    }),
    mkBtn("Select element", ICONS.crosshair, async () => {
      setStatus("Pick an element…", "busy");
      try {
        const { selector } = await startElementPicker();
        await runCapture(selector);
      } catch (e) {
        const code = (e as { code?: string })?.code;
        if (code === "picker-cancelled") {
          setStatus("");
          return;
        }
        setStatus(e instanceof Error ? e.message : "Picker failed", "err");
      }
    }),
    mkBtn("History", ICONS.history, () => {
      setStatus("");
      historyPanel.hidden = !historyPanel.hidden;
      if (!historyPanel.hidden) renderHistory();
    }),
  );

  panel.append(status, historyPanel, bar);
  root.appendChild(panel);
  return { setStatus };
}
