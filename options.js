document.addEventListener('DOMContentLoaded', async () => {
  const config = await getConfig();
  document.getElementById('workbenchUrl').value = config.workbenchUrl;
  document.getElementById('dashboardUrl').value = config.dashboardUrl;
});

document.getElementById('settingsForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const workbenchUrl = document.getElementById('workbenchUrl').value.trim();
  const dashboardUrl = document.getElementById('dashboardUrl').value.trim();

  await saveConfig({ workbenchUrl, dashboardUrl });

  const savedMsg = document.getElementById('savedMsg');
  savedMsg.classList.add('visible');
  setTimeout(() => savedMsg.classList.remove('visible'), 1500);
});
