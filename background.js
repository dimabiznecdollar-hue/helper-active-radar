async function kick(tabId, config) {
  for (let i = 0; i < 4; i++) {
    try {
      await chrome.tabs.sendMessage(tabId, { action: 'runRadar', config });
      return;
    } catch (e) {
      await new Promise((r) => setTimeout(r, 400));
    }
  }
}

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === 'start') {
    chrome.storage.local.set({ running: true, ...msg.config });
    chrome.alarms.create('radarTick', { periodInMinutes: Math.max(1, (msg.config.interval || 3) * 60) });
    chrome.tabs.query({ url: 'https://helper-app.com/*' }, async (tabs) => {
      const tab = tabs.find((t) => /\/v3\/chat/.test(t.url || '')) || tabs[0];
      if (!tab) return;
      try {
        await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['content.js'] });
      } catch (e) {}
      kick(tab.id, msg.config);
    });
  }
  if (msg.action === 'stop') {
    chrome.storage.local.set({ running: false });
    chrome.alarms.clear('radarTick');
    chrome.tabs.query({ url: 'https://helper-app.com/*' }, (tabs) => {
      tabs.forEach((tab) => chrome.tabs.sendMessage(tab.id, { action: 'stop' }).catch(() => {}));
    });
  }
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'radarTick') {
    chrome.storage.local.get(['running', 'templates', 'interval', 'mode', 'autoRefresh', 'useContext'], (cfg) => {
      if (cfg.running) {
        chrome.tabs.query({ url: 'https://helper-app.com/*' }, (tabs) => {
          if (tabs[0]) {
            chrome.tabs.sendMessage(tabs[0].id, { action: 'runRadar', config: cfg });
          }
        });
      }
    });
  }
});
