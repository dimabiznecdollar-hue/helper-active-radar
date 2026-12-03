// Helper Active Radar — only the right Dialogs column (Chat / Active).
// Never touches the left Tasks panel (reply to mail / reply to message).
console.log('Helper Active Radar loaded');

if (!window.__HELPER_RADAR__) {
  window.__HELPER_RADAR__ = true;

  let isRunning = false;

  const SKIP_BADGES = [
    'conversation-status-bookmarked', // star / Saved
    'conversation-status-vip',        // ruby / VIP
    'conversation-status-premium'     // crown / Premium
  ];

  chrome.runtime.onMessage.addListener((msg) => {
    if (msg.action === 'stop') {
      isRunning = false;
      setStatus('Остановлено');
    }
    if (msg.action === 'runRadar' && !isRunning) runRadar(msg.config || {});
  });

  function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  function setStatus(text) {
    let el = document.getElementById('helper-radar-status');
    if (!el) {
      el = document.createElement('div');
      el.id = 'helper-radar-status';
      el.style.cssText = [
        'position:fixed', 'right:16px', 'bottom:16px', 'z-index:2147483647',
        'background:#14141a', 'color:#f4f4f5', 'border:1px solid #3f3f46',
        'border-radius:12px', 'padding:10px 14px', 'font:13px/1.35 system-ui,sans-serif',
        'box-shadow:0 8px 30px rgba(0,0,0,.35)', 'max-width:280px'
      ].join(';');
      document.body.appendChild(el);
    }
    el.textContent = text;
  }

  function generatePool() {
    const starts = [
      'Lying here', 'Just got comfortable', 'Under the blanket', 'The room is quiet',
      'Fresh from the shower', 'On the couch', 'The evening is slow', 'Lights are low',
      'Changed into something soft', 'Home already', 'Feet up', 'Windows cracked open'
    ];
    const middles = [
      'thinking of you {name}', 'feeling warm {name}', 'and the night is calm {name}',
      'and I keep smiling {name}', 'in a light top {name}', 'and it feels cozy {name}'
    ];
    const ends = [
      'will you pull me closer?', 'are you free for a bit?', 'what are you doing?',
      'how is your evening?', 'are you still up?', 'want to keep me company?'
    ];
    const emojis = ['😏', '💕', '😊', '😘'];
    const seen = new Set();
    const out = [];
    let i = 0;
    while (out.length < 4000 && i < 30000) {
      const s = starts[i % starts.length];
      const m = middles[Math.floor(i / starts.length) % middles.length];
      const e = ends[Math.floor(i / 17) % ends.length];
      const em = emojis[i % emojis.length];
      const pos = i % 4;
      let msg;
      if (pos === 0) msg = `${s} ${m}… ${e} ${em}`;
      else if (pos === 1) msg = `${em} ${s} ${m}, ${e}`;
      else if (pos === 2) msg = `${s} ${em} ${m}… ${e}`;
      else msg = `${s} ${m} ${em} ${e}`;
      msg = msg.replace(/\s+/g, ' ').trim();
      if (!seen.has(msg) && msg.length <= 280) {
        seen.add(msg);
        out.push(msg);
      }
      i++;
    }
    return out;
  }

  async function getTemplates() {
    const data = await chrome.storage.local.get(['templatePool']);
    if (data.templatePool && data.templatePool.length) return data.templatePool;
    const pool = generatePool();
    await chrome.storage.local.set({ templatePool: pool });
    return pool;
  }

  function dialogsList() {
    return document.querySelector('[data-testid="dialogs-list"]');
  }

  function listScroller() {
    const list = dialogsList();
    if (!list) return null;
    let node = list.parentElement;
    while (node && node !== document.body) {
      if (node.scrollHeight > node.clientHeight + 30) return node;
      node = node.parentElement;
    }
    return list;
  }

  async function ensureChatActive() {
    const state = document.querySelector('[data-testid="select-dialog-state-trigger"]');
    if (state && !/Active/i.test(state.innerText || '')) {
      state.click();
      await sleep(350);
      const opt = Array.from(document.querySelectorAll('[role="option"]')).find((o) => (o.innerText || '').trim() === 'Active');
      if (opt) opt.click();
      await sleep(700);
    }
    const type = document.querySelector('[data-testid="select-dialog-type-trigger"]');
    if (type && !/^Chat\b/i.test((type.innerText || '').trim())) {
      type.click();
      await sleep(350);
      const opt = Array.from(document.querySelectorAll('[role="option"]')).find((o) => (o.innerText || '').trim() === 'Chat');
      if (opt) opt.click();
      await sleep(700);
    }
  }

  function hasSkipBadge(el) {
    return SKIP_BADGES.some((id) => el.querySelector(`[data-testid="${id}"]`));
  }

  function visibleTargets() {
    const list = dialogsList();
    if (!list) return [];
    return Array.from(list.querySelectorAll('[data-testid="conversation-list-item"]'))
      .map((el) => ({
        id: el.getAttribute('data-dialoguid') || el.getAttribute('data-item-id'),
        name: (el.querySelector('[data-testid="conversation-list-item-ru-name"]')?.textContent || '').trim(),
        skip: hasSkipBadge(el)
      }))
      .filter((d) => d.id && d.name && !d.skip);
  }

  async function openDialog(id) {
    const el = dialogsList()?.querySelector(`[data-dialoguid="${id}"], [data-item-id="${id}"]`);
    if (!el || hasSkipBadge(el)) return false;
    el.click();
    for (let i = 0; i < 12; i++) {
      if (location.href.includes(id.replace('dialog_', '')) || document.querySelector('.cm-content')) {
        if (document.querySelector('.cm-content') && document.querySelector('[data-testid="dialog-footer-form-send-btn"]')) return true;
      }
      await sleep(200);
    }
    return !!document.querySelector('[data-testid="dialog-footer-form-send-btn"]');
  }

  async function typeAndSend(text) {
    const cm = document.querySelector('.cm-content');
    const btn = document.querySelector('[data-testid="dialog-footer-form-send-btn"]');
    if (!cm || !btn) return false;
    cm.focus();
    const data = new DataTransfer();
    data.setData('text/plain', text);
    cm.dispatchEvent(new ClipboardEvent('paste', { bubbles: true, cancelable: true, clipboardData: data }));
    for (let i = 0; i < 12; i++) {
      if (!btn.disabled) {
        btn.click();
        return true;
      }
      await sleep(120);
    }
    return false;
  }

  async function refreshOnline() {
    const sw = document.querySelector('[data-testid="dialogs-switch-online"]');
    if (!sw) return;
    sw.click();
    await sleep(700);
    sw.click();
    await sleep(1000);
  }

  async function processViewport(templates, intervalHours, seen) {
    let sent = 0;
    const targets = visibleTargets();
    for (const dialog of targets) {
      if (!isRunning || !templates.length) break;
      if (seen.has(dialog.id)) continue;
      seen.add(dialog.id);
      const key = `sent_${dialog.id}`;
      const last = (await chrome.storage.local.get(key))[key] || 0;
      if ((Date.now() - last) / 3600000 < intervalHours) continue;

      const opened = await openDialog(dialog.id);
      if (!opened) continue;
      await sleep(400);

      const idx = Math.floor(Math.random() * templates.length);
      const template = templates[idx];
      const message = template.replace(/\{name\}/gi, dialog.name);
      const ok = await typeAndSend(message);
      if (!ok) {
        setStatus(`Не вставилось: ${dialog.name}`);
        continue;
      }
      templates.splice(idx, 1);
      await chrome.storage.local.set({ [key]: Date.now(), templatePool: templates });
      sent++;
      setStatus(`Отправлено ${dialog.name}. В пуле ${templates.length}`);
      await sleep(600);
    }
    return sent;
  }

  async function walkList(templates, intervalHours, seen) {
    const scroller = listScroller();
    if (!scroller) {
      setStatus('Список Active не найден. Открой Dialogs.');
      return 0;
    }
    scroller.scrollTop = 0;
    await sleep(400);
    let total = 0;
    let idle = 0;
    let last = -1;
    while (isRunning && templates.length && idle < 3) {
      total += await processViewport(templates, intervalHours, seen);
      if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 24) break;
      scroller.scrollTop += Math.max(240, Math.floor(scroller.clientHeight * 0.65));
      await sleep(550);
      if (scroller.scrollTop === last) idle++;
      else {
        idle = 0;
        last = scroller.scrollTop;
      }
    }
    return total;
  }

  async function runRadar(config) {
    isRunning = true;
    setStatus('Радар: открываю Chat Active…');
    try {
      if (!dialogsList()) {
        setStatus('Нет правой колонки. Открой вкладку Dialogs.');
        isRunning = false;
        return;
      }
      await ensureChatActive();
      let templates = await getTemplates();
      const intervalHours = Number(config.interval) || 3;
      const seen = new Set();
      let total = 0;

      for (let pass = 1; pass <= 3 && isRunning && templates.length; pass++) {
        setStatus(`Проход ${pass} по Active…`);
        total += await walkList(templates, intervalHours, seen);
        if (config.autoRefresh !== false && pass < 3 && isRunning) {
          setStatus('Обновляю список (Online два раза)…');
          await refreshOnline();
          await sleep(600);
        }
      }
      setStatus(`Готово. Отправлено за заход: ${total}. В пуле ${templates.length}`);
    } catch (err) {
      console.error(err);
      setStatus('Ошибка радара, смотри консоль');
    }
    isRunning = false;
  }
}
