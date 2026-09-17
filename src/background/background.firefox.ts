// Firefox opens the sidebar via the `sidebar_action` key declared in
// manifest.firefox.json — no background-script logic is needed to trigger
// it. This file exists purely so the build has a background entry to point
// the Firefox manifest at, keeping the build pipeline identical across
// targets.
export {};
