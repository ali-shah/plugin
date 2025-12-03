document.addEventListener('DOMContentLoaded', () => {
  const providerEl = document.getElementById('visionProvider');
  const endpointEl = document.getElementById('apiEndpoint');
  const keyEl = document.getElementById('apiKey');
  const statusEl = document.getElementById('status');
  const saveBtn = document.getElementById('save');

  chrome.storage.sync.get({ visionProvider: 'azure', apiEndpoint: '', apiKey: '' }, (items) => {
    providerEl.value = items.visionProvider || 'azure';
    endpointEl.value = items.apiEndpoint || '';
    keyEl.value = items.apiKey || '';
  });

  saveBtn.addEventListener('click', () => {
    const visionProvider = providerEl.value;
    const apiEndpoint = endpointEl.value.trim();
    const apiKey = keyEl.value.trim();
    chrome.storage.sync.set({ visionProvider, apiEndpoint, apiKey }, () => {
      statusEl.textContent = 'Saved.';
      setTimeout(() => statusEl.textContent = '', 2000);
    });
  });
});
