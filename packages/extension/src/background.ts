/** MV3 service worker — Phase 2 scaffold */
chrome.runtime.onInstalled.addListener(() => {
  console.info("[Capture Kit] extension installed (Phase 2 scaffold)");
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === "ck:ping") {
    sendResponse({ ok: true, phase: "2-scaffold" });
    return true;
  }
  return false;
});

export {};
