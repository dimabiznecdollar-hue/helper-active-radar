document.addEventListener('DOMContentLoaded', async () => {
  const templates = document.getElementById('templates');
  const interval = document.getElementById('interval');
  const mode = document.getElementById('mode');
  const autoRefresh = document.getElementById('autoRefresh');
  const status = document.getElementById('status');
  const POOL_VERSION = 18;

  const saved = await chrome.storage.local.get(['templates', 'interval', 'mode', 'autoRefresh', 'activePool', 'vipPool', 'poolVersion']);
  if (saved.templates) templates.value = saved.templates;
  if (saved.interval) interval.value = saved.interval;
  if (saved.mode) mode.value = saved.mode;
  autoRefresh.checked = saved.autoRefresh !== false;

  const pool = saved.mode === 'vip' ? saved.vipPool : saved.activePool;
  if (saved.poolVersion === POOL_VERSION && pool && pool.length) {
    status.textContent = `В пуле осталось: ${pool.length}`;
  } else {
    status.textContent = 'Заготовки встанут при запуске';
  }

  mode.onchange = () => {
    if (mode.value === 'vip' && interval.value === '3') interval.value = '1';
    if (mode.value === 'active' && interval.value === '1') interval.value = '3';
  };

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
