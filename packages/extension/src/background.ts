/** MV3 service worker — Phase 2 */
chrome.runtime.onInstalled.addListener(() => {
  console.info("[Capture Kit] extension installed (Phase 2)");
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === "ck:ping") {
    sendResponse({ ok: true, phase: "2" });
    return true;
  }
  return false;
});

export {};
