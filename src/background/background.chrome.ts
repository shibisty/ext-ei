// Chrome: clicking the toolbar icon opens the side panel instead of (or in
// addition to) the popup. Wrapped defensively since older Chromium builds
// (and Chromium-based browsers with partial MV3 support) may not have the
// sidePanel API at all — the popup still works fine without this.
try {
  chrome.sidePanel?.setPanelBehavior?.({ openPanelOnActionClick: true })?.catch(() => {
    /* sidePanel present but the call failed — popup remains the fallback */
  });
} catch {
  /* sidePanel API not available */
}
