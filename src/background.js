const DEFAULT_SETTINGS = {
  enabled: true,
  delay: 1,
  cleanPostAttendee: false
};

// Initialize settings on installation
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get(Object.keys(DEFAULT_SETTINGS), (result) => {
    const settings = { ...DEFAULT_SETTINGS };
    for (const key in DEFAULT_SETTINGS) {
      if (result[key] === undefined) {
        chrome.storage.sync.set({ [key]: settings[key] });
      }
    }
  });
});

/**
 * Core Zap logic to handle closing the tab
 */
function attemptZap(tabId, url, settings) {
  if (!settings.enabled) return;

  const isZoomJoin = url.match(/\bzoom\.us\/[js]\/\d+/);
  const isPostAttendee = url.includes('zoom.us/postattendee');

  if (isZoomJoin || (isPostAttendee && settings.cleanPostAttendee)) {
    const delayMs = (settings.delay !== undefined ? settings.delay : 1) * 1000;
    
    console.log(`ZoomZap: Target detected - ${url}. Zapping in ${delayMs}ms.`);
    
    setTimeout(() => {
      chrome.tabs.get(tabId, (tab) => {
        if (chrome.runtime.lastError || !tab) {
          console.log("ZoomZap: Tab already gone.");
          return;
        }
        
        // Ensure we're still on the Zoom URL before zapping
        if (tab.url.includes('zoom.us/j/') || tab.url.includes('zoom.us/s/') || tab.url.includes('postattendee')) {
          chrome.tabs.remove(tabId, () => {
            if (chrome.runtime.lastError) {
              console.warn("ZoomZap: Failed to remove tab:", chrome.runtime.lastError.message);
            } else {
              console.log("ZoomZap: Zapped!");
            }
          });
        }
      });
    }, delayMs);
  }
}

// 1. Primary Listener: Trigger as soon as the navigation is committed (fastest)
chrome.webNavigation.onCommitted.addListener((details) => {
  if (details.frameId !== 0) return;

  chrome.storage.sync.get(DEFAULT_SETTINGS, (settings) => {
    attemptZap(details.tabId, details.url, settings);
  });
}, { url: [{ hostContains: 'zoom.us' }] });

// 2. Secondary Listener: Catch updates (e.g. if the tab was already open or URL changed)
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.url && changeInfo.url.includes('zoom.us')) {
    chrome.storage.sync.get(DEFAULT_SETTINGS, (settings) => {
      attemptZap(tabId, changeInfo.url, settings);
    });
  }
});
