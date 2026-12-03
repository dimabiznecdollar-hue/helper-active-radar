document.addEventListener('DOMContentLoaded', async () => {
  const templates = document.getElementById('templates');
  const interval = document.getElementById('interval');
  const mode = document.getElementById('mode');
  const autoRefresh = document.getElementById('autoRefresh');
  const status = document.getElementById('status');
  const POOL_VERSION = 5;

  const saved = await chrome.storage.local.get(['templates', 'interval', 'mode', 'autoRefresh', 'templatePool', 'poolVersion']);
  if (saved.templates) templates.value = saved.templates;
  if (saved.interval) interval.value = saved.interval;
  if (saved.mode) mode.value = saved.mode;
  autoRefresh.checked = saved.autoRefresh !== false;

  if (saved.poolVersion === POOL_VERSION && saved.templatePool && saved.templatePool.length) {
    status.textContent = `В пуле осталось: ${saved.templatePool.length}`;
  } else {
    status.textContent = 'Новые байты встанут при запуске';
  }

  document.getElementById('start').onclick = async () => {
    const config = {
      templates: templates.value,
      interval: Number(interval.value),
      mode: mode.value,
      autoRefresh: autoRefresh.checked
    };
    await chrome.storage.local.set(config);
    chrome.runtime.sendMessage({ action: 'start', config });
    status.textContent = 'Радар запущен';
  };

  document.getElementById('stop').onclick = () => {
    chrome.runtime.sendMessage({ action: 'stop' });
    status.textContent = 'Остановлено';
  };
});
