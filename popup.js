document.addEventListener('DOMContentLoaded', async () => {
  const templates = document.getElementById('templates');
  const interval = document.getElementById('interval');
  const mode = document.getElementById('mode');
  const autoRefresh = document.getElementById('autoRefresh');
  const status = document.getElementById('status');

  const saved = await chrome.storage.local.get(['templates', 'interval', 'mode', 'autoRefresh', 'templatePool']);
  if (saved.templates) templates.value = saved.templates;
  if (saved.interval) interval.value = saved.interval;
  if (saved.mode) mode.value = saved.mode;
  autoRefresh.checked = saved.autoRefresh !== false;

  const poolCount = saved.templatePool ? saved.templatePool.length : 0;
  status.textContent = poolCount ? `V pule ostalos: ${poolCount}` : 'Gotov';

  document.getElementById('start').onclick = async () => {
    const userTemplates = templates.value.split('\n').map(t => t.trim()).filter(Boolean);
    let pool = saved.templatePool || [];
    if (userTemplates.length) pool = [...userTemplates, ...pool];
    const config = {
      templates: templates.value,
      interval: Number(interval.value),
      mode: mode.value,
      autoRefresh: autoRefresh.checked
    };
    await chrome.storage.local.set({ ...config, templatePool: pool });
    chrome.runtime.sendMessage({ action: 'start', config });
    status.textContent = 'Radar zapuschen';
  };

  document.getElementById('stop').onclick = () => {
    chrome.runtime.sendMessage({ action: 'stop' });
    status.textContent = 'Ostanovleno';
  };
});
