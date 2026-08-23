# Curl Load Workspace Launcher

A Chrome extension (Manifest V3) that opens the curl-load Workbench, grouped under a "curl-load" Chrome tab group, one click from the toolbar.

## Loading the extension

1. Open `chrome://extensions/`.
2. Enable "Developer mode" (top right).
3. Click "Load unpacked" and select this directory.

## Usage

1. Click the extension icon.
2. If the container isn't running yet, copy and run the docker command shown in the popup.
3. Click **Open curl-load workspace** — this opens (or reuses/focuses, if already open) the Workbench tab, placed in a "curl-load" tab group.
4. From there, click the **curl-load dashboard →** link in the Workbench's header to open the Dashboard. Because that's a real click (not something the extension does programmatically), Chrome properly links the two tabs together — so later clicks on either the Dashboard's "curl-load workbench →" link or the Workbench's "curl-load dashboard →" link reliably reuse the same tab instead of opening duplicates.

Before opening the tab, the extension checks that the Workbench URL is actually reachable. If it isn't (e.g. the container hasn't been started), it shows an error and highlights the docker command instead of opening a broken tab.

## Configuration

Click **⚙ Configure URL** in the popup (or right-click the extension icon → Options) to change the Workbench URL. Default:

- Workbench: `http://localhost:3000/load-tester.html`

Settings are saved locally via `chrome.storage.local` and persist across browser restarts.

## Files

- `manifest.json` — MV3 manifest (permissions: `tabs`, `tabGroups`, `storage`)
- `config.js` — shared defaults/get/save helpers for the workbench URL, used by both `popup.js` and `options.js`
- `popup.html` / `popup.js` — toolbar popup with the "Open curl-load workspace" action
- `options.html` / `options.js` — settings page for the Workbench URL
- `styles.css` — shared styling for popup and options pages
