# PerfLoad Workspace Launcher

A Chrome extension (Manifest V3) that opens the PerfLoad Workbench, grouped under a "PerfLoad" Chrome tab group, one click from the toolbar.

## Loading the extension

1. Open `chrome://extensions/`.
2. Enable "Developer mode" (top right).
3. Click "Load unpacked" and select this directory.

## Usage

1. Click the extension icon.
2. If the container isn't running yet, copy and run the docker command shown in the popup.
3. Click **Open PerfLoad workspace** — this opens (or reuses/focuses, if already open) the Workbench tab, placed in a "PerfLoad" tab group.
4. From there, click the **PerfLoad dashboard →** link in the Workbench's header to open the Dashboard. Because that's a real click (not something the extension does programmatically), Chrome properly links the two tabs together — so later clicks on either the Dashboard's "PerfLoad workbench →" link or the Workbench's "PerfLoad dashboard →" link reliably reuse the same tab instead of opening duplicates.

Before opening the tab, the extension checks that the Workbench URL is actually reachable. If it isn't (e.g. the container hasn't been started), it shows an error and highlights the docker command instead of opening a broken tab.

## Configuration

Click **⚙ Configure URL** in the popup (or right-click the extension icon → Options) to change the Workbench URL. Default:

- Workbench: `http://localhost:3000/load-tester.html`

Settings are saved locally via `chrome.storage.local` and persist across browser restarts.

## Files

- `manifest.json` — MV3 manifest (permissions: `tabs`, `tabGroups`, `storage`)
- `config.js` — shared defaults/get/save helpers for the workbench URL, used by both `popup.js` and `options.js`
- `popup.html` / `popup.js` — toolbar popup with the "Open PerfLoad workspace" action
- `options.html` / `options.js` — settings page for the Workbench URL
- `styles.css` — shared styling for popup and options pages

## Building

```
make build
```

Zips up the extension's source files (`manifest.json`, `config.js`, `*.html`, `*.js`, `styles.css`, `icons/`) into `dist/perfload-workspace-launcher-<version>.zip`, where `<version>` comes from `manifest.json`. Run `make clean` to remove the `dist/` directory.

## Updating the Chrome Web Store listing

1. Bump `version` in `manifest.json` — the store rejects an upload whose version isn't higher than what's currently published.
2. Build the package: `make build`. This produces `dist/perfload-workspace-launcher-<version>.zip`.
3. Go to the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole) and select this extension.
4. **Package tab** — upload the new zip, then submit for review.
5. Wait for that review to finish — the **Store listing tab** fields are locked while a package upload is in review.
6. **Store listing tab** — update the title/description if they've changed (see `store-assets/overview.txt` for the current copy), and swap in updated screenshots from `store-assets/` if the UI changed. Submit for review. Metadata-only changes are usually reviewed quickly; a new package upload always goes through review.
