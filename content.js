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
        'position:fixed', 'right:16px', 'bottom:16px', 'z-index:2147483646',
        'background:rgba(23,33,43,.94)', 'color:#fff', 'border:0',
        'border-radius:999px', 'padding:10px 14px', 'font:650 13px/1.35 Segoe UI,sans-serif',
        'box-shadow:none', 'backdrop-filter:blur(14px)', 'max-width:320px'
      ].join(';');
      document.body.appendChild(el);
    }
    el.textContent = text;
  }

  const POOL_VERSION = 18;

  function firstName(raw) {
    const clean = String(raw || '').replace(/[,|]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!clean) return '';
    const word = clean.split(' ').find((part) => /[A-Za-zА-Яа-я]/.test(part) && !/\d/.test(part));
    return word || clean.split(' ')[0];
  }

  async function loadBank(file) {
    const response = await fetch(chrome.runtime.getURL(file));
    if (!response.ok) throw new Error('нет файла ' + file);
    const text = await response.text();
    return text.split(/\r?\n/).map((line) => line.trim()).filter((line) => line && line.length <= 300);
  }

  async function getTemplates(mode) {
    const vip = mode === 'vip';
    const key = vip ? 'vipPool' : 'activePool';
    const file = vip ? 'vip.txt' : 'active.txt';
    const data = await chrome.storage.local.get([key, 'poolVersion', 'templates', 'extraStamp']);
    let pool;
    let fresh = false;
    if (data.poolVersion === POOL_VERSION && Array.isArray(data[key]) && data[key].length) {
      pool = data[key].slice();
    } else {
      pool = await loadBank(file);
      fresh = true;
    }
    const extra = String(data.templates || '').split('\n').map((t) => t.trim()).filter((t) => t && t.length <= 300);
    const stamp = mode + '\n' + extra.join('\n');
    if (extra.length && (fresh || data.extraStamp !== stamp)) {
      const have = new Set(pool);
      pool = extra.filter((t) => !have.has(t)).concat(pool);
      await chrome.storage.local.set({ [key]: pool, poolVersion: POOL_VERSION, extraStamp: stamp });
      return pool;
    }
    if (fresh) await chrome.storage.local.set({ [key]: pool, poolVersion: POOL_VERSION });
    return pool;
  }

  async function savePool(mode, templates) {
    const key = mode === 'vip' ? 'vipPool' : 'activePool';
    await chrome.storage.local.set({ [key]: templates, poolVersion: POOL_VERSION });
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

  function switchOn(el) {
    if (!el) return false;
    const state = el.getAttribute('data-state') || el.getAttribute('aria-checked') || '';
    return state === 'checked' || state === 'true';
  }

  async function setOnline(on) {
    const sw = document.querySelector('[data-testid="dialogs-switch-online"]');
    if (!sw) return;
    if (switchOn(sw) !== on) {
      sw.click();
      await sleep(800);
    }
  }

  async function ensureColumn(mode) {
    const type = document.querySelector('[data-testid="select-dialog-type-trigger"]');
    if (type && !/^Chat\b/i.test((type.innerText || '').trim())) {
      type.click();
      await sleep(350);
      const opt = document.querySelector('[data-testid="select-dialog-type-content-chat"]')
        || Array.from(document.querySelectorAll('[role="option"]')).find((o) => (o.innerText || '').trim() === 'Chat');
      if (opt) opt.click();
      await sleep(700);
    }
    const want = mode === 'vip' ? 'VIP' : 'Active';
    const testId = mode === 'vip' ? 'select-dialog-state-content-VIP' : 'select-dialog-state-content-active';
    const state = document.querySelector('[data-testid="select-dialog-state-trigger"]');
    if (state && (state.innerText || '').trim() !== want) {
      state.click();
      await sleep(350);
      const opt = document.querySelector(`[data-testid="${testId}"]`)
        || Array.from(document.querySelectorAll('[role="option"]')).find((o) => (o.innerText || '').trim() === want);
      if (opt) opt.click();
      await sleep(900);
    }
    await setOnline(mode !== 'vip');
  }

  function hasSkipBadge(el, mode) {
    if (mode === 'vip') return false;
    return SKIP_BADGES.some((id) => el.querySelector(`[data-testid="${id}"]`));
  }

  function isRuOnline(el) {
    const ru = el.querySelector('[data-testid="conversation-avatar-ru"]');
    return !!ru && !!ru.querySelector('.bg-green-500');
  }

  function visibleTargets(mode) {
    const list = dialogsList();
    if (!list) return [];
    return Array.from(list.querySelectorAll('[data-testid="conversation-list-item"]'))
      .map((el) => ({
        id: el.getAttribute('data-dialoguid') || el.getAttribute('data-item-id'),
        name: (el.querySelector('[data-testid="conversation-list-item-ru-name"]')?.textContent || '').trim(),
        her: (el.querySelector('[data-testid="conversation-list-item-tu-name"]')?.textContent || '').trim(),
        skip: hasSkipBadge(el, mode),
        online: isRuOnline(el)
      }))
      .filter((d) => d.id && d.name && !d.skip && !(mode === 'vip' && d.online));
  }

  async function openDialog(id, mode) {
    const el = dialogsList()?.querySelector(`[data-dialoguid="${id}"], [data-item-id="${id}"]`);
    if (!el || hasSkipBadge(el, mode)) return false;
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
      if (!btn.disabled && (cm.textContent || '').trim()) {
        const before = (cm.textContent || '').trim();
        btn.click();
        for (let k = 0; k < 8; k++) {
          await sleep(200);
          const now = (cm.textContent || '').trim();
          if (!now || now !== before) return true;
        }
        return false;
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

  function personKey(dialog) {
    return `${dialog.name}|${dialog.her}`.replace(/\s+/g, ' ').trim().toLowerCase();
  }

  function latestOurMessageAt() {
    let latest = 0;
    document.querySelectorAll('[data-testid="dialog-message"]').forEach((el) => {
      if (!el.querySelector('[data-testid="sent-icon"], [data-testid="read-icon"]')) return;
      const ts = Date.parse(el.getAttribute('data-message-date') || '');
      if (ts > latest) latest = ts;
    });
    return latest;
  }

  async function processViewport(templates, intervalHours, seen, mode) {
    let sent = 0;
    const targets = visibleTargets(mode);
    for (const dialog of targets) {
      if (!isRunning || !templates.length) break;
      const person = personKey(dialog);
      if (seen.has(dialog.id) || seen.has(person)) continue;
      seen.add(dialog.id);
      seen.add(person);
      const keys = [`sentp_${mode}_${person}`, `sent_${mode}_${dialog.id}`];
      const data = await chrome.storage.local.get(keys);
      const stored = Math.max(data[keys[0]] || 0, data[keys[1]] || 0);
      if (stored && (Date.now() - stored) / 3600000 < intervalHours) continue;

      const opened = await openDialog(dialog.id, mode);
      if (!opened) continue;
      await sleep(500);
      const onScreen = latestOurMessageAt();
      const last = Math.max(stored, onScreen);
      if (last && (Date.now() - last) / 3600000 < intervalHours) {
        await chrome.storage.local.set({ [keys[0]]: last, [keys[1]]: last });
        setStatus(`Пропуск ${dialog.name}: наше смс было меньше ${intervalHours} ч назад`);
        continue;
      }

      const idx = Math.floor(Math.random() * templates.length);
      const template = templates[idx];
      const message = template
        .replace(/\{name\}/gi, firstName(dialog.name) || dialog.name)
        .replace(/\{her\}/gi, firstName(dialog.her) || dialog.her);
      const ok = await typeAndSend(message);
      if (!ok) {
        setStatus(`Не вставилось: ${dialog.name}`);
        continue;
      }
      templates.splice(idx, 1);
      const now = Date.now();
      await chrome.storage.local.set({ [keys[0]]: now, [keys[1]]: now });
      await savePool(mode, templates);
      sent++;
      setStatus(`Отправлено ${dialog.name}. В пуле ${templates.length}`);
      await sleep(600);
    }
    return sent;
  }

  async function walkList(templates, intervalHours, seen, mode) {
    const scroller = listScroller();
    if (!scroller) {
      setStatus('Список не найден. Открой Dialogs.');
      return 0;
    }
    scroller.scrollTop = 0;
    await sleep(400);
    let total = 0;
    let idle = 0;
    let last = -1;
    while (isRunning && templates.length && idle < 3) {
      total += await processViewport(templates, intervalHours, seen, mode);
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
    const mode = config.mode === 'vip' ? 'vip' : 'active';
    const title = mode === 'vip' ? 'VIP оффлайн' : 'Chat Active';
    setStatus('Радар: открываю ' + title);
    try {
      if (!dialogsList()) {
        setStatus('Нет правой колонки. Открой вкладку Dialogs.');
        isRunning = false;
        return;
      }
      await ensureColumn(mode);
      let templates = await getTemplates(mode);
      const intervalHours = Number(config.interval) || (mode === 'vip' ? 1 : 3);
      const seen = new Set();
      let total = 0;

      for (let pass = 1; pass <= 3 && isRunning && templates.length; pass++) {
        setStatus(`Проход ${pass} по ${title}`);
        total += await walkList(templates, intervalHours, seen, mode);
        if (config.autoRefresh !== false && pass < 3 && isRunning) {
          setStatus('Обновляю список');
          await refreshOnline();
          await setOnline(mode !== 'vip');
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
