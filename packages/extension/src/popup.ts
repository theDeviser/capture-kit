import { HISTORY_STORAGE_KEY, type HistoryRecord } from "@canvaskit/core";

const status = document.getElementById("status");
const historyEl = document.getElementById("history");

function formatTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

async function renderHistory() {
  if (!historyEl) return;
  const stored = await chrome.storage.local.get(HISTORY_STORAGE_KEY);
  const list = Array.isArray(stored[HISTORY_STORAGE_KEY])
    ? (stored[HISTORY_STORAGE_KEY] as HistoryRecord[])
    : [];
  const recent = [...list].reverse().slice(0, 8);
  historyEl.replaceChildren();
  for (const record of recent) {
    const li = document.createElement("li");
    const title = document.createElement("strong");
    title.textContent = record.pageTitle || record.pageUrl || "Capture";
    title.title = record.pageUrl;
    const meta = document.createElement("span");
    meta.textContent = `${formatTime(record.capturedAt)} · ${record.selector}`;
    li.append(title, meta);
    historyEl.append(li);
  }
}

async function runOnActiveTab(fnName: "entire" | "select") {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) {
    if (status) status.textContent = "No active tab";
    return;
  }
  if (status) status.textContent = "Injecting…";
  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["content.js"],
    });
    const res = (await chrome.tabs.sendMessage(tab.id, {
      type: "ck:capture",
      mode: fnName,
    })) as { ok?: boolean; error?: string; code?: string } | undefined;
    if (res?.ok) {
      if (status)
        status.textContent =
          fnName === "select"
            ? "Picker closed — capture started"
            : "Capture started on page";
      await renderHistory();
    } else if (res?.code === "picker-cancelled") {
      if (status) status.textContent = "Selection cancelled";
    } else {
      if (status) status.textContent = res?.error ?? "Capture failed";
    }
  } catch (e) {
    if (status)
      status.textContent = e instanceof Error ? e.message : "Injection failed";
  }
}

document.getElementById("entire")?.addEventListener("click", () => {
  void runOnActiveTab("entire");
});
document.getElementById("select")?.addEventListener("click", () => {
  void runOnActiveTab("select");
});

void renderHistory();
