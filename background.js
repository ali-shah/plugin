// Background service worker for badge management
chrome.runtime.onInstalled.addListener(() => {
  // Set default badge
  chrome.action.setBadgeText({ text: 'ON' });
  chrome.action.setBadgeBackgroundColor({ color: '#4CAF50' });
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'sync' && changes.disabledSites) {
    // Update badge when disabled sites change
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        updateBadgeForTab(tabs[0].id, tabs[0].url);
      }
    });
  }
});

chrome.tabs.onActivated.addListener((activeInfo) => {
  chrome.tabs.get(activeInfo.tabId, (tab) => {
    if (tab.url) updateBadgeForTab(tab.id, tab.url);
  });
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    updateBadgeForTab(tabId, tab.url);
  }
});

async function updateBadgeForTab(tabId, url) {
  try {
    const hostname = new URL(url).hostname;
    const { disabledSites = [] } = await chrome.storage.sync.get({ disabledSites: [] });
    if (disabledSites.includes(hostname)) {
      chrome.action.setBadgeText({ tabId, text: 'OFF' });
      chrome.action.setBadgeBackgroundColor({ tabId, color: '#F44336' });
    } else {
      chrome.action.setBadgeText({ tabId, text: 'ON' });
      chrome.action.setBadgeBackgroundColor({ tabId, color: '#4CAF50' });
    }
  } catch (e) {
    // Non-http URLs
    chrome.action.setBadgeText({ tabId, text: '' });
  }
}
