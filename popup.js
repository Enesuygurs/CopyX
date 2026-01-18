/* CopyX - Popup Script */

'use strict';

function showStatus(message, persistent = false, type = 'default') {
  const el = document.getElementById('statusMessage');
  if (!el) return;
  el.textContent = message;
  el.style.display = 'block';
  el.classList.remove('success', 'error');
  if (type === 'success') el.classList.add('success');
  if (type === 'error') el.classList.add('error');
  if (!persistent) {
    clearTimeout(showStatus._timer);
    showStatus._timer = setTimeout(() => {
      el.textContent = 'Ready';
      el.classList.remove('success', 'error');
    }, 2500);
  }
}
document.addEventListener('DOMContentLoaded', () => {
  const enableBtn = document.getElementById('enableCopyBtn');
  const autoBtn = document.getElementById('autoToggleBtn');

  function showTabOrigin(cb) {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs && tabs[0];
      if (!tab || !tab.id || !tab.url) return cb(null);
      try {
        const origin = new URL(tab.url).origin;
        cb({ tabId: tab.id, origin });
      } catch (e) { cb(null); }
    });
  }

  enableBtn.addEventListener('click', () => {
    showStatus('Injecting...', true);
    showTabOrigin((info) => {
      if (!info) { showStatus('Cannot access page', false, 'error'); return; }
      chrome.scripting.executeScript({ target: { tabId: info.tabId, allFrames: true }, files: ['content_scripts/enable_copy.js'] }, () => {
        if (chrome.runtime.lastError) {
          showStatus('Failed', true, 'error');
        } else {
          showStatus('Copy enabled', true, 'success');
          enableBtn.disabled = true;
        }
      });
    });
  });

  showTabOrigin((info) => {
    if (!info) return;
    autoBtn.dataset.origin = info.origin;
    autoBtn.dataset.tabId = info.tabId;
    chrome.storage.local.get(['autoEnableOrigins'], (res) => {
      const arr = res.autoEnableOrigins || [];
      const isAuto = arr.includes(info.origin);
      if (isAuto) {
        autoBtn.classList.remove('auto-disabled');
        autoBtn.classList.add('auto-enabled');
        autoBtn.textContent = 'Forget This Site';
      } else {
        autoBtn.classList.remove('auto-enabled');
        autoBtn.classList.add('auto-disabled');
        autoBtn.textContent = 'Remember This Site';
      }
      try {
        chrome.scripting.executeScript({ target: { tabId: info.tabId }, func: () => { return !!window.__copyEnabled; } }, (results) => {
          if (chrome.runtime.lastError) return;
          try {
            const enabled = results && results[0] && results[0].result;
            if (enabled) {
              enableBtn.disabled = true;
              if (isAuto) {
                showStatus('Auto-enabled', true, 'success');
              } else {
                showStatus('Copy enabled', true, 'success');
              }
            }
          } catch (e) {}
        });
      } catch (e) {}
    });
  });

  autoBtn.addEventListener('click', (e) => {
    const origin = autoBtn.dataset.origin;
    const tabId = Number(autoBtn.dataset.tabId || 0);
    if (!origin) { showStatus('Cannot access page', false, 'error'); return; }
    chrome.storage.local.get(['autoEnableOrigins'], (res) => {
      let arr = res.autoEnableOrigins || [];
      const isAuto = arr.includes(origin);
      if (isAuto) {
        arr = arr.filter(o => o !== origin);
        chrome.storage.local.set({ autoEnableOrigins: arr }, () => {
          autoBtn.classList.remove('auto-enabled');
          autoBtn.classList.add('auto-disabled');
          autoBtn.textContent = 'Remember This Site';
          showStatus('Auto-disable turned off', true);
          enableBtn.disabled = false;
        });
      } else {
        if (!arr.includes(origin)) arr.push(origin);
        chrome.storage.local.set({ autoEnableOrigins: arr }, () => {
          chrome.scripting.executeScript({ target: { tabId: tabId, allFrames: true }, files: ['content_scripts/enable_copy.js'] }, (res) => {
            if (!chrome.runtime.lastError) {
              enableBtn.disabled = true;
            }
            const displayOrigin = (origin && origin.startsWith && origin.startsWith('file')) ? '' : origin;
            autoBtn.classList.remove('auto-disabled');
            autoBtn.classList.add('auto-enabled');
            autoBtn.textContent = 'Forget This Site';
            showStatus('Auto-enabled' + (displayOrigin ? (': ' + displayOrigin) : ''), true, 'success');
          });
        });
      }
    });
  });
});