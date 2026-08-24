async function isReachable(url) {
  try {
    // no-cors: we only care whether the TCP connection/request succeeds, not the
    // response body — this lets us detect "container not running" without needing
    // the target server to allow cross-origin reads.
    await fetch(url, { mode: 'no-cors', cache: 'no-store', signal: AbortSignal.timeout(2000) });
    return true;
  } catch (err) {
    return false;
  }
}

// Reuses the tab we previously opened (tracked by id) instead of opening a
// duplicate. Reading other tabs' URLs would require the "tabs" permission,
// so instead we remember the id of the tab we created and just point it back
// at the target URL — that works without any extra permission.
async function findOrCreateTab(url, windowId) {
  const { workbenchTabId } = await chrome.storage.local.get(['workbenchTabId']);
  if (workbenchTabId != null) {
    try {
      return await chrome.tabs.update(workbenchTabId, { url });
    } catch (err) {
      // Tab was closed since last time; fall through and create a new one.
    }
  }

  const tab = await chrome.tabs.create({ url, windowId, active: false });
  await chrome.storage.local.set({ workbenchTabId: tab.id });
  return tab;
}

async function openWorkspace() {
  const config = await getConfig();

  const reachable = await isReachable(config.workbenchUrl);
  if (!reachable) {
    const err = new Error(`Can't reach ${config.workbenchUrl} — start it locally with the docker command below, or update the URL to point at a running remote instance.`);
    err.containerDown = true;
    throw err;
  }

  const currentWindow = await chrome.windows.getCurrent();

  // Only the Workbench is opened directly — from there, the in-page "curl-load
  // dashboard →" link opens the Dashboard as a real user click, which properly
  // establishes an opener relationship so later window.open(url, name) calls
  // reliably reuse that tab (something chrome.tabs.create never allows for).
  const workbenchTab = await findOrCreateTab(config.workbenchUrl, currentWindow.id);

  const groupId = await chrome.tabs.group({ tabIds: [workbenchTab.id] });
  await chrome.tabGroups.update(groupId, { title: 'curl-load', color: 'blue' });

  await chrome.tabs.update(workbenchTab.id, { active: true });
  await chrome.windows.update(workbenchTab.windowId, { focused: true });
}

document.getElementById('openWorkspace').addEventListener('click', () => {
  const status = document.getElementById('status');
  const dockerSection = document.getElementById('dockerSection');
  status.textContent = '';
  dockerSection.classList.remove('attention');

  openWorkspace().catch((err) => {
    console.error('Failed to open workspace:', err);
    status.textContent = err.containerDown ? err.message : 'Failed to open workspace — see console.';
    if (err.containerDown) {
      dockerSection.classList.add('attention');
    }
  });
});

document.getElementById('openOptions').addEventListener('click', (e) => {
  e.preventDefault();
  chrome.runtime.openOptionsPage();
});

const CHECK_ICON = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">'
  + '<path d="M3 8.5L6.2 11.7L13 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

document.getElementById('copyDockerCommand').addEventListener('click', () => {
  const button = document.getElementById('copyDockerCommand');
  const command = document.getElementById('dockerCommand').textContent;
  navigator.clipboard.writeText(command).then(() => {
    const originalIcon = button.innerHTML;
    button.innerHTML = CHECK_ICON;
    button.classList.add('copied');
    setTimeout(() => {
      button.innerHTML = originalIcon;
      button.classList.remove('copied');
    }, 1500);
  }).catch((err) => {
    console.error('Failed to copy docker command:', err);
  });
});
