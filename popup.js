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

// Reuses an existing tab already showing this exact URL instead of opening a
// duplicate.
async function findOrCreateTab(url, windowId) {
  const allTabs = await chrome.tabs.query({});
  const existing = allTabs.find((tab) => tab.url === url);
  if (existing) return existing;
  return chrome.tabs.create({ url, windowId, active: false });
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
