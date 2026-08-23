document.addEventListener('DOMContentLoaded', async () => {
  const config = await getConfig();
  document.getElementById('workbenchUrl').value = config.workbenchUrl;
});

document.getElementById('settingsForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const workbenchUrl = document.getElementById('workbenchUrl').value.trim();

  await saveConfig({ workbenchUrl });

  const savedMsg = document.getElementById('savedMsg');
  savedMsg.classList.add('visible');
  setTimeout(() => savedMsg.classList.remove('visible'), 1500);
});
