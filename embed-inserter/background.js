// Chrome: clicking the toolbar icon opens the side panel instead of (or in
// addition to) the popup. This call is safe to no-op on browsers that don't
// support the sidePanel API (it's wrapped in try/catch).
try {
  if (chrome.sidePanel && chrome.sidePanel.setPanelBehavior) {
    chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });
  }
} catch (e) {
  // sidePanel API not available (e.g. Firefox) — sidebar_action handles it there.
}
