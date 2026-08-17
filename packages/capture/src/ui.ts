import {
  DATA_H2D_IGNORE,
  addStepToJourney,
  assertFigmaClipboardPayload,
  captureElementPreview,
  captureForClipboard,
  clearHistory,
  consumeInterceptedClipboardPayload,
  ensureActiveJourney,
  formatProvenanceMarkdown,
  getActiveJourney,
  listHistory,
  readClipboardPayload,
  removeStep,
  renameJourney,
  renameStep,
  reorderStep,
  selectedSteps,
  setStepSelected,
  startElementPicker,
  writeClipboardPayload,
  composeAndWriteClipboard,
  type HistoryRecord,
  type Journey,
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
  journey: icon(
    '<path d="M4 19h16"/><path d="M4 5h10"/><path d="M4 12h16"/><circle cx="18" cy="5" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="14" cy="19" r="2"/>',
  ),
  chevronUp: icon('<path d="m18 15-6-6-6 6"/>'),
};

export function mountCaptureUi(
  root: HTMLElement,
  options: InitCaptureOptions,
): { setStatus: (msg: string, tone?: StatusTone) => void } {
  root.replaceChildren();
  ensureActiveJourney("Untitled journey");

  const panel = document.createElement("div");
  panel.setAttribute(DATA_H2D_IGNORE, "true");
  panel.style.cssText =
    "display:flex;flex-direction:column;gap:8px;align-items:flex-end";

  const status = document.createElement("div");
  status.setAttribute(DATA_H2D_IGNORE, "true");
  status.style.cssText =
    "max-width:300px;padding:8px 10px;border-radius:8px;font:500 12px/1.35 ui-sans-serif,system-ui,sans-serif;background:#1a1d24;color:#e8eaed;display:none";

  const bar = document.createElement("div");
  bar.setAttribute(DATA_H2D_IGNORE, "true");
  bar.setAttribute("role", "toolbar");
  bar.setAttribute("aria-label", "Capture Kit");
  bar.style.cssText =
    "display:flex;gap:6px;padding:8px;border-radius:14px;background:var(--ck-surface,#12141a);color:var(--ck-fg,#f4f5f7);box-shadow:0 8px 28px rgba(0,0,0,0.28);border:1px solid rgba(255,255,255,0.08)";

  const sidePanel = document.createElement("div");
  sidePanel.setAttribute(DATA_H2D_IGNORE, "true");
  sidePanel.hidden = true;
  sidePanel.style.cssText =
    "width:320px;max-height:380px;overflow:auto;padding:12px;border-radius:12px;background:#f7f6f2;color:#1a1d24;font:13px/1.4 ui-sans-serif,system-ui,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,0.18);border:1px solid #e4e1d8";

  let sideMode: "history" | "journey" = "history";
  let captureDestination: "copy" | "journey" = "journey";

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
    btn.style.cssText =
      "all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:10px;cursor:pointer;color:#f4f5f7";
    btn.addEventListener("mouseenter", () => {
      btn.style.background = "rgba(255,255,255,0.1)";
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.background = "transparent";
    });
    btn.addEventListener("click", onClick);
    return btn;
  };

  const destWrap = document.createElement("div");
  destWrap.setAttribute(DATA_H2D_IGNORE, "true");
  destWrap.style.cssText = "position:relative;display:inline-flex";

  const destBtn = document.createElement("button");
  destBtn.type = "button";
  destBtn.setAttribute(DATA_H2D_IGNORE, "true");
  destBtn.setAttribute("aria-label", "Capture destination");
  destBtn.setAttribute("aria-haspopup", "menu");
  destBtn.title = "Add to journey or copy once";
  destBtn.innerHTML = ICONS.chevronUp;
  destBtn.style.cssText =
    "all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:10px;cursor:pointer;color:#f4f5f7";
  destBtn.addEventListener("mouseenter", () => {
    destBtn.style.background = "rgba(255,255,255,0.1)";
  });
  destBtn.addEventListener("mouseleave", () => {
    destBtn.style.background = "transparent";
  });

  const destMenu = document.createElement("div");
  destMenu.setAttribute(DATA_H2D_IGNORE, "true");
  destMenu.setAttribute("role", "menu");
  destMenu.hidden = true;
  destMenu.style.cssText =
    "position:absolute;bottom:calc(100% + 6px);left:0;min-width:160px;padding:6px;border-radius:10px;background:#1a1d24;border:1px solid rgba(255,255,255,0.12);box-shadow:0 8px 24px rgba(0,0,0,0.35);z-index:2";

  const syncDestMenu = () => {
    destMenu.replaceChildren();
    for (const [value, label] of [
      ["journey", "Add to journey"],
      ["copy", "Copy once"],
    ] as const) {
      const item = document.createElement("button");
      item.type = "button";
      item.setAttribute(DATA_H2D_IGNORE, "true");
      item.setAttribute("role", "menuitemradio");
      item.setAttribute("aria-checked", String(captureDestination === value));
      item.textContent =
        captureDestination === value ? `✓ ${label}` : label;
      item.style.cssText =
        "all:unset;display:block;width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;font:500 12px/1.3 ui-sans-serif,system-ui,sans-serif;color:#f4f5f7;cursor:pointer";
      item.addEventListener("click", () => {
        captureDestination = value;
        destMenu.hidden = true;
        destBtn.title = label;
        syncDestMenu();
      });
      item.addEventListener("mouseenter", () => {
        item.style.background = "rgba(255,255,255,0.08)";
      });
      item.addEventListener("mouseleave", () => {
        item.style.background = "transparent";
      });
      destMenu.appendChild(item);
    }
  };
  syncDestMenu();
  destBtn.addEventListener("click", () => {
    destMenu.hidden = !destMenu.hidden;
  });
  destWrap.append(destBtn, destMenu);

  const runCapture = async (selector: string, kind: "entire" | "component") => {
    setStatus(
      captureDestination === "journey"
        ? "Capturing to journey…"
        : "Capturing… paste into Figma with ⌘V / Ctrl+V",
      "busy",
    );
    try {
      const result = await captureForClipboard({
        selector,
        delay: options.delay,
        suppressFigmaUi: options.suppressFigmaUi,
        piiScrub: options.piiScrub,
      });
      const scrubNote =
        result.scrub &&
        result.scrub.maskedFields + result.scrub.maskedTextNodes > 0
          ? ` · masked ${result.scrub.maskedFields + result.scrub.maskedTextNodes} PII spots`
          : "";
      if (captureDestination === "journey") {
        const intercepted = consumeInterceptedClipboardPayload();
        const payload =
          intercepted ?? (await readClipboardPayload());
        assertFigmaClipboardPayload(payload);
        const previewDataUrl = await captureElementPreview(selector);
        const journey = ensureActiveJourney();
        addStepToJourney(journey.id, {
          selector,
          captureKind: kind,
          payload,
          previewDataUrl,
        });
        setStatus(
          `Added to journey — open Journey to place later${scrubNote}`,
          "ok",
        );
        if (sideMode === "journey" && !sidePanel.hidden) renderJourney();
      } else {
        setStatus(`Copied for Figma — paste into an open file${scrubNote}`, "ok");
      }
      if (sideMode === "history" && !sidePanel.hidden) renderHistory();
    } catch (e) {
      const code =
        e && typeof e === "object" && "code" in e
          ? String((e as { code?: string }).code)
          : "";
      const msg = e instanceof Error ? e.message : "Capture failed";
      if (code === "clipboard-denied") {
        setStatus(
          "Allow clipboard access to save journey steps (browser permission).",
          "err",
        );
      } else if (code === "vault-full" || code === "vault-quota") {
        setStatus(msg, "err");
      } else {
        setStatus(msg, "err");
      }
    }
  };

  const renderHistory = () => {
    sideMode = "history";
    const records = listHistory().slice().reverse();
    sidePanel.replaceChildren();
    sidePanel.appendChild(panelHeader("History", () => {
      clearHistory();
      renderHistory();
    }, "Clear"));
    if (!records.length) {
      sidePanel.appendChild(emptyText("No captures yet."));
      return;
    }
    for (const record of records) sidePanel.appendChild(historyItem(record));
  };

  const renderJourney = () => {
    sideMode = "journey";
    const journey = ensureActiveJourney();
    sidePanel.replaceChildren();

    const head = document.createElement("div");
    head.setAttribute(DATA_H2D_IGNORE, "true");
    head.style.cssText =
      "display:flex;flex-direction:column;gap:8px;margin-bottom:10px";

    const titleRow = document.createElement("div");
    titleRow.style.cssText =
      "display:flex;justify-content:space-between;align-items:center;font-weight:600";
    titleRow.innerHTML = `<span>Journey</span>`;

    const nameInput = document.createElement("input");
    nameInput.setAttribute(DATA_H2D_IGNORE, "true");
    nameInput.value = journey.name;
    nameInput.style.cssText =
      "width:100%;box-sizing:border-box;padding:6px 8px;border-radius:8px;border:1px solid #e4e1d8;font:inherit";
    nameInput.addEventListener("change", () => {
      renameJourney(journey.id, nameInput.value);
    });

    const notice = document.createElement("p");
    notice.style.cssText = "margin:0;font-size:11px;color:#5c6170";
    notice.textContent =
      "Vault may include page content. PII scrub is on by default (local). Prefer Paste next. Compose is experimental.";

    const actions = document.createElement("div");
    actions.style.cssText = "display:flex;flex-wrap:wrap;gap:6px";
    actions.append(
      textBtn("Paste next", async () => {
        const j = getActiveJourney();
        if (!j) return;
        const next = selectedSteps(j)[0];
        if (!next) {
          setStatus("No selected steps to paste", "err");
          return;
        }
        try {
          await writeClipboardPayload(next.payload);
          setStatus(`Clipboard ready: ${next.label} — paste in Figma (⌘V)`, "ok");
          setStepSelected(j.id, next.id, false);
          renderJourney();
        } catch (e) {
          setStatus(e instanceof Error ? e.message : "Paste next failed", "err");
        }
      }),
      textBtn("Compose & copy once", async () => {
        const j = getActiveJourney();
        if (!j) return;
        const steps = selectedSteps(j);
        if (!steps.length) {
          setStatus("No selected steps", "err");
          return;
        }
        try {
          const { count } = await composeAndWriteClipboard(steps);
          setStatus(
            `Composed ${count} step(s) — paste once in Figma (⌘V). If only one frame appears, use Paste next instead.`,
            "ok",
          );
        } catch (e) {
          setStatus(
            e instanceof Error
              ? `${e.message} — falling back: use Paste next`
              : "Compose failed",
            "err",
          );
        }
      }),
      textBtn("Paste all (guided)", async () => {
        const j = getActiveJourney();
        if (!j) return;
        const steps = selectedSteps(j);
        if (!steps.length) {
          setStatus("No selected steps", "err");
          return;
        }
        for (let i = 0; i < steps.length; i++) {
          const step = steps[i]!;
          await writeClipboardPayload(step.payload);
          setStatus(
            `Step ${i + 1}/${steps.length}: ${step.label} — paste in Figma, then OK`,
            "busy",
          );
          const ok = window.confirm(
            `Paste “${step.label}” into Figma now (⌘V / Ctrl+V), then click OK for the next step.`,
          );
          if (!ok) {
            setStatus("Paste-all paused", "idle");
            renderJourney();
            return;
          }
          setStepSelected(j.id, step.id, false);
        }
        setStatus("All selected steps placed", "ok");
        renderJourney();
      }),
    );

    head.append(titleRow, nameInput, notice, actions);
    sidePanel.appendChild(head);

    const fresh = getActiveJourney()!;
    if (!fresh.steps.length) {
      sidePanel.appendChild(emptyText("No journey steps yet. Use Add to journey."));
      return;
    }
    for (const step of fresh.steps) {
      sidePanel.appendChild(journeyStepRow(fresh, step.id));
    }
  };

  const journeyStepRow = (journey: Journey, stepId: string) => {
    const step = journey.steps.find((s) => s.id === stepId)!;
    const row = document.createElement("div");
    row.setAttribute(DATA_H2D_IGNORE, "true");
    row.style.cssText =
      "padding:8px 0;border-top:1px solid #e4e1d8;display:flex;flex-direction:column;gap:6px";

    const top = document.createElement("div");
    top.style.cssText = "display:flex;gap:8px;align-items:center";

    if (step.previewDataUrl) {
      const thumb = document.createElement("img");
      thumb.src = step.previewDataUrl;
      thumb.alt = "";
      thumb.width = 48;
      thumb.height = 36;
      thumb.setAttribute(DATA_H2D_IGNORE, "true");
      thumb.style.cssText =
        "width:48px;height:36px;object-fit:cover;border-radius:6px;border:1px solid #e4e1d8;flex-shrink:0;background:#eee";
      top.appendChild(thumb);
    }

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = step.selected;
    check.setAttribute(DATA_H2D_IGNORE, "true");
    check.addEventListener("change", () => {
      setStepSelected(journey.id, step.id, check.checked);
    });

    const label = document.createElement("input");
    label.value = step.label;
    label.setAttribute(DATA_H2D_IGNORE, "true");
    label.style.cssText =
      "flex:1;border:1px solid #e4e1d8;border-radius:6px;padding:4px 6px;font:inherit";
    label.addEventListener("change", () => {
      renameStep(journey.id, step.id, label.value);
    });

    top.append(check, label);

    const meta = document.createElement("div");
    meta.style.cssText = "font-size:11px;color:#5c6170;word-break:break-all";
    meta.textContent = `${step.captureKind} · ${step.selector}`;

    const controls = document.createElement("div");
    controls.style.cssText = "display:flex;gap:6px;flex-wrap:wrap";
    controls.append(
      textBtn("↑", () => {
        reorderStep(journey.id, step.id, -1);
        renderJourney();
      }),
      textBtn("↓", () => {
        reorderStep(journey.id, step.id, 1);
        renderJourney();
      }),
      textBtn("Drop", () => {
        removeStep(journey.id, step.id);
        renderJourney();
      }),
    );

    row.append(top, meta, controls);
    return row;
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
    const copy = textBtn("Copy provenance", async () => {
      await navigator.clipboard.writeText(formatProvenanceMarkdown(record));
      setStatus("Provenance copied", "ok");
    });
    row.append(title, meta, copy);
    return row;
  };

  bar.append(
    destWrap,
    mkBtn("Entire screen", ICONS.camera, () => {
      void runCapture("*", "entire");
    }),
    mkBtn("Select element", ICONS.crosshair, async () => {
      setStatus("Pick an element…", "busy");
      try {
        const { selector } = await startElementPicker();
        await runCapture(selector, "component");
      } catch (e) {
        const code = (e as { code?: string })?.code;
        if (code === "picker-cancelled") {
          setStatus("");
          return;
        }
        setStatus(e instanceof Error ? e.message : "Picker failed", "err");
      }
    }),
    mkBtn("Journey", ICONS.journey, () => {
      setStatus("");
      const open = sidePanel.hidden || sideMode !== "journey";
      sidePanel.hidden = !open;
      if (open) renderJourney();
    }),
    mkBtn("History", ICONS.history, () => {
      setStatus("");
      const open = sidePanel.hidden || sideMode !== "history";
      sidePanel.hidden = !open;
      if (open) renderHistory();
    }),
  );

  panel.append(status, sidePanel, bar);
  root.appendChild(panel);
  return { setStatus };
}

function panelHeader(title: string, onClear: () => void, clearLabel: string) {
  const head = document.createElement("div");
  head.setAttribute(DATA_H2D_IGNORE, "true");
  head.style.cssText =
    "display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-weight:600";
  head.innerHTML = `<span>${title}</span>`;
  head.appendChild(textBtn(clearLabel, onClear));
  return head;
}

function emptyText(msg: string) {
  const empty = document.createElement("p");
  empty.style.margin = "0";
  empty.style.color = "#5c6170";
  empty.textContent = msg;
  return empty;
}

function textBtn(label: string, onClick: () => void) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = label;
  btn.setAttribute(DATA_H2D_IGNORE, "true");
  btn.style.cssText =
    "all:unset;cursor:pointer;font:500 12px system-ui;color:#0b6bcb;padding:2px 4px";
  btn.addEventListener("click", onClick);
  return btn;
}
