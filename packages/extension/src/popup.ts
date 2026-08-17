const status = document.getElementById("status");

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
    await chrome.tabs.sendMessage(tab.id, { type: "ck:capture", mode: fnName });
    if (status) status.textContent = "Capture started on page";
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
