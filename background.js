/* CopyX - Background Service Worker */

'use strict';

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || !message.action) return;
  if (message.action === 'save-current-site') {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs && tabs[0];
      if (!tab || !tab.url) {
        chrome.runtime.sendMessage({ action: 'site-error', reason: 'no_content_script', message: 'Cannot access page' });
        return;
      }
      const key = 'site_' + tab.url;
      const value = { savedAt: Date.now(), url: tab.url };
      chrome.storage.local.set({ [key]: value }, () => {
        if (chrome.runtime.lastError) {
          chrome.runtime.sendMessage({ action: 'site-error', reason: 'storage_error', message: chrome.runtime.lastError.message });
        } else {
          chrome.runtime.sendMessage({ action: 'site-saved' });
        }
      });
    });
  } else if (message.action === 'delete-current-site') {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs && tabs[0];
      if (!tab || !tab.url) {
        chrome.runtime.sendMessage({ action: 'site-error', reason: 'no_content_script', message: 'Cannot access page' });
        return;
      }
      const key = 'site_' + tab.url;
      chrome.storage.local.remove([key], () => {
        if (chrome.runtime.lastError) {
          chrome.runtime.sendMessage({ action: 'site-error', reason: 'storage_error', message: chrome.runtime.lastError.message });
        } else {
          chrome.runtime.sendMessage({ action: 'site-deleted' });
        }
      });
    });
  }
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status !== 'complete') return;
  if (!tab || !tab.url) return;
  let origin;
  try { origin = new URL(tab.url).origin; } catch (e) { return; }
  chrome.storage.local.get(['autoEnableOrigins'], (res) => {
    const arr = res.autoEnableOrigins || [];
    if (arr.includes(origin)) {
      try {
        chrome.scripting.executeScript({ target: { tabId, allFrames: true }, files: ['content_scripts/enable_copy.js'] }, () => {});
      } catch (e) {}
    }
  });
});
