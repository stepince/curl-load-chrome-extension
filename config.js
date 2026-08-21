const DEFAULTS = {
  workbenchUrl: 'http://localhost:3000/load-tester.html',
  dashboardUrl: 'http://localhost:3000/',
};

async function getConfig() {
  const stored = await chrome.storage.local.get(['workbenchUrl', 'dashboardUrl', 'dashboardUrls']);

  // Fall back to the first entry from the old multi-dashboard list, if present.
  const dashboardUrl = stored.dashboardUrl
    || (stored.dashboardUrls && stored.dashboardUrls[0])
    || DEFAULTS.dashboardUrl;

  return {
    workbenchUrl: stored.workbenchUrl || DEFAULTS.workbenchUrl,
    dashboardUrl,
  };
}

async function saveConfig({ workbenchUrl, dashboardUrl }) {
  await chrome.storage.local.set({
    workbenchUrl: workbenchUrl || DEFAULTS.workbenchUrl,
    dashboardUrl: dashboardUrl || DEFAULTS.dashboardUrl,
  });
  await chrome.storage.local.remove('dashboardUrls');
}
