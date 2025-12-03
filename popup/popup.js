document.addEventListener('DOMContentLoaded', async () => {
  const enableToggle = document.getElementById('enableToggle');
  const toggleLabel = document.getElementById('toggleLabel');
  const statusEl = document.getElementById('status');
  const optionsBtn = document.getElementById('options');

  // Get current tab hostname
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  let hostname = '';
  try {
    hostname = new URL(tab.url).hostname;
  } catch (e) {
    statusEl.textContent = 'Not available on this page';
    enableToggle.disabled = true;
    return;
  }

  toggleLabel.textContent = `Enable on ${hostname}`;

  // Load current state
  const { disabledSites = [] } = await chrome.storage.sync.get({ disabledSites: [] });
  const isEnabled = !disabledSites.includes(hostname);
  enableToggle.checked = isEnabled;

  // Toggle handler
  enableToggle.addEventListener('change', async () => {
    const { disabledSites = [] } = await chrome.storage.sync.get({ disabledSites: [] });
    if (enableToggle.checked) {
      // Enable: remove from disabled list
      const updated = disabledSites.filter(h => h !== hostname);
      await chrome.storage.sync.set({ disabledSites: updated });
      statusEl.textContent = 'Enabled. Reload page to apply.';
    } else {
      // Disable: add to disabled list
      if (!disabledSites.includes(hostname)) {
        disabledSites.push(hostname);
      }
      await chrome.storage.sync.set({ disabledSites });
      statusEl.textContent = 'Disabled on this site.';
    }
    setTimeout(() => statusEl.textContent = '', 3000);
  });

  // Options button
  optionsBtn.addEventListener('click', () => {
    chrome.runtime.openOptionsPage();
  });
});
