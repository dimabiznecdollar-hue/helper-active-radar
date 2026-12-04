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
    chrome.storage.local.set({ running: true, ...msg.config, mode: 'active' });
    chrome.alarms.create('radarTick', { periodInMinutes: Math.max(1, (msg.config.interval || 3) * 60) });
    chrome.tabs.query({ url: 'https://helper-app.com/*' }, async (tabs) => {
      const tab = tabs.find((t) => /\/v3\/chat/.test(t.url || '')) || tabs[0];
      if (!tab) return;
      try {
        await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['content.js'] });
      } catch (e) {}
      kick(tab.id, { ...msg.config, mode: 'active' });
    });
  }
  if (msg.action === 'startVip') {
    chrome.storage.local.set({ vipRunning: true, vipSkip: msg.config.vipSkip || '', vipDaily: !!msg.config.vipDaily });
    if (msg.config.vipDaily) chrome.alarms.create('vipDaily', { periodInMinutes: 1440 });
    else chrome.alarms.clear('vipDaily');
    chrome.tabs.query({ url: 'https://helper-app.com/*' }, async (tabs) => {
      const tab = tabs.find((t) => /\/v3\/chat/.test(t.url || '')) || tabs[0];
      if (!tab) return;
      try {
        await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['content.js'] });
      } catch (e) {}
      for (let i = 0; i < 4; i++) {
        try {
          await chrome.tabs.sendMessage(tab.id, { action: 'runVip', config: msg.config });
          return;
        } catch (e) {
          await new Promise((r) => setTimeout(r, 400));
        }
      }
    });
  }
  if (msg.action === 'stop') {
    chrome.storage.local.set({ running: false, vipRunning: false });
    chrome.alarms.clear('radarTick');
    chrome.alarms.clear('vipDaily');
    chrome.tabs.query({ url: 'https://helper-app.com/*' }, (tabs) => {
      tabs.forEach((tab) => chrome.tabs.sendMessage(tab.id, { action: 'stop' }).catch(() => {}));
    });
  }
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'radarTick') {
    chrome.storage.local.get(['running', 'templates', 'interval', 'mode', 'autoRefresh'], (cfg) => {
      if (cfg.running) {
        chrome.tabs.query({ url: 'https://helper-app.com/*' }, (tabs) => {
          if (tabs[0]) chrome.tabs.sendMessage(tabs[0].id, { action: 'runRadar', config: { ...cfg, mode: 'active' } });
        });
      }
    });
  }
  if (alarm.name === 'vipDaily') {
    chrome.storage.local.get(['vipRunning', 'vipSkip', 'vipDaily'], (cfg) => {
      if (cfg.vipRunning && cfg.vipDaily !== false) {
        chrome.tabs.query({ url: 'https://helper-app.com/*' }, (tabs) => {
          if (tabs[0]) chrome.tabs.sendMessage(tabs[0].id, { action: 'runVip', config: cfg });
        });
      }
    });
  }
});
