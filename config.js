const DEFAULTS = {
  workbenchUrl: 'http://localhost:3000/load-tester.html',
};

async function getConfig() {
  const stored = await chrome.storage.local.get(['workbenchUrl']);
  return {
    workbenchUrl: stored.workbenchUrl || DEFAULTS.workbenchUrl,
  };
}

async function saveConfig({ workbenchUrl }) {
  await chrome.storage.local.set({
    workbenchUrl: workbenchUrl || DEFAULTS.workbenchUrl,
  });
}
