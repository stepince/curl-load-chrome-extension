# Curl Load Workspace Launcher

A Chrome extension (Manifest V3) that opens the Workbench and Dashboard together in a single Chrome tab group, one click from the toolbar.

## Loading the extension

1. Open `chrome://extensions/`.
2. Enable "Developer mode" (top right).
3. Click "Load unpacked" and select this directory.

## Usage

1. Click the extension icon.
2. If the container isn't running yet, copy and run the docker command shown in the popup.
3. Click **Open curl-load workspace** — this opens two new tabs (Workbench, then Dashboard) in the current window and groups them together under a "curl-load" tab group.

Before opening the tabs, the extension checks that the Workbench URL and Dashboard URL are actually reachable. If either isn't (e.g. the container hasn't been started), it shows an error and highlights the docker command instead of opening broken tabs.

## Configuration

Click **⚙ Configure URLs** in the popup (or right-click the extension icon → Options) to change the Workbench and Dashboard URLs. Defaults:

- Workbench: `http://localhost:3000/load-tester.html`
- Dashboard: `http://localhost:3000/`

Settings are saved locally via `chrome.storage.local` and persist across browser restarts.

## Files

- `manifest.json` — MV3 manifest (permissions: `tabs`, `tabGroups`, `storage`)
- `config.js` — shared defaults/get/save helpers for the workbench and dashboard URLs, used by both `popup.js` and `options.js`
- `popup.html` / `popup.js` — toolbar popup with the "Open curl-load workspace" action
- `options.html` / `options.js` — settings page for the two URLs
- `styles.css` — shared styling for popup and options pages
